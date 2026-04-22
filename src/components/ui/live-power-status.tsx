'use client';

import React, { useState } from 'react';
import { useClassroomState } from '@/lib/hooks';
import { supabase } from '@/lib/supabase';
import { Power, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GlassCard } from '@/components/ui/glass-card';

export function LivePowerStatus() {
  const { state, loading } = useClassroomState();
  const [updating, setUpdating] = useState(false);

  if (loading || !state) return null;

  const togglePower = async () => {
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('classroom_state')
        .update({ 
          power_status: !state.power_status 
        })
        .eq('id', state.id);

      if (error) throw error;
    } catch (err: unknown) {
      alert(`Error toggling power: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <GlassCard className="mb-8 flex flex-col md:flex-row items-center justify-between p-6 border-white/5 bg-slate-900/60 gap-4">
       <div className="flex items-center gap-6">
         <div className={cn(
           "w-12 h-12 flex items-center justify-center rounded-full transition-all duration-500 shrink-0",
           state.power_status ? "bg-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.6)]" : "bg-slate-700"
         )}>
           <Power className={cn("w-6 h-6 text-white", state.power_status && "animate-pulse")} />
         </div>
         <div>
           <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Live Feed</div>
           <div className={cn(
             "text-2xl font-black tracking-tight",
             state.power_status ? "text-emerald-400" : "text-slate-400"
           )}>
             {state.power_status ? "ROOM POWER: ACTIVE" : "ROOM POWER: STANDBY"}
           </div>
         </div>
       </div>

       <button 
         onClick={togglePower}
         disabled={updating}
         className={cn(
           "px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all w-full md:w-auto flex items-center justify-center",
           state.power_status ? "bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/20" : "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20",
           updating && "opacity-50 cursor-not-allowed"
         )}
       >
         {updating && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
         Manual Override
       </button>
    </GlassCard>
  );
}
