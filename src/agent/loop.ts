// Phase 2 — Agent Loop (adapt from your CLI agent)

import { OpenRouter } from '@openrouter/sdk';
import { type InputsUnion1, type OpenResponsesResult } from '@openrouter/sdk/models';
import { bashExecute, writeFileExecute, readFileExecute, listFilesExecute, tools } from './tools';
import { convertOutputItemToInput } from './convert';
import { systemPrompt } from './prompt';
import type { ToolCall } from '../types';

const client = new OpenRouter({
  apiKey: process.env.API_KEY,
});

const MODEL = 'google/gemini-2.5-flash';

export interface AgentResult {
  content: string;
  toolCalls: ToolCall[];
}

// TODO: Implement the agent loop.
// This is the same while(1) loop from your CLI agent, but instead of reading
// from stdin and writing to stdout, it takes inputs and returns a result.
//
// Steps:
// 1. Copy loopInputs from inputs (don't mutate the original)
// 2. Loop up to maxIterations:
//    a. Call client.responses.send() with model, instructions (systemPrompt), input, stream: true, tools
//    b. Collect the streamed response — accumulate text from "response.output_text.delta" events,
//       grab the full response from "response.completed" event
//    c. Convert response.output to inputs using convertOutputItemToInput (same as CLI)
//    d. Filter response.output for items with type === "function_call"
//    e. If no tool calls → return { content: textContent, toolCalls: allToolCalls }
//    f. For each tool call, execute the right function based on toolcall.name:
//       - "bash" → bashExecute(JSON.parse(args).command, projectDir)
//       - "writeFile" → writeFileExecute(JSON.parse(args), projectDir)
//       - "readFile" → readFileExecute(JSON.parse(args), projectDir)
//       - "listFiles" → listFilesExecute(JSON.parse(args), projectDir)
//       Track in allToolCalls, push function_call_output back into inputs
// 3. If loop exhausts maxIterations, return "Agent reached maximum iterations."
export async function runAgentLoop(
  inputs: InputsUnion1[],
  projectDir: string,
  maxIterations: number = 10,
): Promise<AgentResult> {
  throw new Error("Not implemented — your turn!");
}
