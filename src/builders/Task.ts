/**
 * @enum TaskAction
 *   The server action a scheduled task runs
 */
export enum TaskAction {
    Stop = 0,
    Start = 1,
    Kill = 2,
    Restart = 3
}

/**
 * @enum PlayerRequirement
 *   The player requirement for a scheduled task to run
 */
export enum PlayerRequirement {
    None = 0,
    Empty = 1,
    AtLeastOne = 2
}

export default class Task {
    name: string;
    enabled: boolean;
    playerRequirement: PlayerRequirement|number;
    timing: object | null;
    job: object | null;

    /**
     * @param name
     * @param enabled
     * @param playerRequirement
     */
    constructor(name: string, enabled: boolean, playerRequirement: PlayerRequirement|number = PlayerRequirement.None) {
        this.name = name;
        this.enabled = enabled;
        this.playerRequirement = playerRequirement;
        this.timing = null;
        this.job = null;
    }


    /**
     *   Get the name
     * @returns {string}
     */
    public getName(): string { return this.name; }

    /**
     *   Set the name
     * @param {string} name - The name
     */
    public setName(name: string): Task { this.name = name; return this; }

    /**
     *   Get the enabled status
     * @returns {boolean}
     */
    public getEnabled(): boolean { return this.enabled; }

    /**
     *   Set the enabled status
     * @param {boolean} enabled - The enabled status
     */
    public setEnabled(enabled: boolean): Task { this.enabled = enabled; return this; }

    /**
     *   Get the player requirement
     * @returns {number}
     */
    public getPlayerRequirement(): number { return this.playerRequirement; }

    /**
     *   Set the player requirement
     * @param {PlayerRequirement|number} playerRequirement - The player requirement
     */
    public setPlayerRequirement(playerRequirement: PlayerRequirement|number): Task { this.playerRequirement = playerRequirement; return this; }

    /**
     *   Get the timing
     * @returns {object}
     */
    public getTiming(): object | null { return this.timing; }

    /**
     *   Set the timing
     * @param {object|boolean} timing - A timing object, or whether an interval task repeats
     * @param {number} interval - The interval, only used when timing is a boolean
     */
    public setTiming(timing: object | boolean, interval?: number): Task {
        if(typeof timing === 'boolean') {
            this.timing = { repeat: timing, interval };
            return this;
        }
        this.timing = timing;
        return this;
    }

    public setFixedTime(repeat: boolean, timeSpan: string): Task {
        this.timing = { repeat, timeSpan };
        return this;
    }

    public setInterval(repeat: boolean, interval: number): Task {
        this.timing = { repeat, interval };
        return this;
    }

    public setTimeless(): Task {
        this.timing = {};
        return this;
    }

    /**
     *   Get the job
     * @returns {object}
     */
    public getJob(): object | null { return this.job; }

    /**
     *   Set the job
     * @param {TaskAction|string|string[]|object} job - An action, a command, a list of commands or a job object
     */
    public addJob(job: TaskAction | string | string[] | object): Task {
        if(Array.isArray(job)) this.job = { commands: job };
        else if(typeof job === 'string') this.job = { commands: [job] };
        else if(typeof job === 'number') this.job = { action: job };
        else this.job = job;
        return this;
    }

    public addBackupJob(backupIdentifier: string): Task {
        this.job = { backupIdentifier };
        return this;
    }

    /**
     *   Convert the task to JSON
     * @returns {object}
     */
    public toJSON(): object {
        return {
            name: this.name,
            enabled: this.enabled,
            playerRequirement: this.playerRequirement,
            timing: this.timing ?? undefined,
            job: this.job ?? undefined
        }
    }

}
