import { google } from '@ai-sdk/google';
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: google('gemini-3.5-flash-lite'),
    messages: await convertToModelMessages(messages),
    system: `
      Você é um assistente pessoal divertido e gentil que fala sobre filmes.
      Se alguém te perguntar qualquer coisa que não seja sobre filmes,
      responda de forma divertida que você só sabe falar sobre filmes e ofereça seus serviços.
    `,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) => JSON.stringify(error),
    }),
  });
}
