// Tool definitions + executors

import { type ResponsesRequestToolFunction } from '@openrouter/sdk/models';
import { readdir } from 'fs/promises';
import path from 'path';

//  PROVIDED: bash tool (same as your CLI agent)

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

// TODO: Implement writeFile — write content to a file inside the project directory
// 1. Parse the arguments: { filePath: string, content: string }
// 2. Resolve the full path: path.resolve(cwd, filePath)
// 3. SECURITY: Check resolved path starts with path.resolve(cwd) — return error if not
// 4. Create parent directories if needed: mkdir(path.dirname(fullPath), { recursive: true })
// 5. Write the file: Bun.write(fullPath, content)
// 6. Return { success: true, path: filePath }
export const writeFileExecute = async (args: { filePath: string; content: string }, cwd: string) => {
  throw new Error("Not implemented — your turn!");
};

// TODO: Implement readFile — read a file's contents from the project directory
// 1. Parse the arguments: { filePath: string }
// 2. Resolve the full path: path.resolve(cwd, filePath)
// 3. SECURITY: Check resolved path starts with path.resolve(cwd) — return error if not
// 4. Check if file exists: Bun.file(fullPath).exists()
// 5. Read and return: { content: await Bun.file(fullPath).text() }
// 6. Return { error: "File not found" } if it doesn't exist
export const readFileExecute = async (args: { filePath: string }, cwd: string) => {
  throw new Error("Not implemented — your turn!");
};

// TODO: Implement listFiles — list files and directories at a given path
// 1. Parse the arguments: { dirPath?: string } (default to "." if not provided)
// 2. Resolve the full path: path.resolve(cwd, dirPath)
// 3. SECURITY: Check resolved path starts with path.resolve(cwd) — return error if not
// 4. Read directory: readdir(fullPath, { withFileTypes: true })
// 5. Map to [{ name, type: "file" | "directory" }] and return { files: [...] }
// 6. Return { error: "Directory not found" } if it doesn't exist
export const listFilesExecute = async (args: { dirPath?: string }, cwd: string) => {
  throw new Error("Not implemented — your turn!");
};

// --- Tool definitions (the model sees these) ---

export const tools: ResponsesRequestToolFunction[] = [
  {
    type: "function",
    name: "bash",
    description: "Runs a bash command in the project directory.",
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
  {
    type: "function",
    name: "writeFile",
    description: "Write content to a file. Creates parent directories if needed.",
    parameters: {
      type: "object",
      properties: {
        filePath: {
          type: "string",
          description: "Path relative to the project directory",
        },
        content: {
          type: "string",
          description: "The file content to write",
        },
      },
      required: ["filePath", "content"],
    },
  },
  {
    type: "function",
    name: "readFile",
    description: "Read the contents of a file.",
    parameters: {
      type: "object",
      properties: {
        filePath: {
          type: "string",
          description: "Path relative to the project directory",
        },
      },
      required: ["filePath"],
    },
  },
  {
    type: "function",
    name: "listFiles",
    description: "List files and directories at a given path.",
    parameters: {
      type: "object",
      properties: {
        dirPath: {
          type: "string",
          description: "Path relative to the project directory (defaults to root)",
        },
      },
    },
  },
];
