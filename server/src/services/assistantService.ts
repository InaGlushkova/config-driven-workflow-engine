import { createAppError } from "../utils/AppError.js";
import { getConfigByClientId } from "./clientConfigService.js";
import { findSubmissionsByClientId } from "../repos/submissionRepo.js";
import type { WorkflowDecisionReport, RiskLevel } from "../types/index.js";

type SubmissionData = Record<string, unknown>;

export async function generateWorkflowDecisionReport(
  clientId: string
): Promise<WorkflowDecisionReport> {
  if (!clientId) {
    throw createAppError("clientId is required", 400);
  }

  const config = getConfigByClientId(clientId);
  const submissions = await findSubmissionsByClientId(clientId);

  const requiredFields = config.fields.filter((field) => field.required);
  const optionalFields = config.fields.filter((field) => !field.required);

  const submissionData: SubmissionData[] = submissions.reduce<SubmissionData[]>(
    (validSubmissionData, submission) => {
      if (isRecord(submission.data)) {
        validSubmissionData.push(submission.data);
      }

      return validSubmissionData;
    },
    []
  );

  const highPriorityCount = countByStringValue(
    submissionData,
    "priority",
    "high"
  );

  const highRiskCount = countByStringValue(submissionData, "riskLevel", "high");
  const highValueCount = countHighNumberValues(submissionData, "orderValue", 1000);
  const heavyShipmentCount = countHighNumberValues(
    submissionData,
    "packageWeight",
    30
  );

  const riskScore =
    highPriorityCount * 18 +
    highRiskCount * 25 +
    highValueCount * 12 +
    heavyShipmentCount * 12;

  const riskLevel = getRiskLevel(riskScore);
  const healthScore = calculateHealthScore({
    totalSubmissions: submissions.length,
    riskScore,
    requiredFieldsCount: requiredFields.length,
  });

  return {
    title: "Workflow Decision Report",
    healthScore,
    riskLevel,
    summary: buildSummary({
      clientName: config.clientName,
      workflowName: config.workflowName,
      totalSubmissions: submissions.length,
      riskLevel,
      healthScore,
    }),
    detectedSignals: buildDetectedSignals({
      totalSubmissions: submissions.length,
      highPriorityCount,
      highRiskCount,
      highValueCount,
      heavyShipmentCount,
      requiredFieldsCount: requiredFields.length,
      optionalFieldsCount: optionalFields.length,
    }),
    recommendedActions: buildRecommendedActions({
      clientId,
      totalSubmissions: submissions.length,
      riskLevel,
      highPriorityCount,
      highRiskCount,
      highValueCount,
      heavyShipmentCount,
    }),
    automationOpportunities: buildAutomationOpportunities(clientId),
    metadata: {
      clientId,
      workflowName: config.workflowName,
      totalSubmissions: submissions.length,
      requiredFields: requiredFields.length,
      optionalFields: optionalFields.length,
      generatedAt: new Date().toISOString(),
    },
  };
}

function buildSummary(input: {
  clientName: string;
  workflowName: string;
  totalSubmissions: number;
  riskLevel: RiskLevel;
  healthScore: number;
}) {
  if (input.totalSubmissions === 0) {
    return `${input.workflowName} is configured for ${input.clientName}, but there is no workflow activity yet. The assistant is ready to evaluate submissions once operational data is available.`;
  }

  return `${input.workflowName} for ${input.clientName} has ${input.totalSubmissions} persisted submission${
    input.totalSubmissions === 1 ? "" : "s"
  }. Current workflow health is ${input.healthScore}/100 with a ${input.riskLevel} operational risk level.`;
}

