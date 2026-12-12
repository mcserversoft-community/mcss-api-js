/**
 * @enum ServerPermissions
 * Enum representing the permissions that can be granted to a server.
 * Each permission corresponds to a specific action that can be performed on the server.
 */
export enum ServerPermissions {
    VIEW_STATS = "viewStats",
    VIEW_CONSOLE = "viewConsole",
    USE_CONSOLE = "useConsole",
    USE_SERVER_ACTIONS = "useServerActions",
    EDIT_SERVER = "editServer",
    VIEW_BACKUPS = "viewBackups",
    CREATE_BACKUP = "createBackup",
    EDIT_BACKUP = "editBackup",
    DELETE_BACKUPS = "deleteBackups",
    TRIGGER_BACKUP = "triggerBackup",
    VIEW_SCHEDULER_TASKS = "viewSchedulerTasks",
    CREATE_SCHEDULER_TASKS = "createSchedulerTasks",
    EDIT_SCHEDULER_TASK = "editSchedulerTask",
    DELETE_SCHEDULER_TASKS = "deleteSchedulerTasks",
    TRIGGER_SCHEDULER_TASK = "triggerSchedulerTask"
}

export type CustomServerPermissions = Record<string, Partial<Record<ServerPermissions, boolean>>>;
