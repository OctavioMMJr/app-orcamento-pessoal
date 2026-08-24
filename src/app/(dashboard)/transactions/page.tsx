'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { TransactionFilters } from '@/components/transactions/TransactionFilters';
import { TransactionList } from '@/components/transactions/TransactionList';
import { TransactionFormModal } from '@/components/transactions/TransactionFormModal';
import { 
  mockTransactions as initialTransactions, 
  mockCategories 
} from '@/lib/mockData';
import { Transaction, TransactionType } from '@/types/database';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [categories, setCategories] = useState(mockCategories);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<TransactionType | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  // Filtragem de transações
  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.description && tx.description.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = selectedType === 'all' || tx.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || tx.category_id === selectedCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  const handleCreateOrUpdate = (data: any) => {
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

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta transação?')) {
      setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    }
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Título', 'Tipo', 'Valor (R$)', 'Categoria', 'Data', 'Descrição'];
    const rows = filteredTransactions.map((tx) => [
      tx.id,
      `"${tx.title.replace(/"/g, '""')}"`,
      tx.type === 'income' ? 'Receita' : 'Despesa',
      tx.amount.toFixed(2),
      `"${tx.category?.name || 'Geral'}"`,
      tx.date,
      `"${(tx.description || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `transacoes_finanflow_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppLayout
      onNewTransaction={() => {
        setEditingTx(null);
        setIsModalOpen(true);
      }}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-foreground">
              Extrato de Transações
            </h1>
            <p className="text-xs text-muted-foreground">
              Histórico detalhado de receitas, despesas e fluxo de caixa
            </p>
          </div>

          <Button
            onClick={() => {
              setEditingTx(null);
              setIsModalOpen(true);
            }}
            className="gap-1.5 shadow-md shadow-primary/20 text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500"
          >
            <Plus className="h-4 w-4" />
            <span>Adicionar Lançamento</span>
          </Button>
        </div>

        {/* Filtros */}
        <TransactionFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
          onExportCSV={handleExportCSV}
        />

        {/* Tabela de Transações */}
        <TransactionList
          transactions={filteredTransactions}
          onEdit={(tx) => {
            setEditingTx(tx);
            setIsModalOpen(true);
          }}
          onDelete={handleDelete}
        />
      </div>

      {/* Modal */}
      <TransactionFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTx(null);
        }}
        onSubmit={handleCreateOrUpdate}
        categories={categories}
        initialData={editingTx}
      />
    </AppLayout>
  );
}
