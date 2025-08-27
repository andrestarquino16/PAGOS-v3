'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { PayableAccount } from '@/src/types/models';

interface DashboardStatsProps {
  accounts: PayableAccount[];
  userRole: string;
}

export function DashboardStats({ accounts, userRole }: DashboardStatsProps) {
  const totalAmount = accounts.reduce((sum, acc) => sum + acc.amount, 0);
  const urgentCount = accounts.filter(acc => acc.priority === 'Urgente').length;
  const overdueCount = accounts.filter(acc => new Date(acc.dueDate) < new Date()).length;
  const processingCount = accounts.filter(acc => acc.status === 'procesando').length;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const stats = [
    {
      title: 'Total por Pagar',
      value: formatCurrency(totalAmount),
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Facturas Urgentes',
      value: urgentCount.toString(),
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Facturas Vencidas',
      value: overdueCount.toString(),
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'En Procesamiento',
      value: processingCount.toString(),
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              {index === 1 && urgentCount > 0 && (
                <div className="mt-1">
                  <Badge variant="destructive" className="text-xs">
                    Requiere atención
                  </Badge>
                </div>
              )}
              {index === 2 && overdueCount > 0 && (
                <div className="mt-1">
                  <Badge 
                    className="text-xs text-black"
                    style={{ backgroundColor: '#fbc33c' }}
                  >
                    Acción requerida
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}