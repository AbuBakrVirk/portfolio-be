import { asyncHandler } from "../utils/asyncHandler.js";
import { env, isGithubTokenConfigured } from "../config/env.js";
import { getCached, setCached } from "../utils/githubCache.js";
import { buildMockCalendar, type ContributionDay } from "../utils/mockContributionCalendar.js";

const CACHE_KEY = "github-stats";
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

interface GithubStats {
  username: string;
  totalContributions: number;
  totalRepos: number;
  followers: number;
  following: number;
  currentStreak: number;
  longestStreak: number;
  topLanguages: { name: string; percentage: number }[];
  contributionCalendar: ContributionDay[];
  isLiveData: boolean;
}

function computeStreaks(calendar: ContributionDay[]) {
  let currentStreak = 0;
  let longestStreak = 0;
  let running = 0;

  for (const day of calendar) {
    if (day.count > 0) {
      running += 1;
      longestStreak = Math.max(longestStreak, running);
    } else {
      running = 0;
    }
  }

  for (let i = calendar.length - 1; i >= 0; i--) {
    if (calendar[i].count > 0) currentStreak += 1;
    else break;
  }

  return { currentStreak, longestStreak };
}

async function fetchRestProfile(username: string) {
  const res = await fetch(`https://api.github.com/users/${username}`, {
    headers: env.GITHUB_TOKEN ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` } : {},
  });
  if (!res.ok) return null;
  return (await res.json()) as { public_repos: number; followers: number; following: number };
}

interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string;
}

const REPOS_CACHE_KEY = "github-repos";

export const getGithubRepos = asyncHandler(async (_req, res) => {
  const cached = getCached<GithubRepo[]>(REPOS_CACHE_KEY);
  if (cached) {
    res.json(cached);
    return;
  }

  if (!env.GITHUB_USERNAME) {
    res.json([]);
    return;
  }

  const response = await fetch(
    `https://api.github.com/users/${env.GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
    { headers: env.GITHUB_TOKEN ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` } : {} }
  );

  if (!response.ok) {
    res.json([]);
    return;
  }

  const raw = (await response.json()) as Array<{
    id: number;
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    topics: string[];
    updated_at: string;
    fork: boolean;
    private: boolean;
  }>;

  const repos: GithubRepo[] = raw
    .filter((repo) => !repo.fork && !repo.private)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description,
      url: repo.html_url,
      homepage: repo.homepage,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      topics: repo.topics ?? [],
      updatedAt: repo.updated_at,
    }))
    .sort((a, b) => b.stars - a.stars);

  setCached(REPOS_CACHE_KEY, repos, CACHE_TTL_MS);
  res.json(repos);
});

async function fetchContributionCalendar(username: string): Promise<{
  totalContributions: number;
  calendar: ContributionDay[];
} | null> {
  if (!isGithubTokenConfigured) return null;

  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (!res.ok) return null;

  const json = (await res.json()) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions: number;
            weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
          };
        };
      };
    };
  };

  const cal = json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;

  const days = cal.weeks.flatMap((week) => week.contributionDays);
  const max = Math.max(...days.map((d) => d.contributionCount), 1);

  const calendar: ContributionDay[] = days.map((d) => {
    const ratio = d.contributionCount / max;
    const level = (d.contributionCount === 0
      ? 0
      : ratio > 0.75
      ? 4
      : ratio > 0.5
      ? 3
      : ratio > 0.25
      ? 2
      : 1) as 0 | 1 | 2 | 3 | 4;
    return { date: d.date, count: d.contributionCount, level };
  });

  return { totalContributions: cal.totalContributions, calendar };
}

export const getGithubStats = asyncHandler(async (_req, res) => {
  const cached = getCached<GithubStats>(CACHE_KEY);
  if (cached) {
    res.json(cached);
    return;
  }

  const username = env.GITHUB_USERNAME ?? "TODO_PLACEHOLDER_GITHUB_USERNAME";

  const [profile, contributions] = await Promise.all([
    env.GITHUB_USERNAME ? fetchRestProfile(username) : Promise.resolve(null),
    env.GITHUB_USERNAME ? fetchContributionCalendar(username) : Promise.resolve(null),
  ]);

  const calendar = contributions?.calendar ?? buildMockCalendar();
  const { currentStreak, longestStreak } = computeStreaks(calendar);

  const stats: GithubStats = {
    username,
    totalContributions: contributions?.totalContributions ?? calendar.reduce((sum, d) => sum + d.count, 0),
    totalRepos: profile?.public_repos ?? 24,
    followers: profile?.followers ?? 18,
    following: profile?.following ?? 32,
    currentStreak,
    longestStreak,
    topLanguages: [
      { name: "TypeScript", percentage: 42 },
      { name: "JavaScript", percentage: 28 },
      { name: "C++", percentage: 14 },
      { name: "CSS", percentage: 10 },
      { name: "Other", percentage: 6 },
    ],
    contributionCalendar: calendar,
    isLiveData: Boolean(contributions),
  };

  setCached(CACHE_KEY, stats, CACHE_TTL_MS);
  res.json(stats);
});
