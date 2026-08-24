'use client';

import React, { useState, useEffect } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Category, Transaction, TransactionType } from '@/types/database';
import { transactionSchema } from '@/lib/validations';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

interface TransactionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  categories: Category[];
  initialData?: Transaction | null;
}

export function TransactionFormModal({
  isOpen,
  onClose,
  onSubmit,
  categories,
  initialData,
}: TransactionFormModalProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setAmount(initialData.amount.toString());
      setType(initialData.type);
      setCategoryId(initialData.category_id || '');
      setDate(initialData.date ? initialData.date.split('T')[0] : new Date().toISOString().split('T')[0]);
      setDescription(initialData.description || '');
    } else {
      setTitle('');
      setAmount('');
      setType('expense');
      setCategoryId(categories.find((c) => c.type === 'expense' || c.type === 'both')?.id || '');
      setDate(new Date().toISOString().split('T')[0]);
      setDescription('');
    }
    setErrors({});
  }, [initialData, isOpen, categories]);

  const filteredCategories = categories.filter(
    (cat) => cat.type === type || cat.type === 'both'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const formData = {
      title,
      amount: parseFloat(amount),
      type,
      category_id: categoryId || (filteredCategories[0]?.id ?? ''),
      date,
      description: description || null,
    };

    const validation = transactionSchema.safeParse(formData);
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
      title={initialData ? 'Editar Transação' : 'Nova Transação'}
      description={
        initialData
          ? 'Atualize as informações do lançamento selecionado.'
          : 'Cadastre uma nova receita ou despesa no seu orçamento.'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Toggle Tipo (Receita / Despesa) */}
        <div className="grid grid-cols-2 gap-3 p-1 rounded-xl bg-secondary/60 border border-border/50">
          <button
            type="button"
            onClick={() => {
              setType('expense');
              const expenseCat = categories.find((c) => c.type === 'expense');
              if (expenseCat) setCategoryId(expenseCat.id);
            }}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
              type === 'expense'
                ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <ArrowDownLeft className="h-4 w-4" />
            <span>Despesa</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setType('income');
              const incomeCat = categories.find((c) => c.type === 'income');
              if (incomeCat) setCategoryId(incomeCat.id);
            }}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
              type === 'income'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <ArrowUpRight className="h-4 w-4" />
            <span>Receita</span>
          </button>
        </div>

        {/* Título */}
        <Input
          label="Título da Transação *"
          placeholder="Ex: Supermercado, Salário, Internet"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
        />

        {/* Grid Valor e Data */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Valor (R$) *"
            type="number"
            step="0.01"
            placeholder="0,00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            error={errors.amount}
          />

          <Input
            label="Data do Lançamento *"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            error={errors.date}
          />
        </div>

        {/* Categoria */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            Categoria *
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="flex h-11 w-full rounded-xl border border-input/60 bg-background/50 px-3.5 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all"
          >
            {filteredCategories.map((cat) => (
              <option key={cat.id} value={cat.id} className="bg-card text-foreground">
                {cat.name}
              </option>
            ))}
          </select>
          {errors.category_id && (
            <p className="text-xs text-destructive font-medium">{errors.category_id}</p>
          )}
        </div>

        {/* Descrição / Notas */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            Observações (Opcional)
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Adicione detalhes, comprovante ou notas adicionais..."
            className="flex w-full rounded-xl border border-input/60 bg-background/50 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all resize-none"
          />
        </div>

        {/* Botões de Ação */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-border/40">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            type="submit"
            isLoading={isSubmitting}
            className={
              type === 'income'
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-primary hover:bg-primary/90 text-white'
            }
          >
            {initialData ? 'Salvar Alterações' : 'Adicionar Transação'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
