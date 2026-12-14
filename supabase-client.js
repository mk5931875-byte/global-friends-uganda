
(function () {
  const library = document.createElement("script");

  library.src =
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

  library.onload = function () {
    const config = document.createElement("script");

    config.src = "./supabase-config.js";

    config.onload = function () {
      console.log(
        window.gfSupabase
          ? "Global Friends Supabase connected."
          : "Supabase configuration failed."
      );
    };

    config.onerror = function () {
      console.error("Could not load Supabase configuration.");
    };

    document.head.appendChild(config);
  };

  library.onerror = function () {
    console.error("Could not load Supabase library.");
  };

  document.head.appendChild(library);
})();
