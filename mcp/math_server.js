import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Initialize the MCP server
const server = new McpServer({
    name: "Math",
    version: "1.0.0",
});

// Define the 'add' tool
server.tool(
    "add",
    { a: z.number(), b: z.number() },
    async ({ a, b }) => ({
        content: [{ type: "text", text: String(a + b) }],
    })
);

// Define the 'multiply' tool
server.tool(
    "multiply",
    { a: z.number(), b: z.number() },
    async ({ a, b }) => ({
        content: [{ type: "text", text: String(a * b) }],
    })
);

// Set up the transport and start the server
async function startServer() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("MCP Server running on stdio");
}

startServer().catch((error) => {
    console.error("Fatal error in startServer():", error);
    process.exit(1);
});
