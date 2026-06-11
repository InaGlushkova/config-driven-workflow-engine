import { PrismaClient } from "@prisma/client";
import { CreateSubmissionInput } from "../types/index.js";

const prisma = new PrismaClient();

export function createSubmissionRecord(input: CreateSubmissionInput) {
    return prisma.submission.create({
        data: {
            clientId: input.clientId,
            workflow: input.workflow,
            data: input.data,
            status: input.status ?? "submitted"
        }
    });
}

export function findSubmissionsByClientId(
    clientId: string,
    sortDirection: "asc" | "desc" = "desc"
) {
    return prisma.submission.findMany({
        where: { clientId },
        orderBy: { createdAt: sortDirection }
    });
}