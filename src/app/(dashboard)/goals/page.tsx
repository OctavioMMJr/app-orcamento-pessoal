'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GoalCard } from '@/components/goals/GoalCard';
import { GoalFormModal } from '@/components/goals/GoalFormModal';
import { mockGoals as initialGoals } from '@/lib/mockData';
import { FinancialGoal } from '@/types/database';
import { Plus, Target, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { Card } from '@/components/ui/card';

export default function GoalsPage() {
  const [goals, setGoals] = useState<FinancialGoal[]>(initialGoals);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'add_funds'>('create');
  const [selectedGoal, setSelectedGoal] = useState<FinancialGoal | null>(null);

  const totalTarget = goals.reduce((acc, g) => acc + g.target_amount, 0);
  const totalSaved = goals.reduce((acc, g) => acc + g.current_amount, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  const handleCreateOrUpdate = (data: any) => {
    if (modalMode === 'add_funds') {
      setGoals((prev) =>
        prev.map((g) => (g.id === data.id ? { ...g, current_amount: data.current_amount } : g))
      );
    } else if (data.id) {
      setGoals((prev) =>
        prev.map((g) => (g.id === data.id ? { ...g, ...data } : g))
      );
    } else {
      const newGoal: FinancialGoal = {
        id: `goal-${Date.now()}`,
        user_id: 'usr_demo_123',
        title: data.title,
        target_amount: data.target_amount,
        current_amount: data.current_amount || 0,
        deadline: data.deadline,
        color: data.color || '#10B981',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setGoals((prev) => [...prev, newGoal]);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta meta?')) {
      setGoals((prev) => prev.filter((g) => g.id !== id));
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-foreground">
              Metas & Sonhos Financeiros
            </h1>
            <p className="text-xs text-muted-foreground">
              Defina objetivos de curto, médio e longo prazo e acompanhe o acúmulo de patrimônio
            </p>
          </div>

          <Button
            onClick={() => {
              setSelectedGoal(null);
              setModalMode('create');
              setIsModalOpen(true);
            }}
            className="gap-1.5 shadow-md shadow-primary/20 text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500"
          >
            <Plus className="h-4 w-4" />
            <span>Criar Nova Meta</span>
          </Button>
        </div>

        {/* Card Resumo de Metas */}
        <Card className="p-6 bg-gradient-to-r from-violet-950/40 via-card/70 to-indigo-950/30 border-primary/20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                  Progresso Global de Economia
                </p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-black text-foreground">{formatCurrency(totalSaved)}</span>
                  <span className="text-xs text-muted-foreground">acumulados de {formatCurrency(totalTarget)}</span>
                </div>
              </div>
            </div>

            <div className="text-right sm:border-l sm:border-border/40 sm:pl-6">
              <span className="text-2xl font-black text-emerald-400">{overallProgress.toFixed(1)}%</span>
              <p className="text-[11px] text-muted-foreground">das metas atingidas</p>
            </div>
          </div>
        </Card>

        {/* Grid de Metas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onAddFunds={(g) => {
                setSelectedGoal(g);
                setModalMode('add_funds');
                setIsModalOpen(true);
              }}
              onEdit={(g) => {
                setSelectedGoal(g);
                setModalMode('edit');
                setIsModalOpen(true);
              }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>

      <GoalFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedGoal(null);
        }}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedGoal}
        mode={modalMode}
      />
    </AppLayout>
  );
}
