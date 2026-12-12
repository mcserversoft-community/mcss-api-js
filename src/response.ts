import { AppResponse } from "./types";

const errorMessages: Record<number, string> = {
    400: "Invalid request",
    401: "Incorrect API key",
    403: "You do not have permission to access this resource",
    404: "Resource not found",
    409: "Request conflicts with the current state of the resource",
    500: "MCSS encountered an internal error"
};

export function buildResponse(code: number, data?: any): AppResponse {
    if(code === 204) return { status: code, data: {} };
    if(code >= 200 && code < 300) return { status: code, data };
    return { status: code, error: { message: errorMessages[code] ?? "An unexpected error occurred" } };
}
