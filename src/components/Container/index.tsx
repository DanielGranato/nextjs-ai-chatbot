import type { ReactNode } from 'react';
import styles from './container.module.css';

export const Container = ({ children }: { children: ReactNode }) => {
  return <main className={styles.container}>{children}</main>;
};
