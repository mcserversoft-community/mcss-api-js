# MCSS API JS

<div align="center">

[![npm version](https://img.shields.io/npm/v/@mcserversoft/mcss-api)](https://www.npmjs.com/package/@mcserversoft/mcss-api)
[![Downloads](https://img.shields.io/npm/dt/@mcserversoft/mcss-api.svg)](https://www.npmjs.com/package/@mcserversoft/mcss-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Documentation](https://img.shields.io/badge/docs-typedoc-blue.svg)](https://mcserversoft-community.github.io/mcss-api-js/)

</div>

A JavaScript/TypeScript package to interact with the [MCSS (MC Server Soft) API](https://docs.mcserversoft.com/apis/v2). It manages Minecraft servers, users, backups, scheduled tasks, API keys, and webhooks. It targets API v2 of MCSS 13.7.0 and higher.

## Useful Links

- **Website**: [https://mcserversoft.com](https://mcserversoft.com)
- **MCSS Documentation**: [MCSS Documentation](https://docs.mcserversoft.com/)
- **MCSS API Documentation**: [API Documentation](https://docs.mcserversoft.com/apis/v2)
- **Documentation**: [https://mcserversoft-community.github.io/mcss-api-js/](https://mcserversoft-community.github.io/mcss-api-js/)
- **GitHub**: [https://github.com/mcserversoft-community/mcss-api-js](https://github.com/mcserversoft-community/mcss-api-js)

## Installation

```bash
# Using bun
bun add @mcserversoft/mcss-api
# Using npm
npm install @mcserversoft/mcss-api
# Using pnpm
pnpm add @mcserversoft/mcss-api
```

## Quick Start

```javascript
import { Client } from '@mcserversoft/mcss-api';

const client = new Client("127.0.0.1", 25560, "YOUR_API_KEY", true);
```

The API must be enabled in MCSS, and every request is authenticated with your API key.

The `client` object is the main entry point:

- **Modules**:
    - `client.servers`: Manage servers.
    - `client.users`: Manage users.
    - `client.webhooks`: Manage webhooks.
    - `client.apikeys`: Manage API keys.
- **Direct Methods**:
    - `client.getStats()`: Get the MCSS and API version.
    - `client.getServers()`: Get all servers.
    - `client.getServerCount()`: Get the server count.
    - `client.getSettings()`: Get MCSS settings.
    - `client.updateSettings()`: Update MCSS settings.

## Responses

Methods resolve to an `AppResponse`:

```typescript
{
    status: number,
    data?: any,
    error?: { message: string }
}
```

`status` is the HTTP status code. Successful create requests return `201`, and a mass server action that partly fails returns `207`.

`client.servers.get()` and `client.getServers()` resolve to `ServerObject` instances on success and to an `AppResponse` on failure.

## Server Management

### The `ServerObject`

- **Properties**: `serverId`, `status`, `name`, `description`, `pathToFolder`, `folderName`, `type`, `creationDate`, `isSetToAutoStart`, `forceSaveOnStop`, `keepOnline`, `javaAllocatedMemory`, `javaStartupLine`. The HTTP status code of the request is in `statusCode`.
- **Modules**:
    - `server.backups`: Manage backups for this server.
    - `server.scheduler`: Manage scheduled tasks for this server.
- **Methods**:
    - `server.getStats()`: Get server stats.
    - `server.getIcon()`: Get the server icon as binary data.
    - `server.execute()`: Run an action or commands.
    - `server.edit()`: Edit the server.
    - `server.getConsole()`: Get console lines.
    - `server.isConsoleOutdated()`: Check whether your console lines are outdated.

### Get a server

```javascript
import { ServerObject } from '@mcserversoft/mcss-api';

const server = await client.servers.get("YOUR_SERVER_ID");
if (server instanceof ServerObject) {
    console.log(server.name, server.status);

    const backups = await server.backups.get();
    console.log(backups.data);
}
```

### Control servers

```javascript
import { ServerAction } from '@mcserversoft/mcss-api';

await server.execute(ServerAction.Start);
await server.execute("say Hello from the API!");
await server.execute("say First", "say Second");

await client.servers.execute(["SERVER_ID_1", "SERVER_ID_2"], ServerAction.Stop);
```

### Edit a server

```javascript
import { KeepOnline } from '@mcserversoft/mcss-api';

await server.edit({ description: "Survival", keepOnline: KeepOnline.Elevated });
```

## User Management

```javascript
import { User, ServerPermissions } from '@mcserversoft/mcss-api';

const users = await client.users.get();

const newUser = new User("new-user", "securePassword123", true, false, false)
    .addCustomServerPermission("YOUR_SERVER_ID", ServerPermissions.VIEW_STATS, true);

const createdUser = await client.users.createUser(newUser);
if (createdUser.status === 201) console.log(createdUser.data);
```

## Backup Management

```javascript
import { Backup, Compression } from '@mcserversoft/mcss-api';

const newBackup = new Backup("My New Backup", "D:\\backups")
    .setCompression(Compression.HIGH)
    .setSuspend(true);

const createdBackup = await server.backups.create(newBackup);
if (createdBackup.status === 201) console.log(createdBackup.data);

const history = await server.backups.getHistory();
```

## Scheduled Tasks

```javascript
import { Task, TaskAction, PlayerRequirement } from '@mcserversoft/mcss-api';

const tasks = await server.scheduler.getTasks();

const newTask = new Task("Daily Restart", true, PlayerRequirement.None)
    .setInterval(true, 86400)
    .addJob(TaskAction.Restart);

const createdTask = await server.scheduler.create(newTask);
if (createdTask.status === 201) console.log(createdTask.data);
```

A task has one timing (`setFixedTime`, `setInterval`, or `setTimeless`) and one job (`addJob` or `addBackupJob`).

## API Key Management

```javascript
import { Key, ServerPermissions } from '@mcserversoft/mcss-api';

const keys = await client.apikeys.get();

const newKey = new Key("My Test Key")
    .setIsAdmin(false)
    .setHasAccessToAllServers(false)
    .addCustomServerPermission("YOUR_SERVER_ID", {
        [ServerPermissions.VIEW_STATS]: true,
        [ServerPermissions.USE_CONSOLE]: true,
    });

const createdKey = await client.apikeys.create(newKey);
if (createdKey.status === 201) console.log(createdKey.data);

await client.apikeys.rotate("API_KEY_ID");
await client.apikeys.delete("API_KEY_ID");
```

## Webhook Management

```javascript
import { Webhook, WebhookTrigger, WebhookMessageFormat } from '@mcserversoft/mcss-api';

const webhooks = await client.webhooks.get();

const newWebhook = new Webhook("My Webhook", "https://example.com/webhook")
    .setMessageFormat(WebhookMessageFormat.GENERAL)
    .setWebhookTriggers([WebhookTrigger.SERVERSTATUSCHANGED])
    .addOptionalHeader("X-Custom-Header", "SomeValue");

const createdWebhook = await client.webhooks.create(newWebhook);
if (createdWebhook.status === 201) console.log(createdWebhook.data);
```

## Enums

- `GB`: Memory allocation presets.
- `KeepOnline`: Server keep online strategies.
- `ServerAction`: Actions for servers.
- `ServerFilter`: Filters for listing servers.
- `ServerCountFilter`: Filters for counting servers.
- `ServerType`: Server type IDs.
- `TaskFilter`: Filters for scheduled tasks.
- `TaskAction`: Actions for scheduled tasks.
- `PlayerRequirement`: Player requirement for scheduled tasks.
- `Compression`: Backup compression levels.
- `BackupStatus`: Last status of a backup.
- `WebhookTrigger`: Events that trigger webhooks.
- `WebhookMessageFormat`: Webhook message formats.
- `ServerPermissions`: Permissions for users and API keys.

## API Documentation

See the [TypeDoc documentation](https://mcserversoft-community.github.io/mcss-api-js/) for type definitions and method signatures.

To generate it locally:

```bash
bun run docs
```

## Development Setup

```bash
git clone https://github.com/mcserversoft-community/mcss-api-js.git
bun install
bun run build
```

## Requirements

- Bun, or Node.js 22 or higher
- MCSS 13.7.0 or higher with the API enabled
- An API key with the appropriate permissions

## Support

- **Documentation**: [TypeDoc Documentation](https://mcserversoft-community.github.io/mcss-api-js/)
- **Bug Reports**: [GitHub Issues](https://github.com/mcserversoft-community/mcss-api-js/issues)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Made with ❤️ by the MCSS Community**

[Website](https://mcserversoft.com) - [GitHub](https://github.com/mcserversoft-community) - [Documentation](https://mcserversoft-community.github.io/mcss-api-js/)

</div>
