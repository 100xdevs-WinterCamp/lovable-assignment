// Phase 3 — Chat Route Handler

import type { Request, Response } from "express";
import type { Message } from "../types";
import { saveProject, loadProject, generateId } from "../storage";
import { runAgentLoop } from "../agent/loop";
import { convertStoredMessagesToInputs } from "../agent/convert";

// TODO(student): POST /api/projects/:id/chat
// 1. req.params.id, req.body.message (validate non-empty, 400 if invalid)
// 2. loadProject(id) → 404 if not found
// 3. Create user Message, push to project.messages
// 4. convertStoredMessagesToInputs(project.messages) → runAgentLoop(inputs, project.directoryPath)
// 5. Create assistant Message from result { content, toolCalls }, push to project.messages
// 6. saveProject(project)
// 7. res.json({ message: assistantMessage })
export async function handleChat(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}
