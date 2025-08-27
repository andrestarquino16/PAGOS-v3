'use client';
import './globals.css';
import { Inter } from 'next/font/google';
import { AuthProvider, useAuth } from '@/src/lib/hooks/useAuth';
import { Header } from '@/src/components/layout/Header';
import { LoginForm } from '@/src/components/auth/LoginForm';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

function AppContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: '#1f9c94' }}></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
      <Toaster />
    </div>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <title>Sistema de Órdenes de Pago</title>
        <meta name="description" content="Plataforma de gestión de órdenes de pago empresarial" />
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <AppContent>{children}</AppContent>
        </AuthProvider>
      </body>
    </html>
  );
}