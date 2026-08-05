import type { IncomingMessage, ServerResponse } from "node:http";
import { app } from "../src/app.js";
import { getServerlessDB } from "../src/config/db.js";

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  await getServerlessDB();
  app(req, res);
}
