export type FieldType = "text" | "email" | "number" | "select" | "textarea";

export type FieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: string[];
};

export type ClientSummary = {
  clientId: string;
  clientName: string;
  workflowName: string;
};

export type ClientWorkflowConfig = {
  clientId: string;
  clientName: string;
  workflowName: string;
  enabledModules: string[];
  fields: FieldConfig[];
};

export type ApiErrorResponse = {
  message?: string;
};

export type SubmissionPayload = Record<string, unknown>;

export type Submission = {
  id: string;
  clientId: string;
  workflow: string;
  data: Record<string, unknown>;
  status: string;
  createdAt: string;
};

export type ClientSelectorProps = {
  clients: ClientSummary[];
  selectedClientId: string;
  onSelectClient: (clientId: string) => void;
};

export type DynamicFormProps = {
  config: ClientWorkflowConfig;
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
};

export type FeedbackType = "success" | "error" | "info";

export type FeedbackMessage = {
  type: FeedbackType;
  message: string;
} | null;