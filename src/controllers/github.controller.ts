import { Request, Response } from "express";
import { issueQueue } from "../config/queue";
import { logger } from "../utils/logger";

export const githubWebhook = async (req: Request, res: Response) => {
  const event = req.headers["x-github-event"];

  if (event === "issues") {
    const action = req.body?.action;

    if (action === "opened") {
      const issue = req.body.issue;

      const data = {
        title: issue?.title,
        body: issue?.body,
        repo: req.body.repository?.full_name,
        issueNumber: issue?.number,
      };

      await issueQueue.add("new-issue", data);

      logger.info(`📥 Job added to queue`);
    }
  }

  res.status(200).send("Webhook received");
};
