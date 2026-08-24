'use client';

import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Edit3, 
  Trash2, 
  Calendar, 
  Tag as TagIcon, 
  FileText 
} from 'lucide-react';
import { Transaction } from '@/types/database';
import { formatCurrency, formatDate } from '@/lib/utils';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionList({ transactions, onEdit, onDelete }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-card/40 border border-border/40 backdrop-blur-xl">
        <div className="h-12 w-12 rounded-2xl bg-secondary/80 flex items-center justify-center text-muted-foreground mb-3">
          <FileText className="h-6 w-6" />
        </div>
        <h3 className="text-base font-bold text-foreground">Nenhuma transação encontrada</h3>
        <p className="text-xs text-muted-foreground max-w-sm mt-1">
          Tente ajustar seus filtros de busca ou adicione um novo lançamento para começar.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border/40 bg-card/60 backdrop-blur-xl shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border/40 bg-secondary/30 text-muted-foreground uppercase font-bold tracking-wider">
            <tr>
              <th className="py-3.5 px-4">Lançamento</th>
              <th className="py-3.5 px-4">Categoria</th>
              <th className="py-3.5 px-4">Data</th>
              <th className="py-3.5 px-4 text-right">Valor</th>
              <th className="py-3.5 px-4 text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/20">
            {transactions.map((tx) => {
              const isIncome = tx.type === 'income';
              const catColor = tx.category?.color || '#7C3AED';

              return (
                <tr
                  key={tx.id}
                  className="hover:bg-secondary/30 transition-colors group"
                >
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isIncome
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                            : 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {isIncome ? (
                          <ArrowUpRight className="h-4 w-4" />
                        ) : (
                          <ArrowDownLeft className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                          {tx.title}
                        </p>
                        {tx.description && (
                          <p className="text-[11px] text-muted-foreground truncate max-w-xs">
                            {tx.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    {tx.category ? (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border"
                        style={{
                          color: catColor,
                          backgroundColor: `${catColor}15`,
                          borderColor: `${catColor}35`,
                        }}
                      >
                        <TagIcon className="h-3 w-3" />
                        {tx.category.name}
                      </span>
                    ) : (
                      <span className="text-muted-foreground text-[11px]">Sem categoria</span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{formatDate(tx.date)}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <span
                      className={`font-black text-sm ${
                        isIncome ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isIncome ? '+' : '-'} {formatCurrency(tx.amount)}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onEdit(tx)}
                        title="Editar"
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(tx.id)}
                        title="Excluir"
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
