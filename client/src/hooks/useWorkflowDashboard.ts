import { useEffect, useState } from "react";
import {
  createSubmission,
  fetchClientConfig,
  fetchClients,
  fetchSubmissions,
} from "../api/workflowApi";
import { getErrorMessage } from "../utils/errorUtils";
import type {
  ClientSummary,
  ClientWorkflowConfig,
  FeedbackMessage,
  Submission,
  SubmissionPayload,
} from "../types";

export function useWorkflowDashboard() {
  const [clients, setClients] = useState<ClientSummary[]>([]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedConfig, setSelectedConfig] =
    useState<ClientWorkflowConfig | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackMessage>(null);

  useEffect(() => {
    async function loadClients() {
      try {
        setIsLoading(true);
        const clientsData = await fetchClients();
        setClients(clientsData);
      } catch (error) {
        setFeedback({
          type: "error",
          message: getErrorMessage(error),
        });
      } finally {
        setIsLoading(false);
      }
    }

    loadClients();
  }, []);

  useEffect(() => {
    async function loadClientData() {
      if (!selectedClientId) {
        setSelectedConfig(null);
        setSubmissions([]);
        setFeedback(null);
        return;
      }

      try {
        setIsLoading(true);
        setFeedback(null);

        const [configData, submissionsData] = await Promise.all([
          fetchClientConfig(selectedClientId),
          fetchSubmissions(selectedClientId),
        ]);

        setSelectedConfig(configData);
        setSubmissions(submissionsData);
      } catch (error) {
        setFeedback({
          type: "error",
          message: getErrorMessage(error),
        });
      } finally {
        setIsLoading(false);
      }
    }

    loadClientData();
  }, [selectedClientId]);

  async function submitWorkflow(data: SubmissionPayload) {
    if (!selectedClientId) {
      return;
    }

    try {
      setFeedback(null);

      const createdSubmission = await createSubmission(selectedClientId, data);

      setSubmissions((currentSubmissions) => [
        createdSubmission,
        ...currentSubmissions,
      ]);

      setFeedback({
        type: "success",
        message: "Submission created successfully.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: getErrorMessage(error),
      });
    }
  }

  return {
    clients,
    selectedClientId,
    selectedConfig,
    submissions,
    isLoading,
    feedback,
    setSelectedClientId,
    submitWorkflow,
  };
}