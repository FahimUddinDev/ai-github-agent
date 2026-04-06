import fs from "fs";
import path from "path";

export const getAllFiles = (dir: string, fileList: string[] = []) => {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    if (file.startsWith(".")) return;
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, fileList);
    } else {
      fileList.push(filePath);
    }
  });

  return fileList;
};

export const findRelevantFiles = (files: string[], issueText: string) => {
  const keywords = issueText.toLowerCase().split(" ");

  return files.filter((file) => {
    const fileName = file.toLowerCase();

    return keywords.some((word) => fileName.includes(word));
  });
};

export const readFileContent = (filePath: string) => {
  return fs.readFileSync(filePath, "utf-8");
};

export const writeFileContent = (filePath: string, content: string) => {
  fs.writeFileSync(filePath, content, "utf-8");
};
