# Next.js AI Chatbot

An AI chatbot built with Next.js, TypeScript and the Vercel AI SDK, with streaming responses from Google Gemini.

> **Status:** work in progress. See the [roadmap](#roadmap) for what is done and what is planned.

## About

This project started as a study project following the Alura course *Vercel AI SDK: building a chatbot with Next.js*. The course project is the base, but this is **my own version** of it: it uses newer versions of the stack, TypeScript instead of JavaScript, a different LLM provider, and a redesigned interface. The course is used as a guide, not as a copy.

## How this version differs from the course

| | Course project | This project |
| --- | --- | --- |
| Next.js / React | Next.js 14 | Current stable versions |
| Language | JavaScript | TypeScript |
| Styling | Plain CSS | Tailwind CSS |
| LLM provider | OpenAI or Ollama (Llama 3) | Google Gemini (`@ai-sdk/google`) |
| Home page | Course design | Custom redesign (planned) |

Because the AI SDK changes between versions, some course code had to be adapted to the current API.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vercel AI SDK](https://ai-sdk.dev/)
- [Google Gemini API](https://ai.google.dev/) via Google AI Studio
- ESLint

## Roadmap

Following the structure of the course, plus my own additions:

- [x] Project setup (Next.js, TypeScript, Tailwind)
- [ ] Home page redesign
- [ ] Lesson 1: building the chatbot (streaming responses)
- [ ] Lesson 2: loading state
- [ ] Lesson 3: more chat interaction
- [ ] Lesson 4: error recovery
- [ ] Lesson 5: rate limiting and deploy

## Getting started

### Prerequisites

- A current LTS version of [Node.js](https://nodejs.org/)
- A Gemini API key (free tier available) from [Google AI Studio](https://aistudio.google.com/)

### Installation

```bash
git clone https://github.com/DanielGranato/nextjs-ai-chatbot.git
cd nextjs-ai-chatbot
npm install
```

### Environment variables

Create a `.env.local` file in the project root:

```bash
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

The key is only read on the server. Never commit this file and never prefix the variable with `NEXT_PUBLIC_`.

### Running locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs ESLint |

## Deploy

Deploying to [Vercel](https://vercel.com/) is planned for the last lesson. The `GOOGLE_GENERATIVE_AI_API_KEY` variable will need to be set in the project's Environment Variables.

## Acknowledgments

Based on the Alura course *Vercel AI SDK: building a chatbot with Next.js*.
