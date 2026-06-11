import { Prisma } from "@prisma/client";
import { createAppError } from "../utils/AppError.js";
import { getConfigByClientId } from "./clientConfigService.js";
import { validateSubmission } from "./validationService.js";
import {
  createSubmissionRecord,
  findSubmissionsByClientId,
} from "../repos/submissionRepo.js";

export async function createClientSubmission(
    clientId: string,
    data: Record<string, unknown>
) {
    const config = getConfigByClientId(clientId);
    const validationResult = validateSubmission(config, data);

    if(!validationResult.isValid) {
        throw createAppError(validationResult.errors.join(", "), 400);
    }

    return createSubmissionRecord({
        clientId,
        workflow: config.workflowName,
        data: data as Prisma.InputJsonValue,
        status: "submitted"
    });
}

export async function getClientSubmissions(
    clientId: string,
    sortDirection: "asc" | "desc" = "desc"
) {
    getConfigByClientId(clientId);

    return findSubmissionsByClientId(clientId, sortDirection);
}