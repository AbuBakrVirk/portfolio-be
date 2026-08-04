// Deterministic placeholder calendar — ported from the frontend's
// githubService.ts mock so /api/github/stats always returns a valid shape
// even before GITHUB_TOKEN is configured for real contribution data.
export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export function buildMockCalendar(): ContributionDay[] {
  const days = 140;
  const calendar: ContributionDay[] = [];
  const today = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const seed = (i * 37) % 11;
    const count = seed > 7 ? seed - 7 : seed > 4 ? seed - 4 : 0;
    const level = (count === 0 ? 0 : count === 1 ? 1 : count === 2 ? 2 : count === 3 ? 3 : 4) as
      | 0
      | 1
      | 2
      | 3
      | 4;
    calendar.push({ date: date.toISOString().split("T")[0], count, level });
  }
  return calendar;
}
