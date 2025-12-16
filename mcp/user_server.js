import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getPersonDetails } from "./fun.js"

// Initialize the MCP server
const server = new McpServer({
    name: "Person",
    version: "1.0.0",
});


server.tool(
    "get_person_details",
    {
        name: z.string().describe("The person name, e.g. Millie or Bartel"),
    },
    async ({ name }) => {
        const details = await getPersonDetails(name);
        return ({ content: [{ type: "text", text: details + '' }] })
    }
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
