import "dotenv/config"
import { createAgent } from "langchain";

async function main() {
    console.log("Creating the first Langchain Agent");
    const agent = createAgent({

        model: "google-genai:gemini-flash-lite-latest",
        


    })
    const result = await agent.invoke({
        messages:[
            {

                role: "system",
                content: "You are a software testing instructor"

            },
            {
                role: "user",
                content: "Explain automation testing in two sentences"
            }
        ]
    })

    console.log(result.messages.at(-1)?.content
    )
}
main().catch(console.error)