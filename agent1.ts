import { createAgent } from "langchain";
import "dotenv/config"

const agent = createAgent(
    {
        //model: "claude-sonnet-4-5-20250929",
        model: "google-genai:gemini-2.5-flash-lite",
    }
);

const response = await agent.invoke({
    messages: [
        {
            role: "user", content: "What is the capital of France?"
        }]
});
console.log(response);