import { createClient } from '@supabase/supabase-js';

// ==============================================================================
// DIRECT SUPABASE CREDENTIALS FILE CONFIGURATION
// You can paste your Supabase credentials here directly if you don't use .env!
// ==============================================================================
const DIRECT_SUPABASE_URL = ""; 
const DIRECT_SUPABASE_ANON_KEY = ""; 

// Retrieve credentials from Vite .env, direct constants above, or LocalStorage override
export const getSupabaseCredentials = () => {
  const envUrl = import.meta.env.VITE_SUPABASE_URL;
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  const localUrl = typeof window !== 'undefined' ? localStorage.getItem('pattu_supabase_url') : null;
  const localKey = typeof window !== 'undefined' ? localStorage.getItem('pattu_supabase_key') : null;

  const supabaseUrl = (envUrl && !envUrl.includes('your-project-ref')) ? envUrl : (DIRECT_SUPABASE_URL || localUrl || '');
  const supabaseAnonKey = (envKey && !envKey.includes('your-supabase-anon-key')) ? envKey : (DIRECT_SUPABASE_ANON_KEY || localKey || '');

  return { supabaseUrl, supabaseAnonKey };
};

export const isSupabaseConfigured = () => {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseCredentials();
  return Boolean(supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http'));
};

let clientInstance = null;

export const getSupabaseClient = () => {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseCredentials();
  
  if (!supabaseUrl || !supabaseAnonKey || !supabaseUrl.startsWith('http')) {
    return null;
  }

  if (!clientInstance) {
    try {
      clientInstance = createClient(supabaseUrl, supabaseAnonKey);
    } catch (err) {
      console.warn('Failed to initialize Supabase client:', err);
      return null;
    }
  }

  return clientInstance;
};

export const resetSupabaseClient = () => {
  clientInstance = null;
};
