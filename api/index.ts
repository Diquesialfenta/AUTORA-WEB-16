import { VercelRequest, VercelResponse } from "@vercel/node";
import { createServer } from "../server";
import serverless from "serverless-http";

const app = createServer();
const handler = serverless(app);

export default async (req: VercelRequest, res: VercelResponse) => {
  return handler(req, res);
};
