import "dotenv/config"
import { createAgent } from "langchain";

async function main() {
    console.log("Creating the agent with promts");
    const agent = createAgent({

        model: "google-genai:gemini-flash-lite-latest",
        systemPrompt: "you are ahelpful AI assitant specialized in Automation testing and software development.Be concise and always think step by step",

    })
    const result = await agent.invoke({
        messages: [
            {
                role: "user",
                content: "Who are you?"
            }]
    })
    console.log("Agent result:");
    console.log(result.messages.at(-1)?.content);
}
main().catch(console.error)