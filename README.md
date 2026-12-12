# Next.js AI Chatbot

An AI chatbot built with Next.js, TypeScript and the Vercel AI SDK, with streaming responses from Google Gemini.

> **Status:** the course lessons are implemented. The Vercel deploy is postponed. See the [roadmap](#roadmap) for details.

## About

This project started as a study project following the Alura course *Vercel AI SDK: building a chatbot with Next.js*. The course project is the base, but this is **my own version** of it: it uses newer versions of the stack, TypeScript instead of JavaScript, a different LLM provider, and a redesigned interface. The course is used as a guide, not as a copy.

## How this version differs from the course

| | Course project | This project |
| --- | --- | --- |
| Next.js / React | Next.js 14 / React 18 | Next.js 16 / React 19 |
| Language | JavaScript | TypeScript |
| Styling | CSS Modules | CSS Modules (Tailwind is installed, but only its reset is used) |
| LLM provider | OpenAI or Ollama (Llama 3) | Google Gemini (`@ai-sdk/google`) |
| AI SDK API | Older API (`input`, `handleSubmit`, `reload`, `toDataStreamResponse`) | Current API (`sendMessage`, `status`, `regenerate`, `toUIMessageStream`) |
| Rate limiting | `@vercel/kv` + Upstash | `@upstash/redis` + Upstash (`@vercel/kv` is deprecated) |
| Home page | Course design | Course design with small layout adjustments (full redesign planned) |

Because the AI SDK changes between versions, some course code had to be adapted to the current API. For example, `useChat` no longer manages the input state, so it is handled with `useState` in `ChatContainer`.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vercel AI SDK](https://ai-sdk.dev/)
- [Google Gemini API](https://ai.google.dev/) via Google AI Studio
- [Upstash](https://upstash.com/) Redis and `@upstash/ratelimit` for rate limiting
- CSS Modules
- ESLint

## Roadmap

Following the structure of the course, plus my own additions:

- [x] Project setup (Next.js, TypeScript, Tailwind)
- [ ] Home page redesign (only small layout adjustments so far)
- [x] Lesson 1: building the chatbot (streaming responses, `useChat`, assistant scope)
- [x] Lesson 2: loading state (loader and stop button)
- [x] Lesson 3: more chat interaction (delete messages, regenerate response)
- [x] Lesson 4: error recovery (error message in the chat)
- [ ] Lesson 5: rate limiting and deploy
  - [x] Rate limiting with Upstash
  - [ ] Deploy to Vercel (postponed to a second phase)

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

# Optional: enables rate limiting (5 messages per minute per IP)
UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Yes | Authenticates requests to the Gemini API |
| `UPSTASH_REDIS_REST_URL` | No | Upstash Redis endpoint used by the rate limiter |
| `UPSTASH_REDIS_REST_TOKEN` | No | Upstash Redis token used by the rate limiter |

The keys are only read on the server. Never commit this file and never prefix these variables with `NEXT_PUBLIC_`.

Rate limiting is only enabled when **both** Upstash variables are set. Without them the chat works normally, with no request limit. You can create a free Redis database at [Upstash](https://upstash.com/).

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

The deploy to [Vercel](https://vercel.com/), covered in the last video of the course, is **intentionally postponed** and will be done in a second phase. For now the project only lives in this repository and runs locally.

When it is done, the environment variables listed above will need to be set in the Vercel project's Environment Variables.

## Acknowledgments

Based on the Alura course *Vercel AI SDK: building a chatbot with Next.js*.
