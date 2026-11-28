// Phase 3 — File Route Handlers

import type { Request, Response } from "express";
import type { FileEntry } from "../types";
import { loadProject } from "../storage";
import { readdir } from "fs/promises";
import path from "path";

// TODO(student): GET /api/projects/:id/files
// 1. loadProject(req.params.id) → 404 if not found
// 2. readdir(project.directoryPath, { withFileTypes: true })
// 3. Map to FileEntry[] { name, type: "file" | "directory" }
// 4. Return empty array if directory doesn't exist yet
export async function handleListFiles(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}

// TODO(student): GET /api/projects/:id/files/*filePath
// 1. loadProject(req.params.id) → 404 if not found
// 2. Get file path from req.params.filePath
// 3. SECURITY: path.resolve(project.directoryPath, filePath) must start with
//    path.resolve(project.directoryPath) — otherwise 403
// 4. Bun.file(resolvedPath).exists() → 404 if not found
// 5. Return file content as plain text
export async function handleReadFile(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}
