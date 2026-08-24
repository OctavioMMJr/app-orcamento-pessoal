'use client';

import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip 
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { PieChart as PieIcon } from 'lucide-react';

interface CategoryData {
  name: string;
  value: number;
  color: string;
}

interface CategoryExpenseChartProps {
  data: CategoryData[];
}

export function CategoryExpenseChart({ data }: CategoryExpenseChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <PieIcon className="h-4 w-4 text-primary" />
          Gastos por Categoria
        </CardTitle>
        <span className="text-xs font-semibold text-muted-foreground">Mês Atual</span>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col items-center justify-center p-4">
        {data.length === 0 ? (
          <p className="text-xs text-muted-foreground py-10">Nenhuma despesa registrada no período</p>
        ) : (
          <div className="w-full flex flex-col items-center">
            <div className="h-52 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const item = payload[0].payload as CategoryData;
                        const percentage = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0';
                        return (
                          <div className="rounded-xl border border-border/80 bg-card/95 p-3 shadow-xl backdrop-blur-xl">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                              <span className="text-xs font-bold text-foreground">{item.name}</span>
                            </div>
                            <p className="text-xs font-black text-primary">{formatCurrency(item.value)}</p>
                            <p className="text-[11px] text-muted-foreground">{percentage}% do total</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] uppercase font-semibold text-muted-foreground">Total</span>
                <span className="text-sm font-bold text-foreground">{formatCurrency(total)}</span>
              </div>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 w-full mt-3 pt-3 border-t border-border/30">
              {data.slice(0, 4).map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                    <span className="text-muted-foreground truncate">{cat.name}</span>
                  </div>
                  <span className="font-semibold text-foreground shrink-0">{formatCurrency(cat.value)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
