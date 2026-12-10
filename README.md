# Elarumi MCP Template

A reusable TypeScript starter for building Model Context Protocol (MCP) servers.

## Features

- Local stdio transport for desktop MCP clients.
- Streamable HTTP transport for remote MCP clients.
- A validated example `hello` tool using Zod.
- Strict TypeScript configuration.
- Node.js built-in test runner.
- GitHub Actions CI.

## Requirements

- Node.js 22+
- npm 10+

## Install and verify

```bash
npm install
npm run check
npm test
npm run build
```

## Run locally

For Claude Desktop or another client that launches a local process:

```bash
npm run start:stdio
```

For local Streamable HTTP development:

```bash
npm run start:http
```

The HTTP server binds to `127.0.0.1:3000` by default. MCP endpoint: `http://127.0.0.1:3000/mcp`; health endpoint: `http://127.0.0.1:3000/health`.

## Claude Desktop configuration

Build the project, then add an entry to Claude Desktop's MCP configuration. Replace the path with the absolute path to this project:

```json
{
  "mcpServers": {
    "elarumi-template": {
      "command": "node",
      "args": ["/absolute/path/to/elarumi-mcp-template/dist/stdio.js"]
    }
  }
}
```

Restart Claude Desktop after editing its configuration.

## Add a tool

Register tools in `src/server.ts` using `server.registerTool`. Define an input schema, validate all untrusted input, and return MCP content blocks. Keep business logic in `src/core.ts` so it can be tested independently.

## Remote deployment and security

This is a starter project, not a production-ready public service. The HTTP server binds to loopback by default. Public deployment requires HTTPS, authentication, host/origin restrictions, rate limiting, request-size limits, and secret management. Do not expose an unauthenticated instance to the public internet.

To bind to a non-loopback interface, set `HOST=0.0.0.0` and `ALLOWED_HOSTS` to a comma-separated list of hostnames you control. This configures host validation only; it does not provide authentication or TLS. Put the service behind a trusted authentication and HTTPS layer.

## License

MIT. See [LICENSE](LICENSE).
