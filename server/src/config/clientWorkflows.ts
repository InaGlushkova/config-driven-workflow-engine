import type { ClientWorkflowConfig } from "../types/index.js";

export const ClientWorkflows: Record<string, ClientWorkflowConfig> = {
    "retail-client": {
        clientId: "retail-client",
        clientName: "Retail Client",
        workflowName: "Order Request Workflow",
        enabledModules: ["orders", "notifications", "analytics"],
        fields: [
            { name: "companyName", label: "Company Name", type: "text", required: true },
            { name: "contactEmail", label: "Contact Email", type: "email", required: true },
            { name: "orderValue", label: "Order Value", type: "number", required: true },
            {
                name: "priority",
                label: "Priority",
                type: "select",
                required: true,
                options: ["low", "medium", "high"],
            },
        ]
    },

    "finance-client": {
        clientId: "finance-client",
        clientName: "Finance Client",
        workflowName: "Client Onboarding Workflow",
        enabledModules: ["kyc", "approval", "risk-check"],
        fields: [
        { name: "fullName", label: "Full Name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "annualIncome", label: "Annual Income", type: "number", required: true },
        {
            name: "riskLevel",
            label: "Risk Level",
            type: "select",
            required: true,
            options: ["low", "medium", "high"],
        },
        ],
    },

    "logistics-client": {
        clientId: "logistics-client",
        clientName: "Logistics Client",
        workflowName: "Shipment Request Workflow",
        enabledModules: ["shipments", "tracking", "warehouse"],
        fields: [
        { name: "sender", label: "Sender", type: "text", required: true },
        { name: "destination", label: "Destination", type: "text", required: true },
        { name: "packageWeight", label: "Package Weight", type: "number", required: true },
        { name: "notes", label: "Notes", type: "textarea", required: false },
        ],
    },
};