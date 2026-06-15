import type { Request, Response } from "express";
import { generateWorkflowDecisionReport } from "../services/assistantService.js";
import type { AssistantDecisionReportRequest } from "../types/index.js";

export async function createWorkflowDecisionReport(
  req: Request<unknown, unknown, AssistantDecisionReportRequest>,
  res: Response
) {
  const { clientId } = req.body;

  const report = await generateWorkflowDecisionReport(clientId);

  return res.json(report);
}
