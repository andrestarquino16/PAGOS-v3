'use client';
import { useAuth } from '@/src/lib/hooks/useAuth';
import Dashboard from '@/app/dashboard/page';

export default function Home() {
  const { user } = useAuth();
  
  if (!user) {
    return null; // LoginForm will be shown by layout
  }

  return <Dashboard />;
}