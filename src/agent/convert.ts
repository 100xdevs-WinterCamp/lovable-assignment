// Conversion utilities

import {
  type InputsUnion1,
  type OpenAIResponsesRefusalContent,
  type OpenResponsesResult,
  type OutputFunctionCallItem,
  type OutputMessageItem,
  type OutputReasoningItem,
  type ResponseOutputText,
} from '@openrouter/sdk/models';
import type { Message } from '../types';

// --- PROVIDED: same as your CLI agent, used by the agent loop ---

export function convertOutputItemToInput(
  item: OpenResponsesResult['output'][number],
): InputsUnion1 {
  if (isOutputMessageItem(item)) {
    const content = item.content.filter(isKnownMessageContent);
    if (content.length !== item.content.length) {
      throw new Error('Received an unsupported message content type');
    }
    return { ...item, content };
  }

  if (isFunctionCallOrReasoningItem(item)) {
    return item;
  }

  throw new Error(`Received an unexpected output item: ${item.type}`);
}

function isOutputMessageItem(
  item: OpenResponsesResult['output'][number],
): item is OutputMessageItem {
  return item.type === 'message';
}

function isKnownMessageContent(
  content: OutputMessageItem['content'][number],
): content is OpenAIResponsesRefusalContent | ResponseOutputText {
  return content.type === 'output_text' || content.type === 'refusal';
}

function isFunctionCallOrReasoningItem(
  item: OpenResponsesResult['output'][number],
): item is OutputFunctionCallItem | OutputReasoningItem {
  return item.type === 'function_call' || item.type === 'reasoning';
}

// --- Phase 2 TODO: Convert stored messages to API inputs ---

// TODO(student): Convert our stored Message[] into InputsUnion1[] for the Responses API.
// This is NEW — your CLI agent didn't need this because inputs lived in memory.
// Now conversation history is on disk, so you must rebuild the inputs array.
//
// For each message:
// - User message → { role: "user", content: msg.content }
// - Assistant message WITHOUT tool calls → { role: "assistant", content: msg.content }
// - Assistant message WITH tool calls → for each tool call, push TWO items:
//     1. { type: "function_call", callId: `call_${msg.id}_${i}`, name: tc.name, arguments: tc.arguments }
//     2. { type: "function_call_output", callId: (same), output: tc.output }
//   Then if the assistant also had text content, push { role: "assistant", content: msg.content }
export function convertStoredMessagesToInputs(
  messages: Message[],
): InputsUnion1[] {
  throw new Error("Not implemented — your turn!");
}
