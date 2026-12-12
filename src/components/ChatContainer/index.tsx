'use client';

import { useChat } from '@ai-sdk/react';
import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import ChatBubble from '../ChatBubble';
import { ChatForm } from '../ChatForm';
import { ChatHeader } from '../ChatHeader';
import styles from './container.module.css';
import { Loader } from '../Loader';
import { RetryButton } from '../RetryButton';
import { IconStop } from '../Icons';
import Button from '../Button';

export const ChatContainer = () => {
  const { messages, sendMessage, status, stop, setMessages, regenerate, error } = useChat();
  const [input, setInput] = useState('');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage({ text: input });
    setInput('');
  };

  const isLoading = status === 'submitted' || status === 'streaming';

  return (
    <section className={styles.container}>
      <ChatHeader />
      <div className={styles.chat}>
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg.parts.map((part) => (part.type === 'text' ? part.text : '')).join('')}
            isUser={msg.role === 'user'}
            onRemove={() => setMessages((prev) => prev.filter((m) => m.id !== msg.id))}
          />
        ))}
      </div>
      {isLoading && <div>
          <Loader />
          <Button variant='danger' onClick={stop} >
                <IconStop /> parar
          </Button>
      </div>}
      {error && <p>Ops! Alguma coisa deu errado!</p>}
      {(!isLoading && messages.length > 0) && <RetryButton onClick={() => regenerate()} />}
      <ChatForm
                input={input}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
            />
    </section>
  );
};
