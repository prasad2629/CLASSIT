'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Download, 
  Play, 
  Megaphone,
  ChevronRight,
  TrendingUp,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useClassroomState } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';

export default function StaffOverview() {
  const { state, loading: stateLoading } = useClassroomState();
  const [updating, setUpdating] = useState(false);

  const startSession = async () => {
    if (!state) return;
    setUpdating(true);
    try {
      // Logic for "Start Session Early" usually involves overriding timetable or manual toggle
      const { error } = await supabase
        .from('classroom_state')
        .update({ manual_override: true })
        .eq('id', state.id);
      
      if (error) throw error;
    } catch (err: unknown) {
      alert(`Error starting session: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setUpdating(false);
    }
  };

  const endSession = async () => {
    if (!state) return;
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('classroom_state')
        .update({ manual_override: false })
        .eq('id', state.id);
      
      if (error) throw error;
    } catch (err: unknown) {
      alert(`Error ending session: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setUpdating(false);
    }
  };

  if (stateLoading) {
    return (
      <DashboardLayout role="staff">
        <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-50">
          <Loader2 className="w-12 h-12 animate-spin text-emerald-500" />
          <p className="text-slate-400 font-medium animate-pulse">Initializing faculty room sync...</p>
        </div>
      </DashboardLayout>
    );
  }

  // Calculate density (assuming capacity of 40)
  const capacity = 40;
  const densityPercentage = state ? Math.min(Math.round((state.student_count / capacity) * 100), 100) : 0;
  const strokeDashoffset = 440 - (440 * densityPercentage) / 100;

  return (
    <DashboardLayout role="staff">
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Faculty Portal</h2>
            <p className="text-slate-500">Manage academic sessions and student analytics.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" className="gap-2">
              <Download className="w-4 h-4" />
              Export Today&apos;s Attendance
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Controls */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Class Logic */}
            <GlassCard className="relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                  <Calendar className="w-32 h-32 text-emerald-400" />
               </div>
               
               <div className="relative z-10 space-y-6">
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">
                       {state?.manual_override ? "SESSION OVERRIDDEN" : "UPCOMING SESSION"}
                    </span>
                 </div>

                 <div className="space-y-1">
                    <h3 className="text-2xl font-black text-white">IOT System Design (Lab)</h3>
                    <p className="text-slate-400 font-medium">09:00 AM — 12:00 PM | <span className="text-emerald-400/80">Batch ECE-B</span></p>
                 </div>

                 <div className="flex items-center gap-4 pt-2">
                    <Button 
                      onClick={state?.manual_override ? endSession : startSession}
                      disabled={updating}
                      className={cn(
                        "gap-2 px-8 py-6 rounded-2xl text-lg transition-all shadow-2xl",
                        state?.manual_override ? "bg-rose-500 hover:bg-rose-600 shadow-rose-500/20" : "bg-blue-600 shadow-blue-500/20"
                      )}
                    >
                      {updating ? <Loader2 className="animate-spin" /> : state?.manual_override ? "End Session Now" : "Start Session Early"}
                      {!updating && <Play className={cn("w-5 h-5", state?.manual_override && "animate-spin")} />}
                    </Button>
                    <p className="text-xs text-slate-500 max-w-[150px] leading-snug">
                       Manual trigger bypasses timetable and forces Automation ON.
                    </p>
                 </div>
               </div>
            </GlassCard>

            {/* Timetable Management Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Weekly Timetable</h4>
                <Button variant="ghost" size="sm" className="text-xs text-blue-400">Manage All</Button>
              </div>
              
              <div className="grid grid-cols-1 gap-3">
                {[
                  { subject: "Embedded Systems", time: "12:00-13:00", day: "Mon", status: "Next" },
                  { subject: "Sensor Technology", time: "14:00-15:30", day: "Mon", status: "Delayed" },
                  { subject: "Network Security", time: "10:00-11:30", day: "Tue", status: "Normal" },
                ].map((item, i) => (
                  <GlassCard key={i} className="py-4 px-6 flex items-center justify-between border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 flex flex-col items-center justify-center border border-white/10">
                        <span className="text-[10px] font-bold text-slate-500 leading-none">{item.day}</span>
                        <span className="text-xs font-black text-white leading-none mt-1">{item.time.split('-')[0]}</span>
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">{item.subject}</div>
                        <div className="text-xs text-slate-500">{item.time}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                        item.status === 'Next' ? "bg-emerald-500/10 text-emerald-400" : "bg-white/5 text-slate-500"
                      )}>{item.status}</div>
                      <ChevronRight className="w-4 h-4 text-slate-700" />
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Status & Announcements */}
          <div className="space-y-8">
            {/* Live Density Gauge */}
            <GlassCard className="flex flex-col items-center text-center p-8 space-y-4">
              <div className="flex items-center justify-between w-full mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Live Room Density</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-900"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray="440"
                    strokeDashoffset={strokeDashoffset}
                    className="text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-1000"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-white">{densityPercentage}%</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Capacity</span>
                </div>
              </div>
              
              <div className="text-sm text-slate-400 font-medium">
                <span className="text-white font-bold">{state?.student_count || 0} students</span> currently in room.
              </div>
            </GlassCard>

            {/* Announcements */}
            <GlassCard className="bg-emerald-600/5 border-emerald-500/10">
              <div className="flex items-center gap-2 mb-4">
                <Megaphone className="w-4 h-4 text-emerald-400" />
                <h4 className="text-sm font-bold text-white uppercase tracking-widest">Announcements</h4>
              </div>
              
              <div className="space-y-4">
                <textarea 
                  placeholder="Post a note to students..."
                  className="w-full h-24 bg-slate-950/50 border border-slate-700/50 rounded-xl p-3 text-sm text-white placeholder:text-slate-600 focus:ring-1 focus:ring-emerald-500 outline-none transition-all resize-none"
                />
                <Button variant="secondary" className="w-full">Broadcast Update</Button>
              </div>

              <div className="mt-6 space-y-3">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                   <p className="text-xs text-white">Lab session shifted to 11th April due to local exams.</p>
                   <p className="text-[10px] text-slate-500 mt-1">2 hours ago</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
