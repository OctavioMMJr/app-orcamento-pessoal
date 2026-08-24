'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  ArrowRight, 
  Clock,
  Tag
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Transaction } from '@/types/database';
import { formatCurrency, formatDate } from '@/lib/utils';

interface RecentTransactionsProps {
  transactions: Transaction[];
  onOpenTransaction?: (transaction: Transaction) => void;
}

export function RecentTransactions({ transactions, onOpenTransaction }: RecentTransactionsProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          Transações Recentes
        </CardTitle>
        <Link 
          href="/transactions" 
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 transition-colors"
        >
          <span>Ver todas</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </CardHeader>
      <CardContent className="flex-1 p-4 pt-0">
        {transactions.length === 0 ? (
          <div className="py-8 text-center text-xs text-muted-foreground">
            Nenhuma transação registrada até o momento.
          </div>
        ) : (
          <div className="divide-y divide-border/30">
            {transactions.slice(0, 5).map((tx) => {
              const isIncome = tx.type === 'income';
              const categoryColor = tx.category?.color || '#7C3AED';

              return (
                <div
                  key={tx.id}
                  onClick={() => onOpenTransaction?.(tx)}
                  className="flex items-center justify-between py-3 hover:bg-secondary/40 px-2 rounded-xl transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isIncome ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                      }`}
                    >
                      {isIncome ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownLeft className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                        {tx.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] text-muted-foreground">
                          {formatDate(tx.date)}
                        </span>
                        {tx.category && (
                          <span 
                            className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-border/40"
                            style={{ color: categoryColor, borderColor: `${categoryColor}40`, backgroundColor: `${categoryColor}15` }}
                          >
                            <Tag className="h-2.5 w-2.5" />
                            {tx.category.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p
                      className={`text-xs font-black ${
                        isIncome ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isIncome ? '+' : '-'}{formatCurrency(tx.amount)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
