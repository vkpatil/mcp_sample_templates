import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "demo-tools-ts",
  version: "1.0.0"
});

server.tool(
  "add_numbers",
  {
    a: z.number(),
    b: z.number()
  },
  async ({ a, b }) => {
    const result = a + b;
    return {
      content: [{ type: "text", text: String(result) }],
      structuredContent: { result }
    };
  }
);

server.tool(
  "get_status",
  {
    service: z.string()
  },
  async ({ service }) => {
    return {
      content: [{ type: "text", text: `Service '${service}' is healthy` }]
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
