# TypeScript Examples

This platform folder separates MCP server and MCP client examples.

## Structure

- `MCP-Server/`: TypeScript MCP server over stdio
- `MCP-Client/`: TypeScript MCP client over stdio

## Run

1. Build the server:

```bash
cd MCP-Server
npm install
npm run build
```

2. Run the client:

```bash
cd ../MCP-Client
npm install
npm run dev
```

The client starts the built server at `../MCP-Server/dist/server.js`.
