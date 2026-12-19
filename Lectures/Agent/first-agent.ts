import "dotenv/config"
import { createAgent } from "langchain";

async function main() {
    console.log("Creating the first Langchain Agent");
    const agent = createAgent({

        model: "google-genai:gemini-flash-lite-latest",



    })
    const result = await agent.invoke({
        messages: [
            {

                role: "user",
                content: "What is the capital of India?"

            }
        ]
    })

    console.log(result.messages.at(-1)?.content
    )
}
main().catch(console.error)