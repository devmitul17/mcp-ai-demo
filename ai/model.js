import { ChatOllama } from "@langchain/ollama";
import { CallbackHandler } from "langfuse-langchain";

// Initialize Langfuse callback handler
const langfuseHandler = new CallbackHandler({
    publicKey: "pk-lf-14b9c70c-5d6a-4383-bbe1-6b159d32d713",
    secretKey: "sk-lf-99f0df8c-83f7-4d87-8a25-3a2180dcedf1",
    baseUrl: "https://langfuse.natrixsoftware.in"
});

const llmModel = new ChatOllama({
    model: "qwen3:0.6b",
    temperature: 0,
    maxRetries: 2,
    baseUrl: "http://10.0.0.218:11434/",
    callbacks: [langfuseHandler]
});

export default llmModel