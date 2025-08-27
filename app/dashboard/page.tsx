'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BudgetWidget } from '@/src/components/dashboard/BudgetWidget';
import { DashboardStats } from '@/src/components/dashboard/DashboardStats';
import { PayableAccountsDataGrid } from '@/src/components/dashboard/PayableAccountsDataGrid';
import { CreatePayableAccountModal } from '@/src/components/forms/CreatePayableAccountModal';
import { useAuth } from '@/src/lib/hooks/useAuth';
import { mockPayableAccounts, mockExpenseAreas } from '@/src/lib/data/mockData';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  if (!user) return null;

  // Filter accounts based on user role
  const filteredAccounts = mockPayableAccounts.filter(account => {
    switch (user.role) {
      case 'ejecutor':
        return account.assignedExecutiveId === user.id;
      case 'contabilidad':
        return account.status === 'por_causar';
      case 'tesoreria':
        return account.paymentOrderId !== null;
      case 'gerencia':
        return true; // Gerencia sees all
      default:
        return false;
    }
  });

  const userAreas = mockExpenseAreas.filter(area => 
    user.areaIds.includes(area.id) || user.role === 'gerencia'
  );

  const handleCreateAccount = (data: any) => {
    console.log('Crear nueva cuenta:', data);
    // Here would be the API call to create the account
  };

  const handleCreatePaymentOrder = (accountIds: string[]) => {
    console.log('Crear orden de pago para cuentas:', accountIds);
    // Here would be the API call to create payment order
  };

  const getRoleDashboardTitle = () => {
    switch (user.role) {
      case 'ejecutor': return 'Panel de Ejecutor de Gasto';
      case 'contabilidad': return 'Panel de Contabilidad';
      case 'tesoreria': return 'Panel de Tesorería';
      case 'gerencia': return 'Panel Ejecutivo';
      default: return 'Panel de Control';
    }
  };

  // Role-specific alerts
  const getRoleAlerts = () => {
    const alerts = [];
    
    if (user.role === 'contabilidad') {
      const pendingCausation = filteredAccounts.filter(acc => acc.status === 'por_causar').length;
      if (pendingCausation > 0) {
        alerts.push({
          type: 'info',
          message: `Tienes ${pendingCausation} cuenta(s) pendiente(s) por causar`
        });
      }
    }
    
    if (user.role === 'tesoreria') {
      const processingCount = filteredAccounts.filter(acc => acc.status === 'procesando').length;
      if (processingCount > 0) {
        alerts.push({
          type: 'warning',
          message: `Hay ${processingCount} orden(es) de pago en procesamiento`
        });
      }
    }
    
    const overdueAccounts = filteredAccounts.filter(acc => new Date(acc.dueDate) < new Date());
    if (overdueAccounts.length > 0) {
      alerts.push({
        type: 'destructive',
        message: `${overdueAccounts.length} factura(s) vencida(s) requieren atención inmediata`
      });
    }
    
    return alerts;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">
          {getRoleDashboardTitle()}
        </h1>
        <div className="text-sm text-gray-600">
          Bienvenido, {user.name}
        </div>
      </div>

      {/* Role-specific alerts */}
      <div className="space-y-4">
        {getRoleAlerts().map((alert, index) => (
          <Alert key={index} variant={alert.type as any}>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{alert.message}</AlertDescription>
          </Alert>
        ))}
      </div>

      {/* Stats Cards */}
      <DashboardStats accounts={filteredAccounts} userRole={user.role} />

      {/* Budget Widgets for roles with area access */}
      {userAreas.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Presupuestos por Área
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userAreas.map(area => (
              <BudgetWidget key={area.id} area={area} />
            ))}
          </div>
        </div>
      )}

      {/* Main Data Grid */}
      <PayableAccountsDataGrid 
        userRole={user.role}
        userId={user.id}
        onCreateAccount={user.role === 'ejecutor' ? () => setIsCreateModalOpen(true) : undefined}
        onCreatePaymentOrder={user.role === 'ejecutor' ? handleCreatePaymentOrder : undefined}
      />

      {/* Create Account Modal */}
      <CreatePayableAccountModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateAccount}
      />
    </div>
  );
}