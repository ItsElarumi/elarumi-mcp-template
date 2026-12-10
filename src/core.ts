export function makeGreeting(name: string): string {
  const normalized = name.trim();

  if (normalized.length === 0) {
    throw new Error("Name must not be empty.");
  }

  if (normalized.length > 80) {
    throw new Error("Name must be 80 characters or fewer.");
  }

  return `Hello, ${normalized}! Welcome to Elarumi MCP.`;
}
