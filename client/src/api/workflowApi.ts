import axios from "axios";
import type {
  ApiErrorResponse,
  ClientSummary,
  ClientWorkflowConfig,
  Submission,
  SubmissionPayload,
} from "../types/index";
import { env } from "../config/env";

const api = axios.create({
  baseURL: env.apiBaseUrl,
});

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const message = error.response?.data?.message;

    if (message) {
      return message;
    }

    return error.message;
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
    throw new Error(getErrorMessage(error));
  }
}

export function fetchClients() {
  return request<ClientSummary[]>(() => api.get("/clients"));
}

export function fetchClientConfig(clientId: string) {
  return request<ClientWorkflowConfig>(() =>
    api.get(`/clients/${clientId}/config`)
  );
}

export function createSubmission(clientId: string, data: SubmissionPayload) {
  return request<Submission>(() =>
    api.post(`/clients/${clientId}/submissions`, data)
  );
}

export function fetchSubmissions(clientId: string) {
  return request<Submission[]>(() =>
    api.get(`/clients/${clientId}/submissions`)
  );
}