import { supabase } from './supabase';
import { getLagosCalendarDate } from './date';

export type Thought = {
  id: string;
  thought: string;
  publish_date: string;
};

export async function getTodayThought(): Promise<Thought | null> {
  if (!supabase) {
    throw new Error('Supabase connection is not configured.');
  }

  const today = getLagosCalendarDate();

  const { data, error } = await supabase
    .from('thoughts')
    .select('id, thought, publish_date')
    .eq('status', 'published')
    .lte('publish_date', today)
    .order('publish_date', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}