'use client';

import React from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { GlassCard } from '@/components/ui/glass-card';
import { useAttendance } from '@/lib/hooks';
import { ShieldAlert, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function AdminLogs() {
  const { records, loading } = useAttendance(50); // Fetch more for logs view

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">System Logs</h2>
            <p className="text-slate-500">Comprehensive RFID scan history and system events.</p>
          </div>
          <Button variant="secondary" className="gap-2">
            <Download className="w-4 h-4" />
            Export Raw Logs (.csv)
          </Button>
        </div>

        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-blue-400" />
              RFID Transaction History
            </h3>
            {loading && <Loader2 className="w-4 h-4 animate-spin text-slate-500" />}
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-widest">
                  <th className="pb-4 px-2">Timestamp</th>
                  <th className="pb-4 px-2">User / Identity</th>
                  <th className="pb-4 px-2">UID</th>
                  <th className="pb-4 px-2">Action</th>
                  <th className="pb-4 px-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {records.length > 0 ? records.map((log, i) => (
                  <tr key={log.id || i} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 px-2 text-sm text-slate-400 font-mono">
                       {new Date(log.time).toLocaleString()}
                    </td>
                    <td className="py-4 px-2 font-semibold text-white">
                      {log.name || 'Unknown Identification'}
                    </td>
                    <td className="py-4 px-2 text-xs text-slate-500 font-mono tracking-tighter">
                      {log.uid || '---'}
                    </td>
                    <td className="py-4 px-2 text-xs">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full font-bold",
                        log.status === 'IN' ? "bg-emerald-500/10 text-emerald-400" : "bg-blue-500/10 text-blue-400"
                      )}>{log.status}</span>
                    </td>
                    <td className="py-4 px-2">
                      <div className="text-xs font-medium text-emerald-400">Verified ✅</div>
                    </td>
                  </tr>
                )) : !loading && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500 text-sm italic">
                      No logs found in the selected period.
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
