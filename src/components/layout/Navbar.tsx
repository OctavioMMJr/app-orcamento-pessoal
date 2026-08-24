'use client';

import React from 'react';
import { 
  Bell, 
  Plus, 
  Sun, 
  Moon, 
  LogOut, 
  User as UserIcon,
  ShieldCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockProfile } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';

interface NavbarProps {
  onNewTransaction?: () => void;
  totalBalance?: number;
}

export function Navbar({ onNewTransaction, totalBalance = 6783.7 }: NavbarProps) {
  const [isDark, setIsDark] = React.useState(true);
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (document.documentElement.classList.contains('light')) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border/40 bg-card/60 px-4 md:px-6 backdrop-blur-xl transition-all">
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-secondary/50 border border-border/40">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-medium text-muted-foreground">Saldo Líquido:</span>
          <span className={`text-xs font-bold ${totalBalance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {formatCurrency(totalBalance)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {onNewTransaction && (
          <Button 
            size="sm" 
            onClick={onNewTransaction}
            className="gap-1.5 shadow-md shadow-primary/20 text-xs font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Nova Transação</span>
            <span className="sm:hidden">Novo</span>
          </Button>
        )}

        <button
          onClick={toggleTheme}
          aria-label="Alternar tema"
          className="rounded-xl border border-border/40 bg-secondary/50 p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-all duration-200"
        >
          {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-violet-400" />}
        </button>

        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 rounded-xl border border-border/40 bg-secondary/40 p-1.5 hover:bg-secondary/70 transition-all"
          >
            <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
              {mockProfile.name ? mockProfile.name.charAt(0) : 'U'}
            </div>
            <span className="text-xs font-medium text-foreground pr-1 hidden md:inline">
              {mockProfile.name?.split(' ')[0]}
            </span>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-border/60 bg-card/95 p-2 shadow-2xl backdrop-blur-2xl z-50 animate-scaleUp">
              <div className="px-3 py-2 border-b border-border/40">
                <p className="text-sm font-semibold text-foreground">{mockProfile.name}</p>
                <p className="text-xs text-muted-foreground truncate">{mockProfile.email}</p>
              </div>
              <div className="py-1">
                <a
                  href="#profile"
                  className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                >
                  <UserIcon className="h-4 w-4 text-primary" />
                  <span>Meu Perfil</span>
                </a>
                <a
                  href="#security"
                  className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>Segurança & RLS</span>
                </a>
              </div>
              <div className="pt-1 border-t border-border/40">
                <button
                  onClick={() => window.location.href = '/login'}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Encerrar Sessão</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
