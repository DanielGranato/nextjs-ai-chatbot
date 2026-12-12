import { google } from '@ai-sdk/google';
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Só ativa o limite quando as chaves do Upstash estiverem configuradas.
const ratelimit =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(5, '60 s'),
        prefix: 'ratelimit:chat',
      })
    : null;

export async function POST(req: Request) {
  if (ratelimit) {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '127.0.0.1';
    const { success } = await ratelimit.limit(ip);

    if (!success) {
      return new Response('Muitas mensagens em pouco tempo. Aguarde um instante e tente de novo.', {
        status: 429,
      });
    }
  }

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
