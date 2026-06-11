import { ClientWorkflows } from "../config/clientWorkflows.js";
import { createAppError } from "../utils/AppError.js";
import { ClientWorkflowConfig } from "../types/index.js";

export function getAllClients() {
    return Object.values(ClientWorkflows).map((client) => ({
        clientId: client.clientId,
        clientName: client.clientName,
        workflowName: client.workflowName
    }));
}

export function getConfigByClientId(clientId: string): ClientWorkflowConfig {
    const config = ClientWorkflows[clientId];

    if(!config) {
        throw createAppError(`Client config not found for clientId: ${clientId}`, 404);
    }

    return config;
}
