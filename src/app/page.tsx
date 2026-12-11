'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function Chat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage } = useChat();

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {messages.map(message => (
        <div key={message.id} className="whitespace-pre-wrap mb-4">
          <strong>{message.role === 'user' ? 'Você: ' : 'IA: '}</strong>
          {message.parts.map((part, i) =>
            part.type === 'text' ? (
              <span key={`${message.id}-${i}`}>{part.text}</span>
            ) : null,
          )}
        </div>
      ))}

      <form
        onSubmit={e => {
          e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput('');
        }}
      >
        <input
          className="fixed bottom-0 w-full max-w-md p-2 mb-8 border border-zinc-300 dark:bg-zinc-900 dark:border-zinc-800 rounded shadow-xl"
          value={input}
          placeholder="Digite sua mensagem..."
          onChange={e => setInput(e.currentTarget.value)}
        />
      </form>
    </div>
  );
}
