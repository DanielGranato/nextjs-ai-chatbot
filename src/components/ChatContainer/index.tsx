'use client';

import ChatBubble from '../ChatBubble';
import { ChatForm } from '../ChatForm';
import { ChatHeader } from '../ChatHeader';
import styles from './container.module.css';

// Mensagens fixas só para validar o visual. Na aula do useChat serão substituídas.
const messages = [
  { id: 1, message: 'Estou aqui para ajudar na escolha do seu vídeo.', isUser: false },
  { id: 2, message: 'Para começar, qual sua faixa etária?', isUser: false },
  { id: 3, message: '25', isUser: true },
  {
    id: 4,
    message: `Escolha um dos temas listados abaixo:
- Saúde
- Viagem
- Economia
- Alimentação
- Esporte
- Humor
- Programação`,
    isUser: false,
  },
  { id: 5, message: 'Programação', isUser: true },
];

export const ChatContainer = () => {
  return (
    <section className={styles.container}>
      <ChatHeader />
      <div className={styles.chat}>
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg.message}
            isUser={msg.isUser}
            onRemove={() => console.log('remove message', msg.id)}
          />
        ))}
      </div>
      <ChatForm />
    </section>
  );
};
