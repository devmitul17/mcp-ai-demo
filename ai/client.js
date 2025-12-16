import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { loadMcpTools } from "@langchain/mcp-adapters";
import llmModel from "./model.js";
import { CallbackHandler } from "langfuse-langchain";

// Initialize Langfuse callback handler
const langfuseHandler = new CallbackHandler({
    publicKey: "pk-lf-14b9c70c-5d6a-4383-bbe1-6b159d32d713",
    secretKey: "sk-lf-99f0df8c-83f7-4d87-8a25-3a2180dcedf1",
    baseUrl: "https://langfuse.natrixsoftware.in"
});


// Initialize the ChatOpenAI model
const model = llmModel;

// Create transport for stdio connection
const transport = new StdioClientTransport({
    command: "node",
    args: ["mcp/user_server.js"],
});

// Initialize the client
const client = new Client({
    name: "client",
    version: "1.0.0",
});

async function connectWithRetry() {
    let attempts = 0;
    while (attempts < 5) {
        try {
            await client.connect(transport);
            if (client.isConnected()) {
                return;
            }
        } catch (error) {
            console.error("Connection attempt failed:", error);
        }
        attempts++;
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempts) * 1000));
    }
    throw new Error("Failed to connect after multiple attempts");
}


async function clientcb(content) {
    try {

        try {
            await client.connect(transport);
        } catch (e) {
           
        }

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
            messages: [
                {
                    role: "user",
                    content,
                },
            ],
        }
            , { callbacks: [langfuseHandler] }
        );
        return agentResponse;
    } catch (e) {
        console.error(e);
    } finally {
        // Clean up connection
        await client.close();
    }
}

export default clientcb;
