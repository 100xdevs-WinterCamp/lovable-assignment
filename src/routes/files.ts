// File Route Handlers

import type { Request, Response } from "express";
import type { FileEntry } from "../types";
import { loadProject } from "../storage";
import { readdir } from "fs/promises";
import path from "path";

// TODO: GET /api/projects/:id/files — List files in a project's directory
// 1. loadProject(req.params.id) → if null, res.status(404).json({ error: "Project not found" })
// 2. Try readdir(project.directoryPath, { withFileTypes: true })
// 3. Map entries to FileEntry[]: { name: entry.name, type: entry.isDirectory() ? "directory" : "file" }
// 4. res.json(files)
// 5. If readdir throws (directory doesn't exist yet) → res.json([])
export async function handleListFiles(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}

// TODO: GET /api/projects/:id/files/*filePath — Read a specific file from the project
// 1. loadProject(req.params.id) → if null, res.status(404).json({ error: "Project not found" })
// 2. Get the file path from req.params.filePath (Express puts the wildcard value here)
// 3. Security check: const fullPath = path.resolve(project.directoryPath, filePath)
//    fullPath must start with path.resolve(project.directoryPath), otherwise → res.status(403).json({ error: "Path not allowed" })
// 4. Check if file exists: await Bun.file(fullPath).exists() → if not, res.status(404).json({ error: "File not found" })
// 5. Read the file: const content = await Bun.file(fullPath).text()
// 6. res.type("text/plain").send(content)
export async function handleReadFile(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}
