'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
  Users, 
  GraduationCap, 
  LayoutDashboard, 
  Activity, 
  LogOut, 
  Zap,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LivePowerStatus } from '@/components/ui/live-power-status';

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  label: string;
  active?: boolean;
}

const SidebarItem = ({ href, icon: Icon, label, active }: SidebarItemProps) => (
  <Link href={href}>
    <div className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-blue-600/10 text-blue-400 border border-blue-500/20" 
        : "text-slate-400 hover:text-white hover:bg-white/5"
    )}>
      <Icon className={cn("w-5 h-5", active ? "text-blue-400" : "group-hover:text-white")} />
      <span className="font-medium">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />}
    </div>
  </Link>
);

export default function DashboardLayout({
  children,
  role = 'admin'
}: {
  children: React.ReactNode;
  role?: 'admin' | 'staff' | 'student';
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleSignOut = async () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch(e) {}
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  type NavItem = { href: string; icon: React.ElementType; label: string };

  const adminNav: NavItem[] = [
    { href: '/admin', icon: LayoutDashboard, label: 'Overview' },
    { href: '/admin/users', icon: Users, label: 'User Management' },
    { href: '/admin/logs', icon: Activity, label: 'System Logs' },
  ];

  const staffNav: NavItem[] = [
    { href: '/staff', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/staff/timetable', icon: Users, label: 'Timetable' },
    { href: '/staff/attendance', icon: Activity, label: 'Attendance' },
  ];

  const studentNav: NavItem[] = [
    { href: '/student', icon: GraduationCap, label: 'My Status' },
  ];

  const navItems: NavItem[] = role === 'admin' ? adminNav : role === 'staff' ? staffNav : studentNav;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-72 flex-col bg-slate-900/40 border-r border-white/5 backdrop-blur-xl shrink-0">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">CLASS<span className="text-blue-500">IT</span></span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-widest text-slate-600 px-4 mb-2">Main Navigation</div>
          {navItems.map((item) => (
            <SidebarItem 
              key={item.href} 
              {...item} 
              active={pathname === item.href} 
            />
          ))}
        </nav>

        <div className="p-6">
          <div className="bg-white/5 border border-white/5 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
              <span className="text-xs font-semibold text-emerald-400">HARDWARE ONLINE</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-wider">ESP32 Last Ping: Just Now</p>
          </div>
          
          <Button 
            variant="ghost" 
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-rose-400 hover:bg-rose-400/5 hover:border-rose-400/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent">
        {/* Header - Mobile & Desktop */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-6 md:px-10 backdrop-blur-sm sticky top-0 z-40">
          <div className="flex items-center gap-4 lg:hidden">
             <button onClick={() => setIsMobileMenuOpen(true)}>
               <Menu className="w-6 h-6 text-white" />
             </button>
             <Zap className="w-6 h-6 text-blue-500" />
          </div>

          <div className="hidden md:flex flex-col">
            <h1 className="text-lg font-bold text-white tracking-tight capitalize">{role} Dashboard</h1>
            <p className="text-xs text-slate-500 font-medium">Monitoring Smart Classroom V2.0</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-xs font-semibold text-slate-400">v2.4.0 Stable</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-sm font-bold border-2 border-slate-900 ring-1 ring-white/10">
              {role[0].toUpperCase()}
            </div>
          </div>
        </header>

        {/* Dash Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          {(role === 'staff' || role === 'admin') && <LivePowerStatus />}
          {children}
        </div>
      </main>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="absolute top-0 left-0 bottom-0 w-64 bg-slate-950 border-r border-white/10 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <Zap className="w-8 h-8 text-blue-500" />
              <button onClick={() => setIsMobileMenuOpen(false)}><X className="w-6 h-6 text-white" /></button>
            </div>
            <nav className="flex-1 space-y-2">
              {navItems.map((item) => (
                <SidebarItem key={item.href} {...item} active={pathname === item.href} />
              ))}
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}
