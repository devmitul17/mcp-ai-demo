import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { loadMcpTools } from "@langchain/mcp-adapters";
import llmModel from "../model";

// Initialize the ChatOpenAI model
const model = llmModel

// Create transport for stdio connection
const transport = new StdioClientTransport({
  command: "node",
  args: ["server/time_server.js"]
});

// Initialize the client
const client = new Client(
  {
    name: "time-client",
    version: "1.0.0"
  }
);

try {
  // Connect to the transport
  await client.connect(transport);

  // Get tools with custom configuration
  const tools = await loadMcpTools("time", client, {
    // Whether to throw errors if a tool fails to load (optional, default: true)
    throwOnLoadError: true,
    // Whether to prefix tool names with the server name (optional, default: false)
    prefixToolNameWithServerName: false,
    // Optional additional prefix for tool names (optional, default: "mcp")
    additionalToolNamePrefix: "mcp",
    // Use standardized content block format in tool outputs
    useStandardContentBlocks: true,
  });

  // Create and run the agent
  const agent = createReactAgent({ llm: model, tools });

  const agentResponse = await agent.invoke({
    messages: [{ role: "user", content: "What is date and time in London, England now?" }]
  });
  console.log(agentResponse);

} catch (e) {
  console.error(e)
} finally {
  // Clean up connection
  await client.close();
}
