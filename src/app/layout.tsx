import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import { Container } from '@/components/Container';
import { Header } from '@/components/Header';
import './globals.css';

const roboto = Roboto({
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Vidy',
  description: 'Assistente virtual para escolha de vídeos',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-br">
      <body className={roboto.className}>
        <Container>
          <Header />
          {children}
        </Container>
      </body>
    </html>
  );
}
