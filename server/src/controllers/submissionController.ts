import { Request, Response } from "express";
import {
  createClientSubmission,
  getClientSubmissions,
} from "../services/submissionService.js";
import { ClientParams } from "../types/index.js";

export async function createSubmission(req: Request<ClientParams>, res: Response) {
    const { clientId } = req.params;
    const submission = await createClientSubmission(clientId, req.body);

    return res.status(201).json(submission);
}

export async function getSubmissions(req: Request<ClientParams>, res: Response) {
    const { clientId } = req.params;
    const sortDirection = req.query.sort === "asc" ? "asc" : "desc";
    const submissions = await getClientSubmissions(clientId, sortDirection);

    return res.json(submissions);
}