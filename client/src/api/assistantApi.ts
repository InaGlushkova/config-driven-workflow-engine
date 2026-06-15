import axios from "axios";
import { env } from "../config/env";
import type { ApiErrorResponse, WorkflowDecisionReport } from "../types";

const api = axios.create({
  baseURL: env.apiBaseUrl,
});

function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message ?? error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong";
}

async function request<T>(apiCall: () => Promise<{ data: T }>): Promise<T> {
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export function generateWorkflowDecisionReport(clientId: string) {
  return request<WorkflowDecisionReport>(() =>
    api.post("/assistant/workflow-decision-report", { clientId })
  );
}