'use client';

import React from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { GlassCard } from '@/components/ui/glass-card';
import { Users, Search, UserPlus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UserManagement() {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">User Management</h2>
            <p className="text-slate-500">Manage institutional roles and access control.</p>
          </div>
          <Button className="gap-2">
            <UserPlus className="w-4 h-4" />
            Add New User
          </Button>
        </div>

        <GlassCard>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                placeholder="Search by name, email or roll number..."
                className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
            <Button variant="ghost" className="gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 text-xs font-bold uppercase tracking-widest">
                  <th className="pb-4 px-2">Identified User</th>
                  <th className="pb-4 px-2">Role</th>
                  <th className="pb-4 px-2">Status</th>
                  <th className="pb-4 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { name: "Banu Prasad", email: "banu@university.edu", role: "Student", status: "Active" },
                  { name: "Rahul Kumar", email: "rahul@faculty.edu", role: "Staff", status: "Active" },
                  { name: "Admin Master", email: "admin@autoclass.io", role: "Admin", status: "Active" },
                ].map((user, i) => (
                  <tr key={i} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 px-2">
                      <div className="font-semibold text-white">{user.name}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </td>
                    <td className="py-4 px-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-tighter">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        <span className="text-xs font-medium text-slate-300">{user.status}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-right">
                      <Button variant="ghost" size="sm" className="text-xs">Edit</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
