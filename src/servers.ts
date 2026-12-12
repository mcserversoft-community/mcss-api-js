import { AxiosInstance } from "axios";

import { AppResponse } from "./types";
import { buildResponse } from "./response";
import { toPathId } from "./path";
import { buildExecuteRequest } from "./execute";
import { ServerFilter } from "./client";
import { ServerObject } from "./serverObject";

export { ServerObject } from "./serverObject";

/**
 * @enum ServerAction
 *   The server action enum
 */
export enum ServerAction {
    InvalidOrEmpty = 0,
    Stop = 1,
    Start = 2,
    Kill = 3,
    Restart = 4,
}

/**
 * @class Servers
 *   The servers class
 * @example
 * ```js
 * let servers = client.servers;
 * ```
 */
export default class Servers {
    #instance: AxiosInstance;
    server: string | null;

    constructor(instance: AxiosInstance) {
        this.#instance = instance;
        this.server = null;
    }

    /**
     *   Gets the server with the specified ID
     * @param {string} Id - The server ID
     * @param {ServerFilter|number} filter - The filter to apply
     * @returns {Promise<ServerObject|AppResponse>}
     */
    public async get(Id: string, filter: ServerFilter|number = 0): Promise<ServerObject|AppResponse> {
        if(!Id) throw new Error("No server ID specified");
        const response = await this.#instance.get(`servers/${toPathId(Id)}`, { params: { filter } });
        if(response.status !== 200) return buildResponse(response.status, response.data);
        this.server = Id;
        return new ServerObject(this.#instance, response.status, response.data);
    }

    /**
     *   Executes a command on the specified servers
     * @param {string[]} serverIds - The servers to execute the command on
     * @param {ServerAction|number|string[]} command - The command to execute
     * @returns {Promise<AppResponse>}
     */
    public async execute(serverIds: string[], ...command: (number | string)[]): Promise<AppResponse> {
        if(!serverIds.length) throw new Error("No servers selected");
        const { type, body } = buildExecuteRequest(command);
        const response = await this.#instance.post(`servers/execute/${type}`, { serverIds, ...body });
        return buildResponse(response.status, response.data);
    }

}
