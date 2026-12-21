import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL || 'https://dimcqaclcysvhntvnhen.supabase.co';
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_yx2FgwOYB13QnIFTQqdMYQ_YA5HTZmA';

export const supabase = createClient(url, key);
export const SUPABASE_URL = url;
