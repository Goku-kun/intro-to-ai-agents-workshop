# Build Your First AI Agent

A 60-minute hands-on workshop where you build a CLI agent that reads files, browses the web, and writes reports, all on its own.

**Built with:** [AI SDK](https://ai-sdk.dev) + OpenAI + TypeScript

## What You'll Build

You start with an empty file. By the end, you'll have an AI agent that can:

- **Chat** — hold a conversation with memory
- **Read files** — inspect your own source code
- **Fetch web pages** — pull content from any URL
- **Write files** — generate reports and documents

## Prerequisites

- **Node.js** v18+
- **npm** v9+
- An **OpenAI API key** ([get one here](https://platform.openai.com/api-keys))
- Basic JavaScript or TypeScript familiarity

## Quick Start

```bash
# Clone the repo
git clone https://github.com/Goku-kun/build-your-first-ai-agent-workshop.git
cd build-your-first-ai-agent-workshop/starter

# Install dependencies
npm install

# Edit .env and paste your OpenAI key

# Run the starter

npm run dev
```

You should see: `Ready to build an AI agent!`

## Workshop Structure

| Block               | Time   | What You Build             | Key Concept                                 |
| ------------------- | ------ | -------------------------- | ------------------------------------------- |
| **0 — Setup**       | 5 min  | Environment check          | Clone, install, verify                      |
| **1 — Hello AI**    | 10 min | Interactive chatbot        | Messages, system prompts, conversation loop |
| **2 — File Reader** | 15 min | Agent reads local files    | Tool definition, Zod schemas, agent loop    |
| **3 — Web Fetcher** | 15 min | Agent browses the internet | Multi-tool routing, tool chaining           |
| **4 — File Writer** | 10 min | Agent creates documents    | Read → think → create pipeline              |
| **Wrap-up**         | 5 min  | Review and next steps      | Extensions, resources                       |

## Repository Layout

```
ai-agent-workshop/

├── starter/            # This file
├── starter/            # Your starting point — build here
│   ├── index.ts        # Empty scaffold
│   ├── packge-lock.json
│   └── package.json
└── completed/          # Reference solution
    ├── index.ts        # Fully working agent
    ├── packge-lock.json
    └── package.json
```

## Tech Stack

| Package                                                    | Purpose                               |
| ---------------------------------------------------------- | ------------------------------------- |
| [`ai`](https://ai-sdk.dev)                                 | Vercel AI SDK — unified LLM interface |
| [`@ai-sdk/openai`](https://ai-sdk.dev/providers/openai)    | OpenAI provider (GPT-4o)              |
| [`@clack/prompts`](https://github.com/bombshell-dev/clack) | Beautiful terminal UI                 |
| [`zod`](https://zod.dev)                                   | Schema validation for tool inputs     |

## Going Further

After the workshop, try these extensions:

- **Swap models** — use `anthropic("claude-sonnet-4-20250514")` or any AI SDK provider
- **Stream responses** — replace `generateText` with `streamText` for real-time output
- **Add guardrails** — set `needsApproval: true` on dangerous tools
- **Build a web UI** — use Next.js with the `useChat` hook from AI SDK
- **Add more tools** — follow the same pattern: description, schema, execute

## License

MIT
