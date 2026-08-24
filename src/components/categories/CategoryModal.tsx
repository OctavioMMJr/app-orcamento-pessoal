'use client';

import React, { useState, useEffect } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Category, CategoryType } from '@/types/database';
import { categorySchema } from '@/lib/validations';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: Category | null;
}

const colorPalette = [
  '#EF4444', '#F97316', '#F59E0B', '#10B981', 
  '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899', 
  '#64748B', '#14B8A6'
];

export function CategoryModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: CategoryModalProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<CategoryType>('expense');
  const [color, setColor] = useState('#8B5CF6');
  const [icon, setIcon] = useState('Tag');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setType(initialData.type);
      setColor(initialData.color);
      setIcon(initialData.icon || 'Tag');
    } else {
      setName('');
      setType('expense');
      setColor('#8B5CF6');
      setIcon('Tag');
    }
    setErrors({});
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const formData = {
      name,
      type,
      color,
      icon,
    };

    const validation = categorySchema.safeParse(formData);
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
      title={initialData ? 'Editar Categoria' : 'Nova Categoria'}
      description="Personalize o nome, tipo e cor de identificação da categoria."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Toggle Tipo */}
        <div className="grid grid-cols-2 gap-3 p-1 rounded-xl bg-secondary/60 border border-border/50">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              type === 'expense'
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Para Despesas
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              type === 'income'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Para Receitas
          </button>
        </div>

        <Input
          label="Nome da Categoria *"
          placeholder="Ex: Assinaturas de Streaming, Cursos"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />

        {/* Paleta de Cores */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">Cor da Tag</label>
          <div className="flex flex-wrap gap-2 pt-1">
            {colorPalette.map((c) => (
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

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/40">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialData ? 'Salvar Alterações' : 'Criar Categoria'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
