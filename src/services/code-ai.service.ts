import axios from "axios";

export const generateCodeFix = async (
  issue: any,
  filePath: string,
  content: string,
) => {
  const prompt = `
You are a senior software engineer.

Fix the issue based on the instructions.

Issue:
${issue.raw}

File path:
${filePath}

Current code:
${content}

Return ONLY updated full code. No explanation.
`;

  const response = await axios.post("http://localhost:11434/api/generate", {
    model: "deepseek-coder",
    prompt,
    stream: false,
  });
  return response.data.response;
};

export const fixWithError = async (
  issue: any,
  filePath: string,
  content: string,
  error: string,
) => {
  const prompt = `
You are a senior software engineer.

The previous fix caused an error.

Fix the code again.

Issue:
${issue.raw}

Error:
${error}

File:
${filePath}

Code:
${content}

Rules:
- Fix error
- Keep working logic
- Return full code only
`;

  const response = await axios.post("http://localhost:11434/api/generate", {
    model: "deepseek-coder",
    prompt,
    stream: false,
  });

  return response.data.response;
};
