const SUPABASE_URL = 'https://rykauiytkliejyjwxkcz.supabase.co';

const SUPABASE_KEY = 'sb_publishable_0OjL6T1sLE5x4C6NIoZqdA_cBN0qOpp';

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

window.supabaseClient = supabase;

console.log('Amany Clinic connected to Supabase');