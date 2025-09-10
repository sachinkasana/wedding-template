import { setMeta } from './seo-analytics.js';
function applyPalette(palette = {}) {
  const root = document.documentElement;
  for (const [k, v] of Object.entries(palette)) {
    root.style.setProperty(`--${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}`, v);
  }
}

function initTheme(defaultTheme = "light", palettes = {}) {
  const saved = localStorage.getItem("theme") || defaultTheme;
  document.documentElement.dataset.theme = saved;

  // Apply palette per current theme (if provided)
  if (saved === "dark" && palettes.paletteDark) applyPalette(palettes.paletteDark);
  if (saved !== "dark" && palettes.palette) applyPalette(palettes.palette);

  // Toggle button
  const btn = document.createElement("button");
  btn.id = "theme-toggle";
  btn.title = "Toggle theme";
  btn.textContent = saved === "dark" ? "☀️" : "🌙";
  btn.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);

    // re-apply palette on switch
    if (next === "dark" && palettes.paletteDark) applyPalette(palettes.paletteDark);
    if (next !== "dark" && palettes.palette) applyPalette(palettes.palette);

    btn.textContent = next === "dark" ? "☀️" : "🌙";
  });
  document.body.appendChild(btn);
}



(async function(){
  const C = await fetch('./config.json').then(r=>r.json()).catch(()=>null);
  if (C){
    window.currentImageIndex = 0;
    window.galleryImages = [];
    window.guestMessages = C.demoMessages || [];
    window.currentMusicIndex = 0;
    window.isPlaying = false;
    window.weddingDate = new Date(C.couple?.weddingDate || '2025-06-15T16:00:00');
    window.playlist = C.playlist || [];
    window.galleryData = C.galleryData || {};

    setMeta({
      title: C.meta?.title,
      description: C.meta?.description,
      coverImage: C.meta?.coverImage,
      gaId: C.meta?.googleAnalyticsId
    });
  }

initTheme(C.theme || "light", { palette: C.palette, paletteDark: C.paletteDark });

})();


