import { AxiosInstance } from "axios";

import { AppResponse } from "./types";
import { buildResponse } from "./response";
import { toPathId } from "./path";

import User from "./builders/User";

export default class Users {
    #instance: AxiosInstance;

    constructor(instance: AxiosInstance) {
        this.#instance = instance;
    }

    /**
     *   Get all users
     * @returns {Promise<AppResponse>}
     */
    public async get(): Promise<AppResponse> {
        const response = await this.#instance.get(`users`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Get a specific user
     * @param {string} id - The user ID
     * @returns {Promise<AppResponse>}
     */
    public async getUser(id: string): Promise<AppResponse> {
        const response = await this.#instance.get(`users/${toPathId(id)}`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Create a new user
     * @param {object|User} user - The user data
     * @returns {Promise<AppResponse>}
     */
    public async createUser(user: object | User): Promise<AppResponse> {
        const response = await this.#instance.post(`users`, user);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Update a user
     * @param {string} id - The user ID
     * @param {object|User} user - The user data
     * @returns {Promise<AppResponse>}
     */
    public async updateUser(id: string, user: object | User): Promise<AppResponse> {
        const response = await this.#instance.put(`users/${toPathId(id)}`, user);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Delete a user
     * @param {string} id - The user ID
     * @returns {Promise<AppResponse>}
     */
    public async deleteUser(id: string): Promise<AppResponse> {
        const response = await this.#instance.delete(`users/${toPathId(id)}`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Wipe all panel user sessions
     * @returns {Promise<AppResponse>}
     */
    public async wipeSessions(): Promise<AppResponse> {
        const response = await this.#instance.post(`users/wipe/sessions`);
        return buildResponse(response.status, response.data);
    }

}
