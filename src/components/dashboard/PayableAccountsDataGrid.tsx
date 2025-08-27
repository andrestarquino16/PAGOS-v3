'use client';
import { useState, useMemo } from 'react';
import { Search, Filter, Download, Plus, MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { PayableAccount, Supplier, User } from '@/src/types/models';
import { mockPayableAccounts, mockSuppliers, mockExpenseAreas } from '@/src/lib/data/mockData';
import { cn } from '@/lib/utils';

interface PayableAccountsDataGridProps {
  userRole: string;
  userId: string;
  onCreateAccount?: () => void;
  onCreatePaymentOrder?: (accountIds: string[]) => void;
}

export function PayableAccountsDataGrid({ 
  userRole, 
  userId, 
  onCreateAccount,
  onCreatePaymentOrder 
}: PayableAccountsDataGridProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);
  
  const [accounts] = useState<PayableAccount[]>(mockPayableAccounts);
  const [suppliers] = useState<Supplier[]>(mockSuppliers);
  const [expenseAreas] = useState(mockExpenseAreas);

  const filteredAccounts = useMemo(() => {
    return accounts.filter(account => {
      // Role-based filtering
      if (userRole === 'ejecutor' && account.assignedExecutiveId !== userId) {
        return false;
      }
      if (userRole === 'contabilidad' && account.status !== 'por_causar') {
        return false;
      }
      if (userRole === 'tesoreria' && !account.paymentOrderId) {
        return false;
      }

      // Search filtering
      if (searchTerm) {
        const supplier = suppliers.find(s => s.id === account.supplierId);
        const searchFields = [
          account.invoiceNumber,
          account.description,
          supplier?.name || ''
        ].join(' ').toLowerCase();
        
        if (!searchFields.includes(searchTerm.toLowerCase())) {
          return false;
        }
      }

      // Status filtering
      if (statusFilter && statusFilter !== 'all-statuses' && account.status !== statusFilter) {
        return false;
      }

      // Priority filtering
      if (priorityFilter && priorityFilter !== 'all-priorities' && account.priority !== priorityFilter) {
        return false;
      }

      return true;
    });
  }, [accounts, suppliers, searchTerm, statusFilter, priorityFilter, userRole, userId]);

  const handleSelectAll = (checked: boolean) => {
    setSelectedAccounts(checked ? filteredAccounts.map(a => a.id) : []);
  };

  const handleSelectAccount = (accountId: string, checked: boolean) => {
    setSelectedAccounts(prev => 
      checked 
        ? [...prev, accountId]
        : prev.filter(id => id !== accountId)
    );
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'por_causar': { label: 'Por Causar', className: 'bg-orange-100 text-orange-800' },
      'por_pagar': { label: 'Por Pagar', className: 'bg-blue-100 text-blue-800' },
      'procesando': { label: 'Procesando', className: 'bg-yellow-100 text-yellow-800' },
      'descargado': { label: 'Descargado', className: 'bg-purple-100 text-purple-800' },
      'requiere_aprobacion': { label: 'Requiere Aprobación', className: 'bg-red-100 text-red-800' },
      'pagado': { label: 'Pagado', className: 'bg-green-100 text-green-800' },
      'rechazado': { label: 'Rechazado', className: 'bg-gray-100 text-gray-800' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['por_pagar'];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      'Urgente': { className: 'bg-red-500 text-white' },
      'Importante': { className: 'text-black', style: { backgroundColor: '#fbc33c' } },
      'Pendiente': { className: 'text-white', style: { backgroundColor: '#1f9c94' } }
    };
    
    const config = priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig['Pendiente'];
    return (
      <Badge 
        className={config.className} 
        style={config.style}
      >
        {priority}
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    const typeConfig = {
      'Normal': { className: 'bg-blue-500 text-white' },
      'Anticipo': { className: 'bg-purple-500 text-white' },
      'Recarga': { className: 'bg-orange-500 text-white' }
    };
    
    const config = typeConfig[type as keyof typeof typeConfig] || typeConfig['Normal'];
    return (
      <Badge className={config.className}>
        {type}
      </Badge>
    );
  };
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const canCreatePaymentOrder = userRole === 'ejecutor' && selectedAccounts.length > 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <CardTitle className="text-xl font-bold">Cuentas por Pagar</CardTitle>
          
          <div className="flex flex-wrap gap-2">
            {userRole === 'ejecutor' && onCreateAccount && (
              <Button 
                onClick={onCreateAccount}
                style={{ backgroundColor: '#1f9c94' }}
                className="text-white hover:opacity-90"
              >
                <Plus className="mr-2 h-4 w-4" />
                Nueva Cuenta
              </Button>
            )}
            
            {canCreatePaymentOrder && onCreatePaymentOrder && (
              <Button 
                onClick={() => onCreatePaymentOrder(selectedAccounts)}
                style={{ backgroundColor: '#fbc33c', color: 'black' }}
                className="hover:opacity-90"
              >
                Crear Orden ({selectedAccounts.length})
              </Button>
            )}
            
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por número, proveedor o descripción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-statuses">Todos los estados</SelectItem>
              <SelectItem value="por_causar">Por Causar</SelectItem>
              <SelectItem value="por_pagar">Por Pagar</SelectItem>
              <SelectItem value="procesando">Procesando</SelectItem>
              <SelectItem value="pagado">Pagado</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Prioridad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-priorities">Todas</SelectItem>
              <SelectItem value="Urgente">Urgente</SelectItem>
              <SelectItem value="Importante">Importante</SelectItem>
              <SelectItem value="Pendiente">Pendiente</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                {(userRole === 'ejecutor' || userRole === 'tesoreria') && (
                  <TableHead className="w-12">
                    <Checkbox 
                      checked={selectedAccounts.length === filteredAccounts.length && filteredAccounts.length > 0}
                      onCheckedChange={(checked) => handleSelectAll(!!checked)}
                    />
                  </TableHead>
                )}
                <TableHead>Número</TableHead>
                <TableHead>Proveedor</TableHead>
                <TableHead>Área</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Monto</TableHead>
                <TableHead>Vencimiento</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Prioridad</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Recurrente</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAccounts.map((account) => {
                const supplier = suppliers.find(s => s.id === account.supplierId);
                const area = expenseAreas.find(a => a.id === account.expenseAreaId);
                const isSelected = selectedAccounts.includes(account.id);
                const isOverdue = new Date(account.dueDate) < new Date();
                
                return (
                  <TableRow 
                    key={account.id}
                    className={cn(
                      "hover:bg-gray-50 transition-colors",
                      isSelected && "bg-blue-50",
                      isOverdue && "bg-red-50"
                    )}
                  >
                    {(userRole === 'ejecutor' || userRole === 'tesoreria') && (
                      <TableCell>
                        <Checkbox 
                          checked={isSelected}
                          onCheckedChange={(checked) => handleSelectAccount(account.id, !!checked)}
                        />
                      </TableCell>
                    )}
                    
                    <TableCell className="font-mono text-sm">
                      {account.invoiceNumber}
                      {isOverdue && (
                        <div className="text-red-500 text-xs">Vencido</div>
                      )}
                    </TableCell>
                    
                    <TableCell>
                      <div>
                        <div className="font-medium">{supplier?.name}</div>
                        <div className="text-sm text-gray-500">{supplier?.nit}</div>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <div className="text-sm font-medium">{area?.name}</div>
                    </TableCell>
                    
                    <TableCell className="max-w-xs">
                      <div className="truncate" title={account.description}>
                        {account.description}
                      </div>
                    </TableCell>
                    
                    <TableCell className="font-semibold">
                      {formatCurrency(account.amount)}
                    </TableCell>
                    
                    <TableCell>
                      <div className={cn(
                        "text-sm",
                        isOverdue ? "text-red-600 font-semibold" : "text-gray-600"
                      )}>
                        {new Date(account.dueDate).toLocaleDateString('es-CO')}
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      {getStatusBadge(account.status)}
                    </TableCell>
                    
                    <TableCell>
                      {getPriorityBadge(account.priority)}
                    </TableCell>
                    
                    <TableCell>
                      {getTypeBadge(account.type)}
                    </TableCell>
                    
                    <TableCell>
                      {account.isRecurring ? (
                        <Badge className="bg-indigo-500 text-white text-xs">
                          {account.recurrencePeriod === 'semanal' ? 'Semanal' : 'Mensual'}
                        </Badge>
                      ) : (
                        <span className="text-gray-400 text-xs">No</span>
                      )}
                    </TableCell>
                    
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver Detalles
                          </DropdownMenuItem>
                          {userRole === 'ejecutor' && (
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Editar
                            </DropdownMenuItem>
                          )}
                          {(userRole === 'contabilidad' || userRole === 'tesoreria') && (
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Procesar
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          
          {filteredAccounts.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <div className="text-lg font-medium">No se encontraron cuentas</div>
              <div className="text-sm">Ajusta los filtros o crea una nueva cuenta</div>
            </div>
          )}
        </div>

        {selectedAccounts.length > 0 && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {selectedAccounts.length} cuenta(s) seleccionada(s)
              </span>
              <div className="flex gap-2">
                {canCreatePaymentOrder && onCreatePaymentOrder && (
                  <Button 
                    size="sm"
                    onClick={() => onCreatePaymentOrder(selectedAccounts)}
                    style={{ backgroundColor: '#fbc33c', color: 'black' }}
                    className="hover:opacity-90"
                  >
                    Crear Orden de Pago
                  </Button>
                )}
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setSelectedAccounts([])}
                >
                  Limpiar Selección
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}