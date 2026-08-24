'use client';

import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  mockCashFlowData, 
  mockTransactions, 
  mockCategories,
  mockProfile
} from '@/lib/mockData';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Printer, TrendingUp, TrendingDown, FileText, CheckCircle } from 'lucide-react';

export default function ReportsPage() {
  const totalIncome = mockTransactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = mockTransactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-foreground">
              Relatório Financeiro & Balanço
            </h1>
            <p className="text-xs text-muted-foreground">
              Visão consolidada mensal, comparativos e extrato para prestação de contas
            </p>
          </div>

          <Button
            variant="outline"
            onClick={handlePrint}
            className="gap-2 text-xs font-semibold border-border/60 hover:bg-secondary/70"
          >
            <Printer className="h-4 w-4 text-primary" />
            <span>Imprimir / Salvar PDF</span>
          </Button>
        </div>

        {/* Relatório Imprimível */}
        <div className="p-6 md:p-8 rounded-3xl bg-card border border-border/40 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-border/40 gap-4">
            <div>
              <h2 className="text-lg font-black text-foreground">Extrato Mensal Consolidado</h2>
              <p className="text-xs text-muted-foreground">Período: Agosto / 2026</p>
            </div>
            <div className="text-left sm:text-right text-xs">
              <p className="font-bold text-foreground">{mockProfile.name}</p>
              <p className="text-muted-foreground">{mockProfile.email}</p>
            </div>
          </div>

          {/* Cards de Resumo no Relatório */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-xs font-medium text-emerald-400">Total Receitas</span>
              <p className="text-xl font-black text-emerald-400 mt-1">{formatCurrency(totalIncome)}</p>
            </div>
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
              <span className="text-xs font-medium text-rose-400">Total Despesas</span>
              <p className="text-xl font-black text-rose-400 mt-1">{formatCurrency(totalExpense)}</p>
            </div>
            <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
              <span className="text-xs font-medium text-primary">Saldo Líquido</span>
              <p className="text-xl font-black text-primary mt-1">{formatCurrency(balance)}</p>
            </div>
          </div>

          {/* Comparativo dos Últimos 6 Meses */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold text-foreground">Histórico Semestral de Fechamento</h3>
            <div className="overflow-x-auto rounded-2xl border border-border/30">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/40 text-muted-foreground uppercase font-bold">
                  <tr>
                    <th className="py-3 px-4">Mês</th>
                    <th className="py-3 px-4 text-right">Receitas</th>
                    <th className="py-3 px-4 text-right">Despesas</th>
                    <th className="py-3 px-4 text-right">Resultado</th>
                    <th className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/20">
                  {mockCashFlowData.map((item, idx) => (
                    <tr key={idx} className="hover:bg-secondary/20 transition-colors">
                      <td className="py-3 px-4 font-bold text-foreground">{item.month}/2026</td>
                      <td className="py-3 px-4 text-right text-emerald-400 font-semibold">{formatCurrency(item.receitas)}</td>
                      <td className="py-3 px-4 text-right text-rose-400 font-semibold">{formatCurrency(item.despesas)}</td>
                      <td className="py-3 px-4 text-right font-black text-foreground">{formatCurrency(item.saldo)}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                          <CheckCircle className="h-3 w-3" />
                          Superávit
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detalhamento de Lançamentos do Mês */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold text-foreground">Lançamentos Contábeis do Mês</h3>
            <div className="overflow-x-auto rounded-2xl border border-border/30">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/40 text-muted-foreground uppercase font-bold">
                  <tr>
                    <th className="py-3 px-4">Data</th>
                    <th className="py-3 px-4">Descrição</th>
                    <th className="py-3 px-4">Categoria</th>
                    <th className="py-3 px-4 text-right">Valor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/20">
                  {mockTransactions.map((tx) => (
                    <tr key={tx.id}>
                      <td className="py-3 px-4 text-muted-foreground">{formatDate(tx.date)}</td>
                      <td className="py-3 px-4 font-semibold text-foreground">{tx.title}</td>
                      <td className="py-3 px-4 text-muted-foreground">{tx.category?.name || 'Geral'}</td>
                      <td className={`py-3 px-4 text-right font-bold ${tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {tx.type === 'income' ? '+' : '-'} {formatCurrency(tx.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
