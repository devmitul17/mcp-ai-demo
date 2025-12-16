import { PromptTemplate } from "@langchain/core/prompts";
import { LLMChain } from "langchain/chains";

import { CallbackHandler } from "langfuse-langchain";
import { ChatOllama } from "@langchain/ollama";

// Initialize Langfuse callback handler
const langfuseHandler = new CallbackHandler({
    publicKey: "pk-lf-14b9c70c-5d6a-4383-bbe1-6b159d32d713",
    secretKey: "sk-lf-99f0df8c-83f7-4d87-8a25-3a2180dcedf1",
    baseUrl: "https://langfuse.natrixsoftware.in"
});

// Initialize the LLM
const llm = new ChatOllama({
    model: "qwen3:0.6b",
    temperature: 0,
    maxRetries: 2,
    baseUrl: "http://10.0.0.218:11434/",
    callbacks: [langfuseHandler]
});

// Create a prompt template
const prompt = new PromptTemplate({
    template: "What is a good name for a company that makes {product}?",
    inputVariables: ["product"],
});

// Create the LLMChain
const chain = new LLMChain({ llm, prompt });


(async () => {
    console.log('start');

    const inputText = "Ollama is an AI company that ";

    const result = await llm.invoke(inputText, { callbacks: [langfuseHandler] });

    console.log(result);

    console.log('end');
})();