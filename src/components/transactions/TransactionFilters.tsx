'use client';

import React from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { Category, TransactionType } from '@/types/database';
import { Button } from '@/components/ui/button';

interface TransactionFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedType: TransactionType | 'all';
  onTypeChange: (value: TransactionType | 'all') => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  categories: Category[];
  onExportCSV?: () => void;
}

export function TransactionFilters({
  searchTerm,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedCategory,
  onCategoryChange,
  categories,
  onExportCSV,
}: TransactionFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-4 rounded-2xl bg-card/60 border border-border/40 backdrop-blur-xl">
      <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Barra de Busca */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por título ou descrição..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-10 w-full rounded-xl border border-input/60 bg-background/50 pl-10 pr-4 text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
        </div>

        {/* Filtro por Tipo */}
        <div className="flex items-center rounded-xl bg-secondary/50 p-1 border border-border/40">
          <button
            onClick={() => onTypeChange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedType === 'all'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => onTypeChange('income')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedType === 'income'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Receitas
          </button>
          <button
            onClick={() => onTypeChange('expense')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedType === 'expense'
                ? 'bg-rose-500 text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Despesas
          </button>
        </div>

        {/* Filtro por Categoria */}
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="h-10 rounded-xl border border-input/60 bg-background/50 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
        >
          <option value="all" className="bg-card text-foreground">Todas Categorias</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id} className="bg-card text-foreground">
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {onExportCSV && (
        <Button
          variant="outline"
          size="sm"
          onClick={onExportCSV}
          className="gap-2 shrink-0 border-border/60 hover:bg-secondary/70 text-xs"
        >
          <Download className="h-3.5 w-3.5 text-primary" />
          <span>Exportar CSV</span>
        </Button>
      )}
    </div>
  );
}
