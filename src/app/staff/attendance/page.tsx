'use client';

import React from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { GlassCard } from '@/components/ui/glass-card';
import { useAttendance } from '@/lib/hooks';
import { Users, FileSpreadsheet, Loader2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function StaffAttendance() {
  const { records, studentsMap, loading } = useAttendance(50);

  return (
    <DashboardLayout role="staff">
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Attendance Records</h2>
            <p className="text-slate-500">Track and export student attendance data for your sessions.</p>
          </div>
          <Button variant="secondary" className="gap-2">
            <FileSpreadsheet className="w-4 h-4" />
            Generate Report (.xlsx)
          </Button>
        </div>

        <GlassCard>
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                placeholder="Search students in your sessions..."
                className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mb-4 px-2">
             <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                Latest Scan Sessions
             </h3>
             {loading && <Loader2 className="w-3 h-3 animate-spin text-slate-500" />}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-widest">
                  <th className="pb-4 px-2">Student Name</th>
                  <th className="pb-4 px-2">Roll No</th>
                  <th className="pb-4 px-2">Last Scan</th>
                  <th className="pb-4 px-2">Session</th>
                  <th className="pb-4 px-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {records.length > 0 ? records.map((log: any, i) => {
                  // The hardware might send 'rfid_uid' or 'uid'
                  const rawUid = log.rfid_uid || log.uid;
                  const studentInfo = rawUid ? studentsMap[rawUid.trim()] : null;
                  return (
                  <tr key={log.id || i} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 px-2 font-bold text-white">
                      {studentInfo?.name || 'Anonymous Scan'}
                    </td>
                    <td className="py-4 px-2 text-xs text-slate-500 font-mono">
                      {studentInfo?.roll_no || 'ST-404'}
                    </td>
                    <td className="py-4 px-2 text-sm text-slate-400">
                       {new Date(log.time).toLocaleTimeString()}
                    </td>
                    <td className="py-4 px-2 text-[10px] font-bold text-blue-400 uppercase">
                       IOT System Design
                    </td>
                    <td className="py-4 px-2">
                      <span className={cn(
                        "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                        log.status === 'IN' ? "bg-emerald-500/10 text-emerald-400" : "bg-blue-500/10 text-blue-400"
                      )}>{log.status}</span>
                    </td>
                  </tr>
                )}) : !loading && (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-600 text-sm italic">
                         No student logs recorded in the last 24 hours.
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
