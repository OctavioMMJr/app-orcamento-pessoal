import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FinanFlow - Gestão & Orçamento Pessoal',
  description: 'Controle de despesas, receitas, metas financeiras e inteligência orçamentária.',
  keywords: ['orçamento pessoal', 'finanças', 'dashboard financeiro', 'controle de gastos', 'investimentos'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
