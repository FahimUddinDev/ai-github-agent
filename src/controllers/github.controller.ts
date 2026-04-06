import { Request, Response } from "express";
import { issueQueue } from "../config/queue";
import { logger } from "../utils/logger";

export const githubWebhook = async (req: Request, res: Response) => {
  const event = req.headers["x-github-event"];
  if (event === "issues") {
    const action = req.body?.action;
    if (action === "opened") {
      const data = {
        title: req.body?.issue?.title,
        body: req.body?.issue?.body,
        repo: req.body?.repository?.full_name,
        issueNumber: req.body?.issue?.number,
      };
      await issueQueue.add("new-issue", data);

      logger.info(`📥 Job added to queue`);
    }
  }

  res.status(200).send("Webhook received");
};
