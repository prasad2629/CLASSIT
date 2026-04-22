import Link from 'next/link';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { ShieldAlert, Users, GraduationCap, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-black overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full" />

      <div className="max-w-4xl w-full text-center space-y-8 relative z-10">
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-blue-500/20 rounded-2xl backdrop-blur-xl border border-blue-400/30 animate-pulse">
            <Zap className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-white to-emerald-400">
            Smart Classroom
          </span>
          <br />
          <span className="text-white/90">Controller</span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Intelligent power automation, real-time occupancy tracking, and seamless academic scheduling for modern institutions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <Link href="/login?role=admin" className="block transform transition-all hover:scale-105">
            <GlassCard className="flex flex-col items-center space-y-4 py-10 group bg-white/5 border-white/10">
              <div className="p-4 bg-blue-500/10 rounded-2xl group-hover:bg-blue-500/20 transition-colors border border-blue-500/20">
                <ShieldAlert className="w-8 h-8 text-blue-400" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white">Admin Master</h3>
                <p className="text-sm text-slate-500 mt-1">Kill-switches & Analytics</p>
              </div>
            </GlassCard>
          </Link>

          <Link href="/login?role=staff" className="block transform transition-all hover:scale-105">
            <GlassCard className="flex flex-col items-center space-y-4 py-10 group bg-white/5 border-white/10">
              <div className="p-4 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500/20 transition-colors border border-emerald-500/20">
                <Users className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white">Faculty Portal</h3>
                <p className="text-sm text-slate-500 mt-1">Timetables & Attendance</p>
              </div>
            </GlassCard>
          </Link>

          <Link href="/login?role=student" className="block transform transition-all hover:scale-105">
            <GlassCard className="flex flex-col items-center space-y-4 py-10 group bg-white/5 border-white/10">
              <div className="p-4 bg-purple-500/10 rounded-2xl group-hover:bg-purple-500/20 transition-colors border border-purple-500/20">
                <GraduationCap className="w-8 h-8 text-purple-400" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white">Student View</h3>
                <p className="text-sm text-slate-500 mt-1">Scan History & Alerts</p>
              </div>
            </GlassCard>
          </Link>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/login">
            <Button size="lg" className="rounded-full px-12 py-6 text-lg font-bold tracking-wide">
              Enter Dashboard
            </Button>
          </Link>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Hardware Active</span>
          </div>
        </div>
      </div>
    </main>
  );
}
