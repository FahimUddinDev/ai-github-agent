import { spawn } from "child_process";

export const runCommand = (cmd: string, cwd: string) => {
  return new Promise<{ success: boolean; output: string }>((resolve) => {
    const [command, ...args] = cmd.split(" ");

    const child = spawn(command, args, {
      cwd,
      shell: true,
    });

    let output = "";

    child.stdout.on("data", (data) => {
      const text = data.toString();
      output += text;
    });

    child.stderr.on("data", (data) => {
      const text = data.toString();
      output += text;
      console.error(text);
    });

    child.on("close", (code) => {
      resolve({
        success: code === 0,
        output,
      });
    });
  });
};
