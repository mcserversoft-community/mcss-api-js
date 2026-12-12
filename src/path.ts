export function toPathId(id: string): string {
    if(!id || id === "." || id === "..") throw new Error("Invalid ID");
    return encodeURIComponent(id);
}
