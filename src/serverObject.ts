import { AxiosInstance } from "axios";

import { AppResponse } from "./types";
import { buildResponse } from "./response";
import { toPathId } from "./path";
import { buildExecuteRequest } from "./execute";

import Server from "./builders/Server";
import Scheduler from "./scheduler";
import Backups from "./backups";

/**
 * @class ServerObject
 * The server interface
 * @hideconstructor
 */
export class ServerObject {
    #instance: AxiosInstance;
    statusCode: number;
    raw: any;
    serverId: string;
    status: number;
    name: string;
    description: string;
    pathToFolder: string;
    folderName: string;
    type: string;
    creationDate: string;
    isSetToAutoStart: boolean;
    forceSaveOnStop: boolean;
    keepOnline: number;
    javaAllocatedMemory: number;
    javaStartupLine: string;

    /**
     * Scheduler  of server object
     * @type {Scheduler}
     */
    scheduler: Scheduler;

    /**
     * Backups  of server object
     * @type {Backups}
     */
    backups: Backups;

    constructor(instance: AxiosInstance, statusCode: number, data: any) {
        this.#instance = instance;
        this.statusCode = statusCode;
        this.raw = data;
        this.serverId = data.serverId;
        this.status = data.status;
        this.name = data.name;
        this.description = data.description;
        this.pathToFolder = data.pathToFolder;
        this.folderName = data.folderName;
        this.type = data.type;
        this.creationDate = data.creationDate;
        this.isSetToAutoStart = data.isSetToAutoStart;
        this.forceSaveOnStop = data.forceSaveOnStop;
        this.keepOnline = data.keepOnline;
        this.javaAllocatedMemory = data.javaAllocatedMemory;
        this.javaStartupLine = data.javaStartupLine;

        if(!this.serverId) throw new Error("No server ID specified");

        this.scheduler = new Scheduler(this.#instance, this.serverId);
        this.backups = new Backups(this.#instance, this.serverId);
    }

    /**
     *   Gets the server's stats
     * @returns {Promise<AppResponse>}
     */
    async getStats(): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.serverId)}/stats`);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Gets the server's icon
     * @returns {Promise<AppResponse>}
     */
    async getIcon(): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.serverId)}/icon`, { responseType: "arraybuffer" });
        return buildResponse(response.status, response.data);
    }

    /**
     * Executes a command on the server
     * @param {ServerAction|number|string[]} command - The command to execute
     * @returns {Promise<AppResponse>}
     */
    async execute(...command: (number | string)[]): Promise<AppResponse> {
        const { type, body } = buildExecuteRequest(command);
        const response = await this.#instance.post(`servers/${toPathId(this.serverId)}/execute/${type}`, body);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Edits the server
     * @param {Server|object} changes - The object to edit
     * @returns {Promise<AppResponse>}
     */
    async edit(changes: Server | object): Promise<AppResponse> {
        const response = await this.#instance.put(`servers/${toPathId(this.serverId)}`, changes);
        return buildResponse(response.status, response.data);
    }

    /**
     *   Gets the server's console
     * @param {number} AmountOfLines - The amount of lines to get, -1 for all lines
     * @param {boolean} Reversed - Whether to reverse the output
     * @param {boolean} takeFromBeginning - Whether to take the output from the beginning
     * @returns {Promise<AppResponse>}
     */
    async getConsole(AmountOfLines: number = 5, Reversed: boolean = false, takeFromBeginning: boolean = false): Promise<AppResponse> {
        const response = await this.#instance.get(`servers/${toPathId(this.serverId)}/console`, { params: { AmountOfLines, Reversed, takeFromBeginning } });
        return buildResponse(response.status, response.data);
    }

    /**
     *   Checks whether the console is outdated
     * @param {string} secondLastLine - The second last line of the console (required)
     * @param {string} lastLine - The last line of the console (required)
     * @returns {Promise<AppResponse>}
     */
    async isConsoleOutdated(secondLastLine: string, lastLine: string): Promise<AppResponse> {
        if(!secondLastLine || !lastLine) throw new Error("No second last line or last line specified");
        const response = await this.#instance.get(`servers/${toPathId(this.serverId)}/console/outdated`, { params: { secondLastLine, lastLine } });
        return buildResponse(response.status, response.data);
    }

}
