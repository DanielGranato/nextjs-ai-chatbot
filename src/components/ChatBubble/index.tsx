'use client';

import ReactMarkdown from 'react-markdown';
import Button from '../Button';
import { IconClose } from '../Icons';
import styles from './chatBubble.module.css';

type ChatBubbleProps = {
  message: string;
  onRemove?: () => void;
  isUser?: boolean;
};

export default function ChatBubble({ message, onRemove, isUser = false }: ChatBubbleProps) {
  return (
    <div className={`${styles.bubbleWrapper} ${isUser ? styles.user : styles.bot}`}>
      <div className={styles.bubble}>
        <ReactMarkdown>{message}</ReactMarkdown>
        <div>
          <Button variant={isUser ? 'secondary' : 'primary'} onClick={onRemove}>
            Remover <IconClose fill={isUser ? '#C5C5C5' : '#222222'} />
          </Button>
        </div>
      </div>
    </div>
  );
}
