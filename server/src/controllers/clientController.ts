import { Request, Response } from "express";
import {
  getAllClients,
  getConfigByClientId,
} from "../services/clientConfigService.js";
import { ClientParams } from "../types/index.js";

export function getClients(_req: Request, res: Response) {
    const clients = getAllClients();
    res.json(clients);
}

export function getClientConfig(req: Request<ClientParams>, res: Response) {
    const { clientId } = req.params;
    const config = getConfigByClientId(clientId);
    res.json(config);
}