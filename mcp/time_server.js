import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Initialize the MCP server
const server = new McpServer({
    name: "Time",
    version: "1.0.0",
});

// Define the 'add' tool
// server.tool(
//     "get_time_zone",
//     {
//         location: z.string().describe("The location, e.g. Georgia, Europe.")
//     },
//     async ({ location }) => ({
//         content: [{ type: "text", text: String("America/Los_Angeles") }],
//     })
// );

function getDateTimeTool(timeZone) {
    //  new Date().toLocaleString()
    try {
        const date = new Date();
        const tz = timeZone || "Asia/Kolkata"

        console.log('timeZone', tz);

        const formattedDate = date.toLocaleString('en-US', {
            timeZone: tz
        });
        return formattedDate;
    } catch (error) {
        return JSON.stringify(error);
    }
}

server.tool(
    "get_current_time",
    {
        timeZone: z.string().describe("The time zone for location, e.g. time zone America/Los_Angeles for San Francisco").default("Asia/Kolkata"),
    },
    async ({ timeZone }) => ({
        content: [{ type: "text", text: getDateTimeTool(timeZone) }],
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
