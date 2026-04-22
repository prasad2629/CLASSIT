import { useEffect, useState } from 'react';
import { supabase } from './supabase';

export interface ClassroomState {
  id: number;
  student_count: number;
  manual_override: boolean;
  power_status: boolean;
  last_updated: string;
}

export interface AttendanceRecord {
  id: string;
  name: string;
  roll_no: string;
  time: string;
  status: 'IN' | 'OUT';
  uid?: string;
}

export function useClassroomState() {
  const [state, setState] = useState<ClassroomState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchInitialState() {
      try {
        const { data, error: fetchError } = await supabase
          .from('classroom_state')
          .select('*')
          .single();

        if (fetchError) throw fetchError;
        if (mounted) {
          setState(data);
          setLoading(false);
        }
      } catch (err: unknown) {
        console.error('Supabase fetch error:', err);
        if (mounted) {
          setError(err instanceof Error ? err.message : String(err));
          setLoading(false);
        }
      }
    }

    fetchInitialState();

    // Ensure we start fresh and avoid the 'cannot add callbacks after subscribe' error in React Strict Mode
    supabase.getChannels().forEach((c) => {
      if (c.topic === 'realtime:classroom_state_updates') {
        supabase.removeChannel(c);
      }
    });

    const channel = supabase.channel('classroom_state_updates');
    
    channel.on(
      'postgres_changes',
      { event: 'UPDATE', schema: 'public', table: 'classroom_state' },
      (payload) => {
        if (mounted) {
          setState(payload.new as ClassroomState);
        }
      }
    );

    channel.subscribe();

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return { state, loading, error };
}

export function useAttendance(limit = 10, emailFilter?: string) {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [studentsMap, setStudentsMap] = useState<Record<string, { name: string; roll_no: string }>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchInitialAttendance() {
      try {
        setLoading(true);
        setError(null);

        // Fetch students to build a lookup map based on rfid_uid
        const { data: studentsData, error: studentsError } = await supabase
          .from('students')
          .select('*');

        const smap: Record<string, { name: string; roll_no: string }> = {};
        if (!studentsError && studentsData) {
          studentsData.forEach(s => {
            if (s.rfid_uid) {
              smap[s.rfid_uid] = { name: s.name, roll_no: s.roll_no };
            }
          });
          if (mounted) {
            setStudentsMap(smap);
          }
        }

        // Raw connection check: start simple
        const { data, error: fetchError } = await supabase
          .from('attendance')
          .select('*')
          .order('time', { ascending: false })
          .limit(limit);

        if (fetchError) {
          console.error('Full Error:', JSON.stringify(fetchError, null, 2));
          throw fetchError;
        }

        if (!data || data.length === 0) {
          console.warn('DEBUG: Supabase connected successfully, but the "attendance" table is currently empty.');
          if (mounted) {
            setRecords([]);
            setLoading(false);
          }
          return;
        }

        if (mounted) {
          // If we have data, we can apply filtering logic here if needed, 
          // but the user wants to confirm raw connection first.
          setRecords(data);
          setLoading(false);
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : JSON.stringify(err);
        console.error('Attendance fetch error:', msg);
        if (mounted) {
          setError(msg);
          setLoading(false);
        }
      }
    }

    fetchInitialAttendance();

    // Prevent duplicate channel conflicts in Strict Mode
    supabase.getChannels().forEach((c) => {
      if (c.topic === 'realtime:attendance_inserts') {
        supabase.removeChannel(c);
      }
    });

    const channel = supabase.channel('attendance_inserts');
    
    channel.on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'attendance' },
      (payload) => {
        if (mounted) {
          setRecords((prev) => [payload.new as AttendanceRecord, ...prev.slice(0, limit - 1)]);
        }
      }
    );

    channel.subscribe();

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, [limit, emailFilter]);

  return { records, studentsMap, loading, error };
}

export interface TimetableSession {
  id: string;
  subject: string;
  room: string;
  day: string;
  start_time: string;
  end_time: string;
}

export function useTimetable() {
  const [sessions, setSessions] = useState<TimetableSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchTimetable() {
      try {
        setLoading(true);
        const { data, error: fetchError } = await supabase
          .from('timetable')
          .select('*')
          .order('start_time', { ascending: true }); // Optionally order by day as well

        if (fetchError) throw fetchError;
        if (mounted) {
          setSessions(data || []);
          setLoading(false);
        }
      } catch (err: unknown) {
        console.error('Timetable fetch error:', err);
        if (mounted) {
          setError(err instanceof Error ? err.message : String(err));
          setLoading(false);
        }
      }
    }

    fetchTimetable();

    // Prevent duplicate channel conflicts in Strict Mode
    supabase.getChannels().forEach((c) => {
      if (c.topic === 'realtime:timetable_updates') {
        supabase.removeChannel(c);
      }
    });

    const channel = supabase.channel('timetable_updates');
    
    channel.on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'timetable' },
      (payload) => {
        if (mounted) {
          // Refetch to ensure everything is perfectly synced and ordered
          fetchTimetable();
        }
      }
    );

    channel.subscribe();

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return { sessions, loading, error, setSessions };
}
