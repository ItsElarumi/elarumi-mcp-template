import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { makeGreeting } from "./core.js";

export function createMcpServer(): McpServer {
  const server = new McpServer({
    name: "elarumi-mcp-template",
    version: "0.1.0"
  });

  server.registerTool(
    "hello",
    {
      title: "Say hello",
      description: "Return a friendly greeting. This example tool does not access external services or modify data.",
      inputSchema: z.object({
        name: z.string().trim().min(1).max(80).describe("Name to greet")
      })
    },
    async ({ name }) => ({
      content: [{ type: "text", text: makeGreeting(name) }]
    })
  );

  return server;
}
