// Tool definitions (PROVIDED — do not modify)

import { type ResponsesRequestToolFunction } from '@openrouter/sdk/models';

export const bashExecute = async (command: string, cwd: string) => {
  console.log("  [tool] bash: " + command);
  try {
    const result = await Bun.$`bash -lc ${command}`.cwd(cwd);
    const stdout = result.stdout.toString();
    return { stdout };
  } catch (e) {
    return {
      stdout: "",
      stderr: "Error while running command",
    };
  }
};

export const tools: ResponsesRequestToolFunction[] = [
  {
    type: "function",
    name: "bash",
    description: "Runs a bash command in the project directory. Use this to create files, read files, install packages, or run any terminal command.",
    parameters: {
      type: "object",
      properties: {
        command: {
          type: "string",
          description: "The bash command to run",
        },
      },
      required: ["command"],
    },
  },
];
