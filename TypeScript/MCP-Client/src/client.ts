import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const transport = new StdioClientTransport({
  command: "node",
  args: ["../MCP-Server/dist/server.js"]
});

const client = new Client({
  name: "demo-client-ts",
  version: "1.0.0"
});

await client.connect(transport);

const tools = await client.listTools();
console.log("Tools:", tools.tools.map((tool) => tool.name));

const result = await client.callTool({
  name: "add_numbers",
  arguments: { a: 10, b: 32 }
});
console.log("add_numbers result:", result);

await client.close();
