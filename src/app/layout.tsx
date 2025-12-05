import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GlowScore - Análise Facial com IA',
  description: 'Descubra seu índice de beleza com análise facial avançada por inteligência artificial',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
