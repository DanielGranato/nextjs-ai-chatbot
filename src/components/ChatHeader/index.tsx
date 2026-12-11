import Image from 'next/image';
import vidy from './vidy.svg';
import styles from './header.module.css';

export const ChatHeader = () => {
  return (
    <div>
      <header className={styles.header}>
        <Image alt="" src={vidy} className={styles.image} />
        <h1 className={styles.heading}>
          Boas-vindas! Eu sou o Vidy, seu assistente virtual!
        </h1>
      </header>
    </div>
  );
};
