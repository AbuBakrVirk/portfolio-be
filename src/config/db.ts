import mongoose from "mongoose";
import { env } from "./env.js";

const MAX_RETRIES = 5;
const RETRY_DELAY_MS = 3000;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function connectDB() {
  mongoose.set("strictQuery", true);

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      await mongoose.connect(env.MONGODB_URI);
      console.log(`[db] Connected to MongoDB (${mongoose.connection.name})`);
      break;
    } catch (error) {
      console.error(`[db] Connection attempt ${attempt}/${MAX_RETRIES} failed:`, error);
      if (attempt === MAX_RETRIES) {
        console.error("[db] Giving up after max retries.");
        process.exit(1);
      }
      await wait(RETRY_DELAY_MS);
    }
  }

  mongoose.connection.on("disconnected", () => {
    console.warn("[db] MongoDB disconnected");
  });
}

export async function disconnectDB() {
  await mongoose.connection.close();
  console.log("[db] Connection closed.");
}

let serverlessConnection: Promise<typeof mongoose> | null = null;

// For serverless environments (e.g. Vercel), where the process stays warm
// between invocations but must never exit(1) on a transient DB hiccup.
export function getServerlessDB() {
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose);
  }

  if (!serverlessConnection) {
    mongoose.set("strictQuery", true);
    serverlessConnection = mongoose.connect(env.MONGODB_URI).catch((error) => {
      serverlessConnection = null;
      throw error;
    });
  }

  return serverlessConnection;
}
