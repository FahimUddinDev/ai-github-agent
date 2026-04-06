import fs from "fs";
import path from "path";
import { runCommand } from "../utils/exec";

export const runTests = async (repoPath: string) => {
  const packageJsonPath = path.join(repoPath, "package.json");

  if (!fs.existsSync(packageJsonPath)) {
    return {
      success: true,
      skipped: true,
      error: null,
    };
  }

  // install deps
  const install = await runCommand(
    "npm install --no-audit --no-fund",
    repoPath,
  );

  if (!install.success) {
    return { success: false, skipped: false, error: install.output };
  }

  // build if exists
  const build = await runCommand("npm run build --if-present", repoPath);

  return {
    success: build.success,
    skipped: false,
    error: build.success ? null : build.output,
  };
};
