'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { GlassCard } from '@/components/ui/glass-card';
import { ShieldAlert, Zap, Users, Clock, Activity, Power, Loader2, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useClassroomState, useAttendance } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';

export default function AdminOverview() {
  const { state, loading: stateLoading, error: stateError } = useClassroomState();
  const { records, loading: logsLoading } = useAttendance(5);
  const [updating, setUpdating] = useState(false);
  const [heartbeatStatus, setHeartbeatStatus] = useState<'healthy' | 'warning'>('healthy');

  // Heartbeat Logic
  useEffect(() => {
    if (!state?.last_updated) return;

    const checkHeartbeat = () => {
      const lastUpdate = new Date(state.last_updated).getTime();
      const now = new Date().getTime();
      const diffSeconds = (now - lastUpdate) / 1000;
      
      setHeartbeatStatus(diffSeconds > 60 ? 'warning' : 'healthy');
    };

    const interval = setInterval(checkHeartbeat, 5000);
    checkHeartbeat(); // Initial check

    return () => clearInterval(interval);
  }, [state?.last_updated]);

  const toggleOverride = async () => {
    if (!state) return;
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('classroom_state')
        .update({ manual_override: !state.manual_override })
        .eq('id', state.id); // Assuming 'id' is the primary key

      if (error) throw error;
    } catch (err: unknown) {
      alert(`Error updating override: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setUpdating(false);
    }
  };

  const metrics = [
    { label: 'Live Occupancy', value: state ? `${state.student_count}` : '--', icon: Users, color: 'text-blue-400' },
    { label: 'Power Status', value: state?.power_status ? 'ON' : 'OFF', icon: Zap, color: state?.power_status ? 'text-emerald-400' : 'text-slate-500' },
    { label: 'Manual Override', value: state?.manual_override ? 'ACTIVE' : 'AUTO', icon: ShieldAlert, color: state?.manual_override ? 'text-rose-400' : 'text-slate-500' },
    { label: 'Active Sessions', value: '2 Today', icon: Clock, color: 'text-purple-400' },
  ];

  const [barHeights] = useState<number[]>([
    45, 72, 38, 91, 56, 84, 29, 63, 77, 51, 88, 42, 69, 31, 95, 48, 73, 59, 82, 36
  ]);

  if (stateLoading) {
    return (
      <DashboardLayout role="admin">
        <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-50">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
          <p className="text-slate-400 font-medium animate-pulse">Syncing with Supabase Cloud...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (stateError) {
    return (
      <DashboardLayout role="admin">
        <div className="h-full flex flex-col items-center justify-center space-y-4 p-8">
           <AlertTriangle className="w-16 h-16 text-rose-500" />
           <div className="text-center">
             <h3 className="text-xl font-bold text-white">Connection Error</h3>
             <p className="text-slate-400 max-w-md mx-auto mt-2">{stateError}</p>
           </div>
           <Button onClick={() => window.location.reload()} className="mt-4">Try Again</Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Top Section - Override & Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard className={cn(
            "lg:col-span-2 flex flex-col md:flex-row items-center gap-8 border-white/5 transition-colors duration-500",
            state?.manual_override ? "bg-rose-600/5 border-rose-500/20" : "bg-blue-600/5"
          )}>
            <div className={cn(
              "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500",
              state?.manual_override 
                ? "bg-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.4)] animate-pulse" 
                : state?.power_status ? "bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.4)]" : "bg-slate-700"
            )}>
              <Power className="w-10 h-10 text-white" />
            </div>
            
            <div className="flex-1 text-center md:text-left space-y-2">
              <h2 className="text-2xl font-bold text-white">Master Power Command</h2>
              <p className="text-slate-400 text-sm">
                {state?.manual_override 
                  ? "SYSTEM OVERRIDDEN: Power is currently forced regardless of occupancy." 
                  : "SYSTEM AUTOMATED: Power logic is controlled by occupancy and timetable."}
              </p>
              <div className="pt-2">
                <Button 
                  variant={state?.manual_override ? 'secondary' : 'danger'}
                  onClick={toggleOverride}
                  disabled={updating}
                  className="px-8"
                >
                  {updating ? "Syncing..." : state?.manual_override ? "Restore Automation" : "Engage Manual Override"}
                </Button>
              </div>
            </div>
          </GlassCard>

          <GlassCard className={cn(
            "flex flex-col justify-between transition-colors duration-500",
            heartbeatStatus === 'warning' ? "bg-rose-600/5 border-rose-500/20" : "bg-emerald-500/5 border-emerald-500/10"
          )}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-widest text-center">Hardware Pulse</span>
              <Activity className={cn("w-4 h-4", heartbeatStatus === 'healthy' ? "text-emerald-400" : "text-rose-500")} />
            </div>
            <div className="py-4">
              <div className={cn("text-4xl font-black transition-colors", heartbeatStatus === 'healthy' ? "text-white" : "text-rose-400")}>
                {heartbeatStatus === 'healthy' ? "ONLINE" : "OFFLINE"}
              </div>
              <div className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-wider">
                 {state?.last_updated ? `Last Ping: ${new Date(state.last_updated).toLocaleTimeString()}` : 'No Signal Recorded'}
              </div>
            </div>
            <div className="flex gap-1 h-8 items-end">
              {barHeights.map((h, i) => (
                <div 
                  key={i} 
                  className={cn("flex-1 rounded-t-sm transition-all duration-1000", heartbeatStatus === 'healthy' ? "bg-emerald-500/40" : "bg-rose-500/40")}
                  style={{ height: `${h}%` }} 
                />
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m, i) => (
            <GlassCard key={i} hoverable className="group">
              <div className="flex items-start justify-between">
                <div className={cn("p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors", m.color)}>
                  <m.icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4">
                <div className="text-2xl font-bold text-white tracking-tight">{m.value}</div>
                <div className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wider">{m.label}</div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* System Activity Table (Live) */}
        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-blue-400" />
              Live RFID Logs
            </h3>
            {logsLoading && <Loader2 className="w-4 h-4 animate-spin text-slate-500" />}
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-widest">
                  <th className="pb-4 px-2">Student / UID</th>
                  <th className="pb-4 px-2">Action</th>
                  <th className="pb-4 px-2">Time</th>
                  <th className="pb-4 px-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {records.length > 0 ? records.map((log, i) => (
                  <tr key={log.id || i} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 px-2">
                      <div className="font-semibold text-white">{log.name || 'Unknown'}</div>
                      <div className="text-[10px] text-slate-500 font-mono tracking-tighter">{log.uid || log.roll_no || '---'}</div>
                    </td>
                    <td className="py-4 px-2">
                      <span className={cn(
                        "text-[10px] px-2 py-0.5 rounded-full font-bold",
                        log.status === 'IN' ? "bg-emerald-500/10 text-emerald-400" : "bg-blue-500/10 text-blue-400"
                      )}>{log.status}</span>
                    </td>
                    <td className="py-4 px-2 text-sm text-slate-400 font-mono">
                       {new Date(log.time).toLocaleTimeString()}
                    </td>
                    <td className="py-4 px-2">
                      <div className="text-xs font-medium text-emerald-400">Verified</div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-slate-500 text-sm italic">
                      No RFID scans recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
