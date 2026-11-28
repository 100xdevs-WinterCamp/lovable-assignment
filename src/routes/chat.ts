// Chat Route Handler

import type { Request, Response } from "express";
import type { Message } from "../types";
import { saveProject, loadProject, generateId } from "../storage";
import { runAgentLoop } from "../agent/loop";
import { convertStoredMessagesToInputs } from "../agent/convert";

// TODO: POST /api/projects/:id/chat — Send a message, run the agent, save the response
// 1. Get id from req.params.id and message from req.body.message
//    If message is missing or empty → res.status(400).json({ error: "Message is required" })
// 2. loadProject(id) → if null, res.status(404).json({ error: "Project not found" })
// 3. Build a user Message object: { id: generateId(), role: "user", content: message, createdAt: new Date().toISOString() }
//    Push it to project.messages
// 4. Convert all messages to API format: convertStoredMessagesToInputs(project.messages)
//    Run the agent: await runAgentLoop(inputs, project.directoryPath)
// 5. Build an assistant Message from the result: { id: generateId(), role: "assistant", content: result.content, toolCalls: result.toolCalls, createdAt: new Date().toISOString() }
//    Push it to project.messages
// 6. saveProject(project)
// 7. res.json({ message: assistantMessage })
export async function handleChat(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}
