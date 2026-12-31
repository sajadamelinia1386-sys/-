/* =========================================
   NAJVA - SUPABASE CONFIG
========================================= */

const SUPABASE_URL = "https://wdhmchllgtbkefoiaqok.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_bHUx37nEb7kfxGpKVru0sw_pE_dSq6m";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("Najva Supabase Client:", supabaseClient);
console.log("Supabase library loaded:", typeof window.supabase !== "undefined");
