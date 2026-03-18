import { generateText, tool, stepCountIs } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";
import { readFile } from "fs/promises";
import { text, intro, outro, isCancel, spinner } from "@clack/prompts";

const messages: { role: "user" | "assistant"; content: string }[] = [];

async function main() {
  intro("🤖 Dev Assistant ready!");

  while (true) {
    const userInput = await text({ message: "You:" });
    if (isCancel(userInput) || userInput === "exit") {
      outro("Goodbye!");
      break;
    }

    messages.push({ role: "user", content: userInput });

    const s = spinner();
    s.start("Thinking...");

    const { text: response, steps } = await generateText({
      model: openai("gpt-4o"),
      system: "You are a helpful dev assistant. Keep responses concise.",
      messages,
      tools: {
        readFile: tool({
          description: "Read the contents of a file from disk",
          inputSchema: z.object({
            filePath: z.string().describe("The path to the file to read"),
          }),
          execute: async ({ filePath }) => {
            const content = await readFile(filePath, "utf-8");
            return content;
          },
        }),
        fetchWebPage: tool({
          description:
            "Fetch a web page and return its text content. Use this to read pages from the internet.",
          inputSchema: z.object({
            url: z.string().describe("The URL to fetch"),
          }),
          execute: async ({ url }) => {
            const response = await fetch(url);
            const html = await response.text();
            const stripped = html.replace(/<[^>]*>/g, "");
            return stripped.slice(0, 5000);
          },
        }),
        writeFile: tool({
          description:
            "Write content to a file on disk. Use this to save results, create reports, or generate new files.",
          inputSchema: z.object({
            filePath: z.string().describe("The path to write the file to"),
            content: z.string().describe("The content to write"),
          }),
          execute: async ({ filePath, content }) => {
            const { writeFile } = await import("fs/promises");
            await writeFile(filePath, content, "utf-8");
            return `File written to ${filePath}`;
          },
        }),
      },
      stopWhen: stepCountIs(10),
    });

    s.stop(`Done (${steps.length} steps)`);

    messages.push({ role: "assistant", content: response });
    console.log(`\n${response}\n`);
  }
}

main();
