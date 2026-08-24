'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { CategoryModal } from '@/components/categories/CategoryModal';
import { mockCategories as initialCategories, mockTransactions } from '@/lib/mockData';
import { Category } from '@/types/database';
import { Plus, Tag, Edit3, Trash2, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const expenseCategories = categories.filter((c) => c.type === 'expense' || c.type === 'both');
  const incomeCategories = categories.filter((c) => c.type === 'income' || c.type === 'both');

  const handleCreateOrUpdate = (data: any) => {
    if (data.id) {
      setCategories((prev) =>
        prev.map((c) => (c.id === data.id ? { ...c, ...data } : c))
      );
    } else {
      const newCat: Category = {
        id: `cat-${Date.now()}`,
        user_id: 'usr_demo_123',
        name: data.name,
        color: data.color,
        icon: data.icon,
        type: data.type,
        created_at: new Date().toISOString(),
      };
      setCategories((prev) => [...prev, newCat]);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta categoria?')) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const getCategoryTotal = (catId: string) => {
    return mockTransactions
      .filter((tx) => tx.category_id === catId)
      .reduce((sum, tx) => sum + tx.amount, 0);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-foreground">
              Categorias Personalizadas
            </h1>
            <p className="text-xs text-muted-foreground">
              Organize seus lançamentos por grupos de receitas e centros de despesa
            </p>
          </div>

          <Button
            onClick={() => {
              setEditingCategory(null);
              setIsModalOpen(true);
            }}
            className="gap-1.5 shadow-md shadow-primary/20 text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500"
          >
            <Plus className="h-4 w-4" />
            <span>Nova Categoria</span>
          </Button>
        </div>

        {/* Seção Despesas */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-rose-400">
            <ArrowDownLeft className="h-4 w-4" />
            <span>Categorias de Despesas ({expenseCategories.length})</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {expenseCategories.map((cat) => {
              const total = getCategoryTotal(cat.id);
              return (
                <Card
                  key={cat.id}
                  className="p-4 flex items-center justify-between border-border/40 hover:border-primary/40 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-10 w-10 rounded-xl flex items-center justify-center border shrink-0"
                      style={{
                        backgroundColor: `${cat.color}20`,
                        borderColor: `${cat.color}40`,
                        color: cat.color,
                      }}
                    >
                      <Tag className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">{cat.name}</h3>
                      <p className="text-[11px] text-muted-foreground">
                        Gasto no mês: <span className="font-semibold text-foreground">{formatCurrency(total)}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingCategory(cat);
                        setIsModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Seção Receitas */}
        <div className="space-y-3 pt-4 border-t border-border/40">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
            <ArrowUpRight className="h-4 w-4" />
            <span>Categorias de Receitas ({incomeCategories.length})</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {incomeCategories.map((cat) => {
              const total = getCategoryTotal(cat.id);
              return (
                <Card
                  key={cat.id}
                  className="p-4 flex items-center justify-between border-border/40 hover:border-primary/40 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-10 w-10 rounded-xl flex items-center justify-center border shrink-0"
                      style={{
                        backgroundColor: `${cat.color}20`,
                        borderColor: `${cat.color}40`,
                        color: cat.color,
                      }}
                    >
                      <Tag className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">{cat.name}</h3>
                      <p className="text-[11px] text-muted-foreground">
                        Entradas no mês: <span className="font-semibold text-emerald-400">{formatCurrency(total)}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingCategory(cat);
                        setIsModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCategory(null);
        }}
        onSubmit={handleCreateOrUpdate}
        initialData={editingCategory}
      />
    </AppLayout>
  );
}
