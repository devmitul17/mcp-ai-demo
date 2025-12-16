import { ChatOllama } from "@langchain/ollama";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { ToolMessage } from "@langchain/core/messages";
import { HumanMessage } from "@langchain/core/messages";
import llmModel from "../model";

const getDateTimeTool = tool(
  ({ timeZone }) => {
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
  },
  {
    name: "get_date_time",
    description: "Get the system's current date and time.",
    schema: z.object({
      timeZone: z.string().describe("The time zone for location, e.g. time zone America/Los_Angeles for San Francisco").default("Asia/Kolkata"),
    }),
  }
);

// Define a simple weather tool
const weatherTool = tool((_) => "Da weather is weatherin", {
  name: "get_current_weather",
  description: "Get the current weather in a given location",
  schema: z.object({
    location: z.string().describe("The city and state, e.g. San Francisco, CA"),
  }),
});

const llm = llmModel

const llmwithtool = llm.bindTools([getDateTimeTool, weatherTool])

const messages = [
  new HumanMessage({
    content: "What is date and time in Georgia, Europe now?",
  }),
];
console.time()
console.timeLog()
console.timeStamp()
console.log('Start')

const aiMsg = await llmwithtool.invoke(messages);

console.log("\n\n")
console.log('content', aiMsg.content)

const toolMessages = [];
for (const toolCall of aiMsg.tool_calls) {
  const toolOutput = await getDateTimeTool.invoke(toolCall.args);
  const toolMessage = new ToolMessage({
    content: toolOutput,
    tool_call_id: toolCall.id,
    name: toolCall.name,
  });
  toolMessages.push(toolMessage);
}

const finalMessages = [...messages, aiMsg, ...toolMessages];
const finalResponse = await llmwithtool.invoke(finalMessages);
console.log(finalResponse.content);

console.timeLog()
console.timeStamp()
console.timeEnd()
console.log('END')