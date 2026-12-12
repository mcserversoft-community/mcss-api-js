import axios, { AxiosInstance } from "axios";

export const defaultTimeout = 30000;

export function buildBaseUrl(host: string, port: string | number | null, https: boolean): string {
    if(!host || /[\/\\@?#\s]/.test(host)) throw new Error("Invalid host");
    const portNumber = Number(port);
    if(port && (!Number.isInteger(portNumber) || portNumber < 1 || portNumber > 65535)) throw new Error("Invalid port");
    return `${https ? "https" : "http"}://${host}:${port ? portNumber : ""}/api/v2/`;
}

export function createHttpClient(baseURL: string, apiKey: string, timeout: number): AxiosInstance {
    const instance = axios.create({
        baseURL,
        timeout,
        maxRedirects: 0,
        validateStatus: () => true,
        headers: { apiKey }
    });

    instance.interceptors.response.use(undefined, (error) => {
        return Promise.reject(new Error(`Request to MCSS failed: ${error.message}`));
    });

    return instance;
}
