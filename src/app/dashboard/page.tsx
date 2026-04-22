'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function DashboardRedirect() {
  const router = useRouter();

  useEffect(() => {
    async function redirect() {
      const { data: { user } } = await supabase.auth.getUser();
      // For now, redirect to login if no user, or just to admin as default since we are in dev
      if (!user) {
        router.push('/login');
      } else {
        // Logic to check role would go here, but for now we push to admin
        router.push('/admin');
      }
    }
    redirect();
  }, [router]);

  return null;
}
