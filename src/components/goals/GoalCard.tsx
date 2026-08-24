'use client';

import React from 'react';
import { Target, Calendar, Plus, Edit3, Trash2, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { FinancialGoal } from '@/types/database';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface GoalCardProps {
  goal: FinancialGoal;
  onAddFunds: (goal: FinancialGoal) => void;
  onEdit: (goal: FinancialGoal) => void;
  onDelete: (id: string) => void;
}

export function GoalCard({ goal, onAddFunds, onEdit, onDelete }: GoalCardProps) {
  const percentage = Math.min((goal.current_amount / goal.target_amount) * 100, 100);
  const isCompleted = goal.current_amount >= goal.target_amount;
  const remaining = Math.max(goal.target_amount - goal.current_amount, 0);

  return (
    <Card className="flex flex-col justify-between p-5 relative overflow-hidden bg-card/70 border-border/40 hover:border-primary/40 transition-all duration-300">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: `${goal.color}20`,
                borderColor: `${goal.color}40`,
                color: goal.color,
              }}
            >
              {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : <Target className="h-5 w-5" />}
            </div>
            <div>
              <CardTitle className="text-base font-bold text-foreground line-clamp-1">
                {goal.title}
              </CardTitle>
              {goal.deadline && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Meta até {formatDate(goal.deadline)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(goal)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
            >
              <Edit3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(goal.id)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Valores e Progresso */}
        <div className="mt-5 space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-foreground">
              {formatCurrency(goal.current_amount)}
            </span>
            <span className="text-xs font-semibold text-muted-foreground">
              de {formatCurrency(goal.target_amount)}
            </span>
          </div>

          <Progress value={goal.current_amount} max={goal.target_amount} />

          <div className="flex items-center justify-between text-xs font-medium pt-1">
            <span className="text-primary font-bold">{percentage.toFixed(1)}% concluído</span>
            <span className="text-muted-foreground">
              {isCompleted ? '🎉 Meta Atingida!' : `Faltam ${formatCurrency(remaining)}`}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-border/30">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAddFunds(goal)}
          className="w-full gap-1.5 text-xs font-semibold hover:bg-primary hover:text-white hover:border-transparent transition-all"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Fazer Aporte</span>
        </Button>
      </div>
    </Card>
  );
}
