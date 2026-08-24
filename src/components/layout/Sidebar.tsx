'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Tags, 
  Target, 
  BarChart3, 
  Wallet,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transações', icon: ArrowLeftRight },
  { href: '/categories', label: 'Categorias', icon: Tags },
  { href: '/goals', label: 'Metas', icon: Target },
  { href: '/reports', label: 'Relatórios', icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border/40 bg-card/70 backdrop-blur-2xl flex flex-col justify-between hidden md:flex transition-all duration-300">
      <div>
        {/* Brand Logo */}
        <div className="flex h-16 items-center gap-3 px-6 border-b border-border/40">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 shadow-lg shadow-violet-600/30">
            <Wallet className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-foreground flex items-center gap-1.5">
              FinanFlow
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-primary/20 text-primary">Pro</span>
            </h1>
            <p className="text-[11px] text-muted-foreground">Orçamento Pessoal</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5 px-3 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 font-semibold'
                    : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                )}
              >
                <Icon className={cn('h-4 w-4 transition-transform duration-200 group-hover:scale-110', isActive ? 'text-white' : 'text-muted-foreground group-hover:text-primary')} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Promo / Tips Card */}
      <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-violet-950/40 via-secondary/40 to-slate-900/60 border border-primary/20">
        <div className="flex items-center gap-2 text-primary font-semibold text-xs mb-1">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Dica Financeira</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Economizar 20% da sua renda mensal pode acelerar a sua reserva em até 2x.
        </p>
      </div>
    </aside>
  );
}
