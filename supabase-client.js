(function () {
  const script = document.createElement("script");

  script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

  script.onload = function () {
    const config = document.createElement("script");
    config.src = "./supabase-config.js";
    document.head.appendChild(config);
  };

  document.head.appendChild(script);
})();
