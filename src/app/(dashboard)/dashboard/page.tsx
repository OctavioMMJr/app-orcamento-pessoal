'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { OverviewCards } from '@/components/dashboard/OverviewCards';
import { CategoryExpenseChart } from '@/components/dashboard/CategoryExpenseChart';
import { MonthlyCashFlowChart } from '@/components/dashboard/MonthlyCashFlowChart';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { TransactionFormModal } from '@/components/transactions/TransactionFormModal';
import { 
  mockTransactions as initialTransactions, 
  mockCategories, 
  mockCashFlowData 
} from '@/lib/mockData';
import { Transaction } from '@/types/database';

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [categories, setCategories] = useState(mockCategories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  // Cálculos dinâmicos
  const totalIncome = transactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpense = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  // Gastos agrupados por categoria para o gráfico
  const categoryData = categories
    .filter((cat) => cat.type === 'expense' || cat.type === 'both')
    .map((cat) => {
      const value = transactions
        .filter((tx) => tx.type === 'expense' && tx.category_id === cat.id)
        .reduce((sum, tx) => sum + tx.amount, 0);
      return {
        name: cat.name,
        value,
        color: cat.color,
      };
    })
    .filter((item) => item.value > 0);

  const handleCreateOrUpdateTx = (data: any) => {
    const matchedCategory = categories.find((c) => c.id === data.category_id);

    if (data.id) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === data.id
            ? { ...item, ...data, category: matchedCategory }
            : item
        )
      );
    } else {
      const newTx: Transaction = {
        id: `tx-${Date.now()}`,
        user_id: 'usr_demo_123',
        category_id: data.category_id,
        title: data.title,
        amount: data.amount,
        type: data.type,
        date: data.date,
        description: data.description,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        category: matchedCategory,
      };
      setTransactions((prev) => [newTx, ...prev]);
    }
  };

  return (
    <AppLayout
      onNewTransaction={() => {
        setSelectedTx(null);
        setIsModalOpen(true);
      }}
      totalBalance={balance}
    >
      <div className="space-y-6">
        {/* Header com Boas-Vindas */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-foreground">
              Painel Financeiro
            </h1>
            <p className="text-xs text-muted-foreground">
              Visão consolidada do seu fluxo de caixa e orçamento mensal
            </p>
          </div>
        </div>

        {/* Cards de Métricas */}
        <OverviewCards
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
          savingsRate={Math.max(savingsRate, 0)}
        />

        {/* Grid de Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <MonthlyCashFlowChart data={mockCashFlowData} />
          </div>
          <div className="lg:col-span-1">
            <CategoryExpenseChart data={categoryData} />
          </div>
        </div>

        {/* Transações Recentes */}
        <div className="grid grid-cols-1 gap-6">
          <RecentTransactions
            transactions={transactions}
            onOpenTransaction={(tx) => {
              setSelectedTx(tx);
              setIsModalOpen(true);
            }}
          />
        </div>
      </div>

      {/* Modal de Transação */}
      <TransactionFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTx(null);
        }}
        onSubmit={handleCreateOrUpdateTx}
        categories={categories}
        initialData={selectedTx}
      />
    </AppLayout>
  );
}
