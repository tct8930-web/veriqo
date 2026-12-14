
window.SUPABASE_URL = "https://tiqogqneoytkeofoehgr.supabase.co";

window.SUPABASE_ANON_KEY = "sb_publishable_LxWyIUQ1sGK4PKxyNt-OEQ_at7nR99f";

if (!window.supabase) {
    console.error("Supabase library has not loaded.");
} else {
    window.supabaseClient = window.supabase.createClient(
        window.SUPABASE_URL,
        window.SUPABASE_ANON_KEY
    );
}
