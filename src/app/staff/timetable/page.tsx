'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { GlassCard } from '@/components/ui/glass-card';
import { Calendar, Plus, Clock, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTimetable } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';

export default function TimetableManager() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { sessions, loading: timetableLoading, error: timetableError } = useTimetable();

  const [formData, setFormData] = useState({
    subject: '',
    room: '',
    day: 'Monday',
    start_time: '',
    end_time: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const { error } = await supabase.from('timetable').insert([formData]);
      
      if (error) throw error;
      
      setIsModalOpen(false);
      setFormData({ subject: '', room: '', day: 'Monday', start_time: '', end_time: '' });
    } catch (error: any) {
      console.error('Error inserting session:', error);
      setSubmitError(error.message || 'Failed to insert session');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout role="staff">
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Timetable Manager</h2>
            <p className="text-slate-500">Schedule and edit classroom sessions for smart automation.</p>
          </div>
          <Button className="gap-2" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Add New Session
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((dayFull) => {
             const dayShort = dayFull.substring(0, 3);
             const daySessions = sessions.filter(s => s.day === dayFull);

             return (
               <GlassCard key={dayShort} className="p-4 flex flex-col items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">{dayShort}</span>
                  <div className="space-y-2 w-full">
                     {daySessions.length > 0 ? (
                       daySessions.map((session, idx) => (
                         <div key={idx} className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-center mb-2">
                            <div className="text-[10px] font-bold text-blue-400 capitalize">{session.subject}</div>
                            <div className="text-[8px] text-slate-500 mt-0.5">{session.start_time.slice(0, 5)} - {session.end_time.slice(0, 5)}</div>
                         </div>
                       ))
                     ) : (
                       <div className="h-12 border border-dashed border-white/5 rounded-lg flex items-center justify-center">
                          <span className="text-[8px] text-slate-700 uppercase">Empty</span>
                       </div>
                     )}
                  </div>
               </GlassCard>
             );
          })}
        </div>

        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
               <Calendar className="w-5 h-5 text-emerald-400" />
               <h3 className="text-lg font-bold text-white uppercase tracking-tight">Active Schedule</h3>
            </div>
            {timetableLoading && <Loader2 className="w-5 h-5 animate-spin text-slate-400" />}
          </div>
          
          {timetableError && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm mb-4">
              Error loading timetable: {timetableError}
            </div>
          )}

          <div className="space-y-4">
            {sessions.length > 0 ? sessions.map((item, i) => (
              <div key={item.id || i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl">
                    <Clock className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{item.subject}</h4>
                    <p className="text-xs text-slate-500">{item.day} | {item.start_time.slice(0, 5)} - {item.end_time.slice(0, 5)}</p>
                  </div>
                </div>
                <div className="text-right">
                   <div className="text-xs font-bold text-white/50">{item.room}</div>
                   <Button variant="ghost" size="sm" className="mt-1 text-[10px] h-7 px-2">Edit</Button>
                </div>
              </div>
            )) : !timetableLoading && (
              <div className="text-center py-8 text-slate-500 text-sm italic">
                No sessions scheduled yet.
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Midnight Emerald Glassmorphism Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          />
          
          <div className="relative w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-emerald-500/20 rounded-2xl shadow-[0_0_40px_rgba(16,185,129,0.1)] p-6 md:p-8 animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-bold text-white mb-2">Add New Session</h3>
            <p className="text-sm text-slate-400 mb-6">Schedule a new live class or lab session.</p>

            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Subject</label>
                <input 
                  required
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="e.g. IoT System Design"
                  className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm text-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Room / Lab</label>
                <input 
                  required
                  name="room"
                  value={formData.room}
                  onChange={handleInputChange}
                  placeholder="e.g. Lab 102"
                  className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm text-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Day</label>
                <select 
                  name="day"
                  value={formData.day}
                  onChange={handleInputChange}
                  className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm text-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all appearance-none"
                >
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                    <option key={d} value={d} className="bg-slate-900">{d}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Start Time</label>
                  <input 
                    required
                    type="time"
                    name="start_time"
                    value={formData.start_time}
                    onChange={handleInputChange}
                    className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm text-white color-scheme-dark focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">End Time</label>
                  <input 
                    required
                    type="time"
                    name="end_time"
                    value={formData.end_time}
                    onChange={handleInputChange}
                    className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm text-white color-scheme-dark focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>

              {submitError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-400 text-xs text-center font-medium">
                  {submitError}
                </div>
              )}

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white border-0 shadow-[0_0_20px_rgba(16,185,129,0.3)] gap-2 py-6 rounded-xl transition-all"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
                {isSubmitting ? 'Saving Session...' : 'Save Session to Schedule'}
              </Button>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
