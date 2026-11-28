// Project Route Handlers

import type { Request, Response } from "express";
import type { Project } from "../types";
import {
  saveProject,
  loadProject,
  listProjects,
  generateId,
} from "../storage";
import { mkdir } from "fs/promises";
import path from "path";

// TODO: POST /api/projects — Create a new project
// 1. Get name from req.body. If missing or empty → res.status(400).json({ error: "Name is required" })
// 2. const id = generateId()
// 3. const directoryPath = `./projects/${name}-${id}`
// 4. mkdir(directoryPath, { recursive: true })
// 5. Build a Project object: { id, name, directoryPath, messages: [], createdAt: new Date().toISOString() }
// 6. saveProject(project)
// 7. res.status(201).json(project)
export async function handleCreateProject(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}

// TODO: GET /api/projects — List all projects (without messages)
// 1. const projects = await listProjects()
// 2. Map to [{ id, name, createdAt }] (strip out messages and directoryPath)
// 3. res.json(result)
export async function handleListProjects(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}

// TODO: GET /api/projects/:id — Get one project with full message history
// 1. const project = await loadProject(req.params.id)
// 2. If null → res.status(404).json({ error: "Project not found" })
// 3. res.json(project)
export async function handleGetProject(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}
