'use client';

import React, { useState, useEffect } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FinancialGoal } from '@/types/database';
import { goalSchema } from '@/lib/validations';

interface GoalFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: FinancialGoal | null;
  mode?: 'create' | 'edit' | 'add_funds';
}

const colorOptions = [
  '#10B981', // Esmeralda
  '#7C3AED', // Roxo
  '#3B82F6', // Azul
  '#F59E0B', // Âmbar
  '#EC4899', // Rosa
  '#06B6D4', // Ciano
];

export function GoalFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  mode = 'create',
}: GoalFormModalProps) {
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [addAmount, setAddAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [color, setColor] = useState('#10B981');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setTargetAmount(initialData.target_amount.toString());
      setCurrentAmount(initialData.current_amount.toString());
      setDeadline(initialData.deadline ? initialData.deadline.split('T')[0] : '');
      setColor(initialData.color || '#10B981');
    } else {
      setTitle('');
      setTargetAmount('');
      setCurrentAmount('0');
      setDeadline('');
      setColor('#10B981');
    }
    setAddAmount('');
    setErrors({});
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (mode === 'add_funds') {
      const parsedAdd = parseFloat(addAmount);
      if (isNaN(parsedAdd) || parsedAdd <= 0) {
        setErrors({ addAmount: 'Informe um valor válido para aporte' });
        return;
      }

      setIsSubmitting(true);
      setTimeout(() => {
        onSubmit({
          id: initialData?.id,
          current_amount: (initialData?.current_amount || 0) + parsedAdd,
        });
        setIsSubmitting(false);
        onClose();
      }, 200);
      return;
    }

    const formData = {
      title,
      target_amount: parseFloat(targetAmount),
      current_amount: parseFloat(currentAmount) || 0,
      deadline: deadline || null,
      color,
    };

    const validation = goalSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit({
        ...formData,
        id: initialData?.id,
      });
      setIsSubmitting(false);
      onClose();
    }, 200);
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={
        mode === 'add_funds'
          ? `Aportar em: ${initialData?.title}`
          : initialData
          ? 'Editar Meta Financeira'
          : 'Nova Meta de Economia'
      }
      description={
        mode === 'add_funds'
          ? 'Adicione valor economizado para avançar no seu objetivo.'
          : 'Defina o objetivo, valor alvo e prazo estimado.'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'add_funds' ? (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-secondary/50 border border-border/40 text-xs">
              <span className="text-muted-foreground">Valor acumulado até agora: </span>
              <span className="font-bold text-foreground">
                R$ {initialData?.current_amount.toFixed(2)}
              </span>
            </div>
            <Input
              label="Valor a Aportar (R$) *"
              type="number"
              step="0.01"
              placeholder="0,00"
              value={addAmount}
              onChange={(e) => setAddAmount(e.target.value)}
              error={errors.addAmount}
              autoFocus
            />
          </div>
        ) : (
          <>
            <Input
              label="Título da Meta *"
              placeholder="Ex: Reserva de Emergência, Viagem Europa"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              error={errors.title}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Valor Alvo (R$) *"
                type="number"
                step="0.01"
                placeholder="0,00"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                error={errors.target_amount}
              />

              <Input
                label="Valor Inicial Já Guardado (R$)"
                type="number"
                step="0.01"
                placeholder="0,00"
                value={currentAmount}
                onChange={(e) => setCurrentAmount(e.target.value)}
                error={errors.current_amount}
              />
            </div>

            <Input
              label="Data Limite Estimada (Opcional)"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />

            {/* Cor de Destaque */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Cor de Destaque
              </label>
              <div className="flex items-center gap-2 pt-1">
                {colorOptions.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`h-7 w-7 rounded-full transition-transform ${
                      color === c ? 'scale-125 ring-2 ring-white' : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/40">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {mode === 'add_funds'
              ? 'Confirmar Aporte'
              : initialData
              ? 'Salvar Alterações'
              : 'Criar Meta'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
