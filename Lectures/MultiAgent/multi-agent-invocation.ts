//Parallel Agent Calls - Running multiple queries efficiently with promise.all()
import "dotenv/config"
import { createAgent } from "langchain";

interface AgentQuestion {
    id: number;
    topic: string;
    prompt: string;
}

async function main() {
    console.log("Creating a multi-agent Langchain Agent");
    const agent = createAgent({
        model: "anthropic:claude-haiku-4-5",
        systemPrompt: "You are an experienced software testing instructor. Explain each concept in exactly two sentences using simple language."
    })

    const questions: AgentQuestion[] = [{
        id: 1,
        topic: "Smoke Testing",
        prompt: "What is smoke testing"
    }, {
        id: 2,
        topic: "Regression Testing",
        prompt: "What is Regression testing"
    }, {
        id: 3,
        topic: "Performance Testing",
        prompt: "What is Performance testing"
    },
    {
        id: 4,
        topic: "Exploratory Testing",
        prompt: "What is Exploratory testing"
    }]
    const results = await Promise.all(questions.map(async (question) => {
        return agent.invoke({
            messages: [{
                role: "user",
                content: question.prompt
            }]
        });
    }));



    console.log("Results from all agents:");
    results.forEach((result, index) => {
        const question = questions[index];
        const finalMessage = result.messages.at(-1);
        if (!question) {
            return;
        }
        console.log(`\nQuestion ${question.id} - ${question.topic}:`);
        console.log("prompt: ", question.prompt);
        console.log("response: ", finalMessage?.content);
    });
}
main().catch(console.error);