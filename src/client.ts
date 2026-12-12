import { AxiosInstance } from 'axios';

import { AppResponse } from './types';
import { buildResponse } from './response';
import { buildBaseUrl, createHttpClient, defaultTimeout } from './http';

import Servers, { ServerObject } from './servers';
import Users from './users';
import Webhooks from './webhooks';
import APIKeys from './keys';

/**
 * @enum ServerFilter
 *   The filter to use when getting servers
 */
export enum ServerFilter {
    NONE = 0,
    MINIMAL = 1,
    STATUS = 2
}

/**
 * @enum ServerCountFilter
 *   The filter to use when getting server count
 */
export enum ServerCountFilter {
    NONE = 0,
    ONLINE = 1,
    OFFLINE = 2,
    BYSERVERTYPE = 3
}

/**
 * @enum ServerType
 *   The server type to use when getting server count
 */
export enum ServerType {
    VANILLA = "349bf6c7-2d19-4e42-bcee-592fa862bcee",
    CRAFTBUKKIT = "afa8b9d6-592d-4016-9dd7-eed4185ca8b8",
    SPIGOT = "de188054-f3ac-472d-81d6-c57f0412bfa6",
    PAPER = "f738fb40-223e-4010-bd07-af4caabdf3dd",
    BUNGEECORD = "1a1bb7be-219f-4dc8-9a6a-4a10dc725391",
    WATERFALL = "f49ad4bf-7900-45a4-940b-c97468fbba1f",
    FORGE = "8e3aecd7-b81b-4827-a3e2-93a701cdd3b4",
    FABRIC = "c45acfcf-b4a1-4733-aab0-f78e1091ae16",
    BEDROCK = "87c2620f-48a0-47e6-97c1-ff5fbbc128f3",
    PURPUR = "984ed3d3-636d-4535-82b2-7c1048782c64"
}


/**
 * @class Client
 * The main class for interacting with the MCSS API
 * @example
 * ```js
 * const client = new Client("127.0.0.1", 8080, "API_KEY", true);
 * ```
 */

export default class Client {
    #instance: AxiosInstance;
    #ip: string;
    #port: string | number | null;
    #https: boolean;

    /**
     * The server class
     * @type {Servers}
     */
    servers: Servers;

    /**
     * The users class
     * @type {Users}
     */
    users: Users;

    /**
     * The webhooks class
     * @type {Webhooks}
     */
    webhooks: Webhooks;

    apikeys: APIKeys;

    constructor(ip: string, port: string|number|null, apiKey: string, https: boolean = true, timeout: number = defaultTimeout) {

        if(!ip || !port || !apiKey) throw new Error("Missing parameters");

        this.#ip = ip;
        this.#port = port;
        this.#https = https;

        this.#instance = createHttpClient(buildBaseUrl(ip, port, https), apiKey, timeout);

        this.servers = new Servers(this.#instance);
        this.users = new Users(this.#instance);
        this.webhooks = new Webhooks(this.#instance);
        this.apikeys = new APIKeys(this.#instance);
    }

    /**
     * Get the stats of the panel
     * @returns {Promise<AppResponse>}
     */
    public async getStats(): Promise<AppResponse> {
        const response = await this.#instance.get("");
        return buildResponse(response.status, response.data);
    }

    /**
     * Get all servers
     * @param {ServerFilter|number} filter - The filter to use
     * @returns {Promise<ServerObject[]|AppResponse>}
     */
    public async getServers(filter: ServerFilter|number = 0): Promise<ServerObject[]|AppResponse> {
        const response = await this.#instance.get(`servers`, { params: { filter } });
        if(response.status !== 200) return buildResponse(response.status, response.data);
        return response.data.map((server: any) => new ServerObject(this.#instance, response.status, server));
    }

    /**
     * Get the amount of servers
     * @param {ServerCountFilter|number} filter - The filter to use
     * @param {ServerType|string} serverTypeId - The server type to use
     * @returns {Promise<AppResponse>}
     */
    public async getServerCount(filter: ServerCountFilter|number = 0, serverTypeId?: ServerType|string): Promise<AppResponse> {
        if(filter === ServerCountFilter.BYSERVERTYPE && !serverTypeId) throw new Error("Missing serverTypeId parameter");
        const response = await this.#instance.get(`servers/count`, { params: { filter, serverTypeId } });
        return buildResponse(response.status, response.data);
    }

    /**
     * Get MCSS settings
     * @returns {Promise<AppResponse>}
     */
    public async getSettings(): Promise<AppResponse> {
        const response = await this.#instance.get(`mcss/settings/All`);
        return buildResponse(response.status, response.data);
    }

    /**
     * Update the MCSS settings
     * @param {number} deleteOldBackupsThreshold - The number of backups to keep
     * @returns {Promise<AppResponse>}
     */
    public async updateSettings(deleteOldBackupsThreshold: number): Promise<AppResponse> {
        if(deleteOldBackupsThreshold === undefined) throw new Error("Missing deleteOldBackupsThreshold parameter");
        const response = await this.#instance.patch(`mcss/settings`, { deleteOldBackupsThreshold });
        return buildResponse(response.status, response.data);
    }

    /**
     * Sets the API key
     * @returns {void}
     */
    public setApiKey(apiKey: string): void { this.#instance.defaults.headers.apiKey = apiKey; }

    /**
     * Sets the IP
     * @returns {void}
     */
    public setIp(ip: string): void {
        this.#instance.defaults.baseURL = buildBaseUrl(ip, this.#port, this.#https);
        this.#ip = ip;
    }

    /**
     * Sets the Port
     * @returns {void}
     */
    public setPort(port: string|number): void {
        this.#instance.defaults.baseURL = buildBaseUrl(this.#ip, port, this.#https);
        this.#port = port;
    }

    /**
     * Sets the Http protocol
     * @returns {void}
     */
    public setHttps(https: boolean): void {
        this.#instance.defaults.baseURL = buildBaseUrl(this.#ip, this.#port, https);
        this.#https = https;
    }

}
