import axios from "axios";
import { config } from "../config";

export const createPullRequest = async ({
  repo,
  title,
  body,
  head,
}: {
  repo: string;
  title: string;
  body: string;
  head: string;
}) => {
  const [owner, repoName] = repo.split("/");

  try {
    const response = await axios.post(
      `https://api.github.com/repos/${owner}/${repoName}/pulls`,
      {
        title,
        body,
        head,
        base: "main",
      },
      {
        headers: {
          Authorization: `Bearer ${config.github.token}`,
          "User-Agent": "AI-GitHub-Agent",
          Accept: "application/vnd.github.raw+json",
        },
      },
    );
    return response.data.html_url;
  } catch (error: any) {
    throw error;
  }
};
