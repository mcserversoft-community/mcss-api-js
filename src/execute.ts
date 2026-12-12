export function buildExecuteRequest(command: (number | string)[]) {
    if(typeof command[0] === "number") return { type: "action", body: { action: command[0] } };
    if(command.length === 1) return { type: "command", body: { command: command[0] } };
    return { type: "commands", body: { commands: command } };
}
