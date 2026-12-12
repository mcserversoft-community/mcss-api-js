import { AxiosInstance } from "axios";

import { AppResponse } from './types';
import { buildResponse } from './response';
import { toPathId } from "./path";

import Task from "./builders/Task";

/**
 * @enum TaskFilter
 *   The scheduler response object
 */
export enum TaskFilter {
    None = 0,
    FixedTime = 1,
    Interval = 2,
    Timeless = 3
}

export default class Scheduler {
    #instance: AxiosInstance;
    server: string;

    constructor(instance: AxiosInstance, serverId: string) {
        this.#instance = instance;
        this.server = serverId;
    }

    /**
     *   Get the current scheduler status
     * @returns {Promise<AppResponse>}
     */
    public async get(): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.server)}/scheduler`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Get all tasks
     * @param {TaskFilter|number} filter - The filter to apply
     * @returns {Promise<AppResponse>}
     */
    public async getTasks(filter: TaskFilter|number = 0): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.server)}/scheduler/tasks${filter ? `?filter=${filter}` : ''}`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Get a specific task
     * @param {string} Id - The task ID
     * @returns {Promise<AppResponse>}
     */
    public async getTask(Id: string): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.server)}/scheduler/tasks/${toPathId(Id)}`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Create a new task
     * @param {Task|object} data - The task data
     * @returns {Promise<AppResponse>}
     */
    public async create(data: Task|object): Promise<AppResponse> {
        const response = await this.#instance.post(`servers/${toPathId(this.server)}/scheduler/tasks`, data);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Update a task
     * @param {string} Id - The task ID
     * @param {Task|object} data - The task data
     * @returns {Promise<AppResponse>}
     */
    public async update(Id: string, data: Task|object): Promise<AppResponse> {
        const response = await this.#instance.put(`servers/${toPathId(this.server)}/scheduler/tasks/${toPathId(Id)}`, data);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Delete a task
     * @param {string} Id - The task ID
     * @returns {Promise<AppResponse>}
     */
    public async delete(Id: string): Promise<AppResponse> {
        const response = await this.#instance.delete(`servers/${toPathId(this.server)}/scheduler/tasks/${toPathId(Id)}`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Execute a task
     * @param {string} Id - The task ID
     * @returns {Promise<AppResponse>}
     */
    public async run(Id: string): Promise<AppResponse> {
        const response = await this.#instance.post(`servers/${toPathId(this.server)}/scheduler/tasks/${toPathId(Id)}`);
        return buildResponse(response.status, response.data);
    }

}
