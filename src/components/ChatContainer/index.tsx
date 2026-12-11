'use client';

import { useChat } from '@ai-sdk/react';
import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import ChatBubble from '../ChatBubble';
import { ChatForm } from '../ChatForm';
import { ChatHeader } from '../ChatHeader';
import styles from './container.module.css';

export const ChatContainer = () => {
  const { messages, sendMessage } = useChat();
  const [input, setInput] = useState('');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <section className={styles.container}>
      <ChatHeader />
      <div className={styles.chat}>
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg.parts.map((part) => (part.type === 'text' ? part.text : '')).join('')}
            isUser={msg.role === 'user'}
            onRemove={() => console.log('remove message', msg.id)}
          />
        ))}
      </div>
      <ChatForm
                input={input}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
            />
    </section>
  );
};
