import { AxiosInstance } from "axios";

import { AppResponse } from "./types";
import { buildResponse } from "./response";
import { toPathId } from "./path";

import Key from "./builders/Key";

export default class APIKeys {
    #instance: AxiosInstance;

    constructor(instance: AxiosInstance) {
        this.#instance = instance;
    }

    /**
     * Gets a list of all API keys.
     * @returns {Promise<AppResponse>} A promise that resolves to an AppResponse containing the list of keys.
     */
    async get(): Promise<AppResponse> {
        const response = await this.#instance.get(`keys`);
        return buildResponse(response.status, response.data);
    }

    /**
     * Creates a new API key.
     * @param {Key} key - The Key instance to create.
     * @returns {Promise<AppResponse>} A promise that resolves to an AppResponse containing the created key.
     */
    async create(key: Key): Promise<AppResponse> {
        const response = await this.#instance.post(`keys`, key.toJSON());
        return buildResponse(response.status, response.data);
    }

    async rotate(keyId: string): Promise<AppResponse> {
        const response = await this.#instance.post(`keys/${toPathId(keyId)}/rotate`);
        return buildResponse(response.status, response.data);
    }

    /**
     * Deletes an API key by its ID.
     * @param {string} keyId - The ID of the key to delete.
     * @returns {Promise<AppResponse>} A promise that resolves to an AppResponse indicating the result of the deletion.
     */
    async delete(keyId: string): Promise<AppResponse> {
        const response = await this.#instance.delete(`keys/${toPathId(keyId)}`);
        return buildResponse(response.status, response.data);
    }
}
