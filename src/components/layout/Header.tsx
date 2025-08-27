'use client';
import { useState } from 'react';
import { Bell, User, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/src/lib/hooks/useAuth';
import { mockNotifications } from '@/src/lib/data/mockData';
import { NotificationDropdown } from './NotificationDropdown';

export function Header() {
  const { user, logout } = useAuth();
  const [notifications] = useState(mockNotifications.filter(n => n.userId === user?.id));
  const unreadCount = notifications.filter(n => !n.read).length;

  const getRoleDisplayName = (role: string) => {
    const roleNames = {
      ejecutor: 'Ejecutor de Gasto',
      contabilidad: 'Contabilidad',
      tesoreria: 'Tesorería',
      gerencia: 'Gerencia'
    };
    return roleNames[role as keyof typeof roleNames] || role;
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Sistema de Órdenes de Pago
          </h1>
          {user && (
            <div className="text-sm text-gray-500">
              {getRoleDisplayName(user.role)}
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4">
          <NotificationDropdown 
            notifications={notifications} 
            unreadCount={unreadCount} 
          />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span className="hidden md:block">{user?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Configuración</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Cerrar Sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}