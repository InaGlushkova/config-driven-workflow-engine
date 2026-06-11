import { AppError } from "../types/index.js";

export function createAppError(message: string, statusCode = 400): AppError {
    const error = new Error(message) as AppError;
    error.statusCode = statusCode;

    return error;
}

export function getErrorResponse(error: unknown) {
    if(error instanceof Error && 'statusCode' in error) {
        return {
            statusCode: Number(error.statusCode) || 500,
            message: error.message
        };
    }

    return {
        statusCode: 500,
        message: "internal server error"
    };
}
