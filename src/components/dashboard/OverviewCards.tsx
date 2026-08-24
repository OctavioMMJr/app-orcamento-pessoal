'use client';

import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface OverviewCardsProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  savingsRate?: number;
}

export function OverviewCards({
  totalIncome,
  totalExpense,
  balance,
  savingsRate = 60.7,
}: OverviewCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Saldo Total */}
      <Card className="p-5 relative overflow-hidden bg-gradient-to-br from-card/90 via-card/60 to-violet-950/20 border-violet-500/20 hover:border-violet-500/40 transition-all duration-300">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Saldo em Caixa
          </span>
          <div className="h-9 w-9 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Wallet className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-black tracking-tight text-foreground">
            {formatCurrency(balance)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>+14.2% em relação ao mês anterior</span>
          </div>
        </div>
      </Card>

      {/* Receitas Totais */}
      <Card className="p-5 relative overflow-hidden bg-gradient-to-br from-card/90 via-card/60 to-emerald-950/20 border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Receitas do Mês
          </span>
          <div className="h-9 w-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <TrendingUp className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-black tracking-tight text-emerald-400">
            {formatCurrency(totalIncome)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>3 fontes de rendimento ativas</span>
          </div>
        </div>
      </Card>

      {/* Despesas Totais */}
      <Card className="p-5 relative overflow-hidden bg-gradient-to-br from-card/90 via-card/60 to-rose-950/20 border-rose-500/20 hover:border-rose-500/40 transition-all duration-300">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Despesas do Mês
          </span>
          <div className="h-9 w-9 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <TrendingDown className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-black tracking-tight text-rose-400">
            {formatCurrency(totalExpense)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-rose-400/80 font-medium">
            <ArrowDownRight className="h-3.5 w-3.5" />
            <span>-8.4% de gastos supérfluos</span>
          </div>
        </div>
      </Card>

      {/* Taxa de Poupança */}
      <Card className="p-5 relative overflow-hidden bg-gradient-to-br from-card/90 via-card/60 to-indigo-950/20 border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Taxa de Economia
          </span>
          <div className="h-9 w-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <PiggyBank className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-black tracking-tight text-indigo-400">
            {formatPercentage(savingsRate)}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>Meta: 30% ou mais</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
