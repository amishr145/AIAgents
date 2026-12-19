import "dotenv/config"
import { createAgent } from "langchain";

async function main() {
    console.log("Creating the first Langchain Agent");
    const agent = createAgent({

        model: "google-genai:gemini-flash-lite-latest",
        


    })
    const input = ({
        messages:[
            {

                role: "system",
                content: "You are a software testing instructor"

            },
            {
                role: "user",
                content: "Explain functional testing and non functional testing with examples"
            }
        ]
    })

    console.log("Agent Respnse:\n")
    //Invoke the agent with the input, create the event stream
    const stream = await agent.streamEvents(input, {
        version: "v3",
    })
    for await (const messages of stream.messages) {
        for await(const token of messages.text) {
            console.log(token)
        }
    }
    const finalResult = await stream.output;
    console.log("\nStream Completed:\n");
    const finalMessage = finalResult.messages.at(-1);
    console.log(finalMessage?.content)
}
main().catch(console.error)