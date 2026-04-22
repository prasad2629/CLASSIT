'use client';

import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { GlassCard } from '@/components/ui/glass-card';
import { 
  GraduationCap, 
  History, 
  MapPin, 
  Bell, 
  CheckCircle2,
  Clock,
  QrCode,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useClassroomState, useAttendance } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';

export default function StudentOverview() {
  const { state, loading: stateLoading } = useClassroomState();
  const [userEmail, setUserEmail] = useState<string | undefined>(undefined);
  const { records, loading: logsLoading } = useAttendance(10, userEmail);

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        setUserEmail(user.email);
      }
    }
    getUser();
  }, []);

  if (stateLoading) {
    return (
      <DashboardLayout role="student">
        <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-50">
          <Loader2 className="w-12 h-12 animate-spin text-purple-500" />
          <p className="text-slate-400 font-medium animate-pulse">Fetching your records...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="student">
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto">
        
        {/* Top Hero Section - Personal Card & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Digital Identity Card */}
           <GlassCard className="relative overflow-hidden bg-gradient-to-br from-indigo-600/20 to-blue-600/20 border-white/20 h-full flex flex-col justify-between p-8 group">
              <div className="flex justify-between items-start">
                 <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
                    <GraduationCap className="w-8 h-8 text-white" />
                 </div>
                 <div className="text-right">
                    <div className="text-[10px] font-black tracking-widest text-blue-400 uppercase">Class-IT Digital ID</div>
                    <div className="text-sm font-mono text-white/60">#ST-2024-001</div>
                 </div>
              </div>

              <div className="mt-8 space-y-1">
                 <h2 className="text-3xl font-black text-white tracking-wide">Banu Prasad</h2>
                 <p className="text-white/60 font-medium uppercase tracking-tighter text-sm">Bachelor of Technology (ECE)</p>
                 <p className="text-[10px] text-white/30 font-mono lowercase">{userEmail || 'syncing auth...'}</p>
              </div>

              <div className="mt-8 flex items-end justify-between">
                 <div className="space-y-2">
                    <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">RFID UID</div>
                    <div className="text-sm font-mono text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                       A1:B2:C3:D4
                    </div>
                 </div>
                 <div className="p-2 bg-white rounded-xl shadow-2xl group-hover:scale-110 transition-transform">
                    <QrCode className="w-12 h-12 text-black" />
                 </div>
              </div>
           </GlassCard>

           {/* Current Room Status & HERO Stats */}
           <div className="space-y-6">
              <GlassCard className="bg-white/5 border-white/5 flex items-center justify-between p-8 transition-colors duration-500">
                 <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Room Availability</p>
                    <h3 className="text-2xl font-bold text-white">
                       {state?.student_count && state.student_count > 0 ? "Occupied" : "Free Now"}
                    </h3>
                    <p className="text-sm text-slate-400">
                       {state?.student_count && state.student_count > 0 ? "Active session in progress" : "Room is open for self-study"}
                    </p>
                 </div>
                 <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center border-4",
                    state?.student_count && state.student_count > 0 ? "border-rose-500/20 text-rose-500" : "border-emerald-500/20 text-emerald-400"
                 )}>
                    <div className={cn(
                      "w-4 h-4 rounded-full animate-pulse",
                      state?.student_count && state.student_count > 0 ? "bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.6)]" : "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.6)]"
                    )} />
                 </div>
              </GlassCard>

              <div className="grid grid-cols-2 gap-6">
                 <GlassCard className="text-center py-6">
                    <div className="text-3xl font-black text-blue-400">85%</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase mt-1 tracking-widest">Avg Attendance</div>
                 </GlassCard>
                 <GlassCard className="text-center py-6">
                    <div className="text-3xl font-black text-emerald-400">{records.length}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase mt-1 tracking-widest">Total Scans</div>
                 </GlassCard>
              </div>
           </div>
        </div>

        {/* Scan History & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Left: Scan History */}
           <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2 px-2">
                 <History className="w-4 h-4 text-blue-400" />
                 <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Your Private Scans</h4>
              </div>
              
              <div className="space-y-3">
                 {logsLoading ? (
                    <div className="py-12 flex justify-center"><Loader2 className="w-6 h-6 animate-spin text-slate-600" /></div>
                 ) : records.length > 0 ? records.map((scan, i) => (
                    <GlassCard key={scan.id || i} className="py-4 px-6 flex items-center justify-between bg-white/[0.02] border-white/5 hover:bg-white/[0.04] transition-colors">
                       <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs border border-white/10",
                            scan.status === 'IN' ? "text-emerald-400 bg-emerald-500/10" : "text-blue-400 bg-blue-500/10"
                          )}>
                             {scan.status}
                          </div>
                          <div>
                             <div className="font-bold text-white text-sm">Main Laboratory</div>
                             <div className="text-[10px] text-slate-500 font-medium">
                                {new Date(scan.time).toLocaleDateString()} | {new Date(scan.time).toLocaleTimeString()}
                             </div>
                          </div>
                       </div>
                       <CheckCircle2 className="w-4 h-4 text-emerald-500/40" />
                    </GlassCard>
                 )) : (
                    <p className="py-12 text-center text-slate-500 text-sm italic">No scan records found for this identity.</p>
                 )}
              </div>
           </div>

           {/* Right: Active Alerts & Notifications */}
           <div className="space-y-6">
              <div className="flex items-center gap-2 px-2">
                 <Bell className="w-4 h-4 text-rose-400" />
                 <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Class Alerts</h4>
              </div>

              <div className="space-y-4">
                 <GlassCard className="bg-rose-500/5 border-rose-500/10 p-5 space-y-3">
                    <div className="flex items-center gap-2 text-rose-400">
                       <Clock className="w-4 h-4" />
                       <span className="text-xs font-bold uppercase tracking-widest">Live Alert</span>
                    </div>
                    <p className="text-sm text-white font-medium">Power optimization active.</p>
                    <p className="text-xs text-slate-500">Room is currently powered due to scheduled class and your presence.</p>
                 </GlassCard>

                 <GlassCard className="bg-blue-600/5 border-blue-500/10 p-5 space-y-3">
                    <div className="flex items-center gap-2 text-blue-400">
                       <MapPin className="w-4 h-4" />
                       <span className="text-xs font-bold uppercase tracking-widest">Venue Sync</span>
                    </div>
                    <p className="text-sm text-white font-medium">Auto-Class Tracking active.</p>
                 </GlassCard>
              </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
