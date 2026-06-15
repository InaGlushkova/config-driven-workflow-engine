import { Prisma } from "@prisma/client";

export type FieldType = "text" | "email" | "number" | "select" | "textarea";

export type FieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: string[];
};

export type ClientWorkflowConfig = {
  clientId: string;
  clientName: string;
  workflowName: string;
  enabledModules: string[];
  fields: FieldConfig[];
};

export type ClientParams = {
  clientId: string;
};

export type ValidationResult = {
  isValid: boolean;
  errors: string[];
};

export type CreateSubmissionInput = {
  clientId: string;
  workflow: string;
  data: Prisma.InputJsonValue;
  status?: string;
};

export type AppError = Error & {
    statusCode: number;
};

export type AssistantDecisionReportRequest = {
  clientId: string;
};

export type RiskLevel = "low" | "medium" | "high";

export type WorkflowDecisionReport = {
  title: string;
  healthScore: number;
  riskLevel: RiskLevel;
  summary: string;
  detectedSignals: string[];
  recommendedActions: string[];
  automationOpportunities: string[];
  metadata: {
    clientId: string;
    workflowName: string;
    totalSubmissions: number;
    requiredFields: number;
    optionalFields: number;
    generatedAt: string;
  };
};
