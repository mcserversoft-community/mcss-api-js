import { CustomServerPermissions, ServerPermissions } from "./Permissions";

export default class User {
    username: string;
    password: string;
    enabled: boolean;
    isAdmin: boolean;
    hasAccessToAllServers: boolean;
    customServerPermissions: CustomServerPermissions;

    /**
     * 
     * @param username 
     * @param password 
     * @param enabled 
     * @param isAdmin 
     * @param hasAccessToAllServers 
     * @param customServerPermissions 
     */
    constructor(username: string, password: string, enabled: boolean, isAdmin: boolean, hasAccessToAllServers: boolean, customServerPermissions?: CustomServerPermissions) {
        this.username = username;
        this.password = password;
        this.enabled = enabled;
        this.isAdmin = isAdmin;
        this.hasAccessToAllServers = hasAccessToAllServers;
        this.customServerPermissions = customServerPermissions || {};
    }

    /**
     *   Get the username
     * @returns {string}
     */
    public getUsername(): string { return this.username; }

    /**
     *   Get the password
     * @returns {string}
     */
    public getPassword(): string { return this.password; }

    /**
     *   Get the enabled status
     * @returns {boolean}
     */
    public getEnabled(): boolean { return this.enabled; }

    /**
     *   Get the isAdmin status
     * @returns {boolean}
     */
    public getIsAdmin(): boolean { return this.isAdmin; }

    /**
     *   Get the hasAccessToAllServers status
     * @returns {boolean}
     */
    public HasAccessToAllServers(): boolean { return this.hasAccessToAllServers; }

    /**
     *   Get the customServerPermissions
     * @returns {object[]}
     */
    public getCustomServerPermissions(): CustomServerPermissions { return this.customServerPermissions; }

    /**
     *   Set the username
     * @param {string} username - The username
     * @returns {User}
     */
    public setUsername(username: string): User { this.username = username; return this; }

    /**
     *   Set the password
     * @param {string} password - The password
     * @returns {User}
     */
    public setPassword(password: string): User { this.password = password; return this; }

    /**
     *   Set the enabled status
     * @param {boolean} enabled - The enabled status
     * @returns {User}
     */
    public setEnabled(enabled: boolean): User { this.enabled = enabled; return this; }

    /**
     *   Set the isAdmin status
     * @param {boolean} isAdmin - The isAdmin status
     * @returns {User}
     */
    public setIsAdmin(isAdmin: boolean): User { this.isAdmin = isAdmin; return this; }

    /**
     *   Set the hasAccessToAllServers status
     * @param {boolean} hasAccessToAllServers - The hasAccessToAllServers status
     * @returns {User}
     */
    public setHasAccessToAllServers(hasAccessToAllServers: boolean): User { this.hasAccessToAllServers = hasAccessToAllServers; return this; }
    
    /**
     *   Set the customServerPermissions
     * @param {CustomServerPermissions} customServerPermissions - The customServerPermissions
     * @returns {User}
     */
    public setCustomServerPermissions(customServerPermissions: CustomServerPermissions): User {
        this.customServerPermissions = customServerPermissions;
        return this;
    } 

    /**
     *   Add a custom server permission
     * @param {string} serverId - The server ID
     * @param {ServerPermissions} permission - The permission
     * @param {boolean} value - The value
     * @returns {User}
     */
    public addCustomServerPermission(serverId: string, permission: ServerPermissions, value: boolean): User {
        this.customServerPermissions[serverId] = { ...this.customServerPermissions[serverId], [permission]: value };
        return this;
    }

    /**
     *   Remove a custom server permission
     * @param {string} serverId - The server ID
     * @returns {User}
     */
    public removeCustomServerPermission(serverId: string): User {
        delete this.customServerPermissions[serverId];
        return this;
    }

    /**
     *   Convert the user to JSON
     * @returns {object}
     */
    public toJSON(): object {
        return {
            username: this.username,
            password: this.password,
            passwordRepeat: this.password,
            enabled: this.enabled,
            isAdmin: this.isAdmin,
            hasAccessToAllServers: this.hasAccessToAllServers,
            customServerPermissions: this.customServerPermissions
        }
    }

}