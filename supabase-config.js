(function () {
  const SUPABASE_URL = "https://cffeawvrphmfwibapyyy.supabase.co";

  const SUPABASE_PUBLISHABLE_KEY = "PASTE_YOUR_COPIED_KEY_HERE";

  if (!window.supabase) {
    console.error("Supabase library is not loaded.");
    return;
  }

  window.gfSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_sb_publishable_WoODSLZ3OBkDG8p9pbmwPg_A8KQHoL4
  );
})();
