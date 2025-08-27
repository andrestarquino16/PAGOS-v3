'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { ExpenseArea } from '@/src/types/models';

interface BudgetWidgetProps {
  area: ExpenseArea;
}

export function BudgetWidget({ area }: BudgetWidgetProps) {
  const available = area.budget - area.spent - area.committed;
  const usedPercentage = ((area.spent + area.committed) / area.budget) * 100;
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = () => {
    if (usedPercentage >= 90) return 'text-red-600';
    if (usedPercentage >= 75) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getProgressColor = () => {
    if (usedPercentage >= 90) return 'bg-red-500';
    if (usedPercentage >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">{area.name}</CardTitle>
          {usedPercentage >= 90 && (
            <AlertTriangle className="h-5 w-5 text-red-500" />
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Progreso del presupuesto</span>
              <span className={`text-sm font-semibold ${getStatusColor()}`}>
                {usedPercentage.toFixed(1)}%
              </span>
            </div>
            <Progress 
              value={usedPercentage} 
              className="h-2"
              style={{ 
                '--progress-foreground': usedPercentage >= 90 ? '#dc2626' : 
                                       usedPercentage >= 75 ? '#fbc33c' : '#1f9c94'
              } as React.CSSProperties}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Ejecutado</p>
              <p className="font-semibold text-gray-900">{formatCurrency(area.spent)}</p>
            </div>
            <div>
              <p className="text-gray-600">Comprometido</p>
              <p className="font-semibold text-gray-700">{formatCurrency(area.committed)}</p>
            </div>
            <div>
              <p className="text-gray-600">Disponible</p>
              <p className={`font-semibold ${available >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(available)}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Total</p>
              <p className="font-semibold text-gray-900">{formatCurrency(area.budget)}</p>
            </div>
          </div>
        </div>
      </CardContent>
      
      <div 
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{ backgroundColor: getProgressColor().replace('bg-', '#') }}
        aria-hidden="true"
      />
    </Card>
  );
}