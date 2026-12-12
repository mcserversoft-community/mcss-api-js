import { AxiosInstance } from "axios";

import { AppResponse } from './types';
import { buildResponse } from './response';
import { toPathId } from "./path";

import Backup from "./builders/Backup";

export default class Backups {
    #instance: AxiosInstance;
    server: string;

    constructor(instance: AxiosInstance, serverId: string) {
        this.#instance = instance;
        this.server = serverId;
    }

    /**
     *   Get all backups
     * @param {number} filter - The filter to apply
     * @returns {Promise<AppResponse>}
     */
    public async get(filter?: number): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.server)}/backups`, { params: { filter } });
        return buildResponse(response.status, response.data);
    }

    /**
     *   Get backup stats
     * @returns {Promise<AppResponse>}
     */
    public async getStats(): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.server)}/backups/stats`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Get a specific backup
     * @param {string} backup - The backup ID
     * @returns {Promise<AppResponse>}
     */
    public async getBackup(backup: string): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.server)}/backups/${toPathId(backup)}`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Create a new backup
     * @param {Backup} data - The backup data
     * @returns {Promise<AppResponse>}
     */
    public async create(data: Backup): Promise<AppResponse> {
        if(!data.name || !data.destination) throw new Error('Missing required parameters');
        const response = await this.#instance.post(`servers/${toPathId(this.server)}/backups`, data);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Update a backup
     * @param {string} backup - The backup ID
     * @param {Backup|object} data - The backup data
     * @returns {Promise<AppResponse>}
     */
    public async update(backup: string, data: Backup|object): Promise<AppResponse> {
        const response = await this.#instance.put(`servers/${toPathId(this.server)}/backups/${toPathId(backup)}`, data);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Delete a backup
     * @param {string} backup - The backup ID
     * @returns {Promise<AppResponse>}
     */
    public async delete(backup: string): Promise<AppResponse> {
        const response = await this.#instance.delete(`servers/${toPathId(this.server)}/backups/${toPathId(backup)}`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Run a backup
     * @param {string} backup - The backup ID
     * @returns {Promise<AppResponse>}
     */
    public async run(backup: string): Promise<AppResponse> {
        const response = await this.#instance.post(`servers/${toPathId(this.server)}/backups/${toPathId(backup)}`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Gets server backup history
     * @returns {Promise<AppResponse>}
     */
    public async getHistory(): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.server)}/backups/history`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Clears server backup history
     * @returns {Promise<AppResponse>}
     */
    public async clearHistory(): Promise<AppResponse> {
        const response = await this.#instance.post(`servers/${toPathId(this.server)}/backups/history/clear`);
        return buildResponse(response.status, response.data);
    }

}
