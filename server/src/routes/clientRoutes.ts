import { Router } from "express";
import { getClientConfig, getClients } from "../controllers/clientController.js";

const router = Router();

router.get("/", getClients);
router.get("/:clientId/config", getClientConfig);

export default router;