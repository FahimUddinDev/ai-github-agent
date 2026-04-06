export const parseIssue = async (title: string, body: string) => {
  const text = `${title}\n${body}`;
  let type = "task";
  if (
    text.toLowerCase().includes("bug") ||
    text.toLowerCase().includes("fix")
  ) {
    type = "bug_fix";
  } else if (text.toLowerCase().includes("feature")) {
    type = "feature";
  }
  return {
    type,
    raw: text,
  };
};
