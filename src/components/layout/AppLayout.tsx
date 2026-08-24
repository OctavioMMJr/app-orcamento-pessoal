'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Tags, 
  Target, 
  BarChart3 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppLayoutProps {
  children: React.ReactNode;
  onNewTransaction?: () => void;
  totalBalance?: number;
}

const mobileNavItems = [
  { href: '/dashboard', label: 'Início', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transações', icon: ArrowLeftRight },
  { href: '/goals', label: 'Metas', icon: Target },
  { href: '/categories', label: 'Categorias', icon: Tags },
  { href: '/reports', label: 'Relatórios', icon: BarChart3 },
];

export function AppLayout({ children, onNewTransaction, totalBalance }: AppLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Sidebar />

      <div className="flex-1 md:pl-64 flex flex-col pb-20 md:pb-6">
        <Navbar onNewTransaction={onNewTransaction} totalBalance={totalBalance} />
        
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-card/85 backdrop-blur-xl border-t border-border/40 px-2 py-2 flex items-center justify-around">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-[11px] font-medium transition-colors',
                isActive ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className={cn('h-5 w-5', isActive && 'text-primary')} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
