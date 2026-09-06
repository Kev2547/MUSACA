import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/database'; // We will assume the types can be casted or are similar

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
