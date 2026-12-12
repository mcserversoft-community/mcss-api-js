import { AxiosInstance } from "axios";

import { AppResponse } from "./types";
import { buildResponse } from "./response";
import { toPathId } from "./path";

import Webhook from "./builders/Webhook";

export default class Webhooks {
    #instance: AxiosInstance;

    constructor(instance: AxiosInstance) {
        this.#instance = instance;
    }

    /**
     * Create a webhook
     * @param {Webhook} webhook The webhook to create
     * @returns {Promise<AppResponse>} The response from the API
     */
    async create(webhook: Webhook): Promise<AppResponse> {
        const response = await this.#instance.post(`webhooks`, webhook.toJSON());
        return buildResponse(response.status, response.data);
    }

    /**
     * Get a webhook by its ID
     * @param {string|null} webhookId The ID of the webhook to get, leave empty to get all webhooks
     * @returns {Promise<AppResponse>} The response from the API
     */
    async get(webhookId?: string|null): Promise<AppResponse> {
        const response = await this.#instance.get(webhookId ? `webhooks/${toPathId(webhookId)}` : `webhooks`);
        return buildResponse(response.status, response.data);
    }

    /**
     * Edit a webhook
     * @param {string} webhookId The ID of the webhook to edit
     * @param {Webhook} webhook The webhook to edit
     * @returns {Promise<AppResponse>} The response from the API
     */
    async edit(webhookId: string, webhook: Webhook): Promise<AppResponse> {
        const response = await this.#instance.put(`webhooks/${toPathId(webhookId)}`, webhook.toJSON());
        return buildResponse(response.status, response.data);
    }

    /**
     * Delete a webhook
     * @param {string} webhookId The ID of the webhook to delete
     * @returns {Promise<AppResponse>} The response from the API
     */
    async delete(webhookId: string): Promise<AppResponse> {
        const response = await this.#instance.delete(`webhooks/${toPathId(webhookId)}`);
        return buildResponse(response.status, response.data);
    }
}
