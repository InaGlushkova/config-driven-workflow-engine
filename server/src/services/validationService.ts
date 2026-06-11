import { ClientWorkflowConfig, ValidationResult } from "../types/index.js";

function isEmpty(value: unknown): boolean {
    return value === undefined || value === null || value === "";
}

function isValidEmail(value: unknown): boolean {
    return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateSubmission(
    config: ClientWorkflowConfig,
    data: Record<string, unknown>
): ValidationResult {
    const errors: string[] = [];

    for (const field of config.fields) {
        const value = data[field.name];

        if(field.required && isEmpty(value)) {
            errors.push(`${field.label} is required`);
            continue;
        }

        if(isEmpty(value)) {
            continue;
        }

        if(field.type === "email" && !isValidEmail(value)) {
            errors.push(`${field.label} must be a valid email`);
        }

        if(field.type === "number" && typeof value !== "number") {
            errors.push(`${field.label} must be a number`);
        }

        if(field.type === "select" && field.options && typeof value === "string") {
            if(!field.options.includes(value)) {
                errors.push(`${field.label} must be one of: ${field.options.join(", ")}`);
            }
        }
    }
    return {
        isValid: errors.length === 0,
        errors
    };
}