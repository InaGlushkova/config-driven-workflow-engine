import { Router } from "express";
import { createWorkflowDecisionReport } from "../controllers/assistantController.js";

const router = Router();

router.post("/workflow-decision-report", (req, res, next) => {
  createWorkflowDecisionReport(req, res).catch(next);
});

export default router;
