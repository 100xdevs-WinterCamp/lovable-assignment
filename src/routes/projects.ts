// Phase 3 — Project Route Handlers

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

// TODO(student): POST /api/projects
// 1. Parse req.body — expect { name: string }
// 2. Validate name is a non-empty string (400 if invalid)
// 3. Generate ID, create dir at ./projects/<name>-<id>/, create Project, save it
// 4. Return project with 201
export async function handleCreateProject(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}

// TODO(student): GET /api/projects
// 1. Load all projects, strip messages, return [{ id, name, createdAt }]
export async function handleListProjects(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}

// TODO(student): GET /api/projects/:id
// 1. req.params.id → loadProject(id) → 404 if not found → return full project
export async function handleGetProject(req: Request, res: Response) {
  res.status(501).json({ error: "Not implemented — your turn!" });
}
