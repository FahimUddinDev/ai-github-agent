import fs from "fs";
import path from "path";
import simpleGit from "simple-git";

const git = simpleGit();

export const cloneRepo = async (repoUrl: string, repoName: string) => {
  const baseDir = path.join(process.cwd(), "repos");

  // create repos folder if not exists
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir);
  }

  const repoPath = path.join(baseDir, repoName);

  // remove old repo if exists (important for fresh clone)
  if (fs.existsSync(repoPath)) {
    fs.rmSync(repoPath, { recursive: true, force: true });
  }

  await git.clone(repoUrl, repoPath);

  return repoPath;
};

export const createBranchAndPush = async (
  repoPath: string,
  branchName: string,
  commitMessage: string,
) => {
  const git = simpleGit(repoPath);

  await git.checkoutLocalBranch(branchName);

  await git.add(".");

  await git.commit(commitMessage);

  await git.push("origin", branchName);
};