function buildDetectedSignals(input: {
  totalSubmissions: number;
  highPriorityCount: number;
  highRiskCount: number;
  highValueCount: number;
  heavyShipmentCount: number;
  requiredFieldsCount: number;
  optionalFieldsCount: number;
}) {
  const signals = [
    `${input.totalSubmissions} submission${
      input.totalSubmissions === 1 ? "" : "s"
    } found in this workflow.`,
    `${input.requiredFieldsCount} required field${
      input.requiredFieldsCount === 1 ? "" : "s"
    } and ${input.optionalFieldsCount} optional field${
      input.optionalFieldsCount === 1 ? "" : "s"
    } configured.`,
  ];

  if (input.highPriorityCount > 0) {
    signals.push(`${input.highPriorityCount} high-priority request detected.`);
  }

  if (input.highRiskCount > 0) {
    signals.push(`${input.highRiskCount} high-risk finance case detected.`);
  }

  if (input.highValueCount > 0) {
    signals.push(`${input.highValueCount} high-value order detected.`);
  }

  if (input.heavyShipmentCount > 0) {
    signals.push(`${input.heavyShipmentCount} heavy shipment detected.`);
  }

  if (signals.length === 2) {
    signals.push("No critical risk signals detected yet.");
  }

  return signals;
}

function buildRecommendedActions(input: {
  clientId: string;
  totalSubmissions: number;
  riskLevel: RiskLevel;
  highPriorityCount: number;
  highRiskCount: number;
  highValueCount: number;
  heavyShipmentCount: number;
}) {
  if (input.totalSubmissions === 0) {
    return [
      "Create a sample submission to verify validation, persistence, and reporting.",
      "Review the client configuration before exposing the workflow to end users.",
      "Connect this service to a real AI provider when production data is available.",
    ];
  }

  const actions = ["Review the latest submissions before closing the workflow cycle."];

  if (input.riskLevel === "high") {
    actions.push("Escalate this workflow for manual review before automation.");
  }

  if (input.highPriorityCount > 0) {
    actions.push("Prioritize high-priority requests in the operational queue.");
  }

  if (input.highRiskCount > 0) {
    actions.push("Route high-risk finance cases through an approval step.");
  }

  if (input.highValueCount > 0) {
    actions.push("Add manager approval for high-value order requests.");
  }

  if (input.heavyShipmentCount > 0) {
    actions.push("Flag heavy shipments for logistics capacity review.");
  }

  if (actions.length === 1) {
    actions.push("Continue collecting submissions to identify stronger workflow patterns.");
  }

  return actions;
}

function buildAutomationOpportunities(clientId: string) {
  const common = [
    "Auto-flag incomplete or high-risk submissions.",
    "Notify the responsible team when priority conditions are detected.",
  ];

  const opportunitiesByClient: Record<string, string[]> = {
    "retail-client": [
      "Auto-route high-value orders to manager approval.",
      "Trigger priority notifications for urgent order requests.",
    ],
    "finance-client": [
      "Trigger compliance review for high-risk onboarding cases.",
      "Auto-assign approval tasks based on risk level.",
    ],
    "logistics-client": [
      "Auto-flag heavy shipments for warehouse capacity planning.",
      "Trigger tracking workflow after shipment request creation.",
    ],
  };

  return [...(opportunitiesByClient[clientId] ?? []), ...common];
}

function calculateHealthScore(input: {
  totalSubmissions: number;
  riskScore: number;
  requiredFieldsCount: number;
}) {
  const activityBonus = Math.min(input.totalSubmissions * 5, 20);
  const configBonus = Math.min(input.requiredFieldsCount * 4, 20);
  const riskPenalty = Math.min(input.riskScore, 45);

  return Math.max(35, Math.min(100, 70 + activityBonus + configBonus - riskPenalty));
}

function getRiskLevel(riskScore: number): RiskLevel {
  if (riskScore >= 45) {
    return "high";
  }

  if (riskScore >= 20) {
    return "medium";
  }

  return "low";
}

function countByStringValue(
  submissions: SubmissionData[],
  fieldName: string,
  expectedValue: string
) {
  return submissions.filter((data) => {
    const value = data[fieldName];

    return (
      typeof value === "string" &&
      value.toLowerCase() === expectedValue.toLowerCase()
    );
  }).length;
}

function countHighNumberValues(
  submissions: SubmissionData[],
  fieldName: string,
  threshold: number
) {
  return submissions.filter((data) => {
    const value = data[fieldName];

    return typeof value === "number" && value > threshold;
  }).length;
}

function isRecord(value: unknown): value is SubmissionData {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
