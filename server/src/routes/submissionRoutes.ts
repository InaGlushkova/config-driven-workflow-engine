import { Router } from "express";
import {
  createSubmission,
  getSubmissions,
} from "../controllers/submissionController.js";

const router = Router();

router.post("/:clientId/submissions", (req, res, next) => {
    createSubmission(req, res).catch(next);
});

router.get("/:clientId/submissions", (req, res, next) => {
    getSubmissions(req, res).catch(next);
});

export default router;
