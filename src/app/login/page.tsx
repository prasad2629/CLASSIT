'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { ShieldAlert, Users, GraduationCap, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<'admin' | 'staff' | 'student' | null>(null);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam && ['admin', 'staff', 'student'].includes(roleParam)) {
      setRole(roleParam as 'admin' | 'staff' | 'student');
    }
  }, [searchParams]);

  useEffect(() => {
    // Check if user is already logged in
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        // Automatically redirect if already signed in
        window.location.href = '/staff'; 
      }
    };
    checkSession();
  }, []);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate auth delay - using window.location.href ensures a hard reload 
    // which fixes the "frozen" state often caused by Next.js client router cache on auth boundaries.
    setTimeout(() => {
      setLoading(false);
      // Redirect based on role
      if (role === 'admin') window.location.href = '/admin';
      else if (role === 'staff') window.location.href = '/staff';
      else window.location.href = '/student';
    }, 1000);
  };

  const roles = [
    { id: 'admin', label: 'Admin', icon: ShieldAlert, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { id: 'staff', label: 'Staff', icon: Users, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { id: 'student', label: 'Student', icon: GraduationCap, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard className="space-y-8 bg-slate-900/40 border-slate-700/50">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
            <p className="text-slate-400">Sign in to your classroom portal</p>
          </div>

          {!role ? (
            <div className="space-y-4">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-widest text-center">Select your role</p>
              <div className="grid grid-cols-1 gap-3">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id as 'admin' | 'staff' | 'student')}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-left group"
                  >
                    <div className={`p-2 rounded-lg ${r.bg}`}>
                      <r.icon className={`w-6 h-6 ${r.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-white">{r.label}</div>
                      <div className="text-xs text-slate-500">Access your dashboard</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <motion.form 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleLogin} 
              className="space-y-6"
            >
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 mb-6">
                <div className={`p-2 rounded-lg ${roles.find(r => r.id === role)?.bg}`}>
                  {React.createElement(roles.find(r => r.id === role)!.icon, { className: `w-5 h-5 ${roles.find(r => r.id === role)?.color}` })}
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Logging in as</div>
                  <div className="text-sm font-semibold text-white capitalize">{role}</div>
                </div>
                <button 
                  type="button" 
                  onClick={() => setRole(null)}
                  className="ml-auto text-xs text-blue-400 hover:underline"
                >
                  Change
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@university.edu"
                      className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all text-white placeholder:text-slate-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all text-white placeholder:text-slate-600"
                    />
                  </div>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full py-4 rounded-xl text-lg relative overflow-hidden group"
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </motion.form>
          )}

          <div className="pt-4 text-center">
            <p className="text-xs text-slate-600">
              By signing in, you agree to our Terms of Protocol.
            </p>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-slate-950 relative overflow-hidden">
      {/* Dynamic Glows */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full animate-pulse" />
      </div>
      
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
