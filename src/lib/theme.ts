export type Theme = "dark" | "light" | "system";
export const THEME_KEY = "studymate-theme";

/** Dijalankan sebelum halaman tergambar agar tema tidak berkedip. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||(t==="system"&&matchMedia("(prefers-color-scheme: light)").matches))document.documentElement.dataset.theme="light"}catch(e){}})()`;

const listeners = new Set<() => void>();
// Cadangan saat penyimpanan browser diblokir: pilihan tetap berlaku selama halaman terbuka.
let sessionTheme: Theme = "dark";

export function getTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "system" || saved === "dark" ? saved : "dark";
  } catch {
    return sessionTheme;
  }
}

function apply(theme: Theme) {
  const light = theme === "light" || (theme === "system" && matchMedia("(prefers-color-scheme: light)").matches);
  if (light) document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
}

export function setTheme(theme: Theme) {
  sessionTheme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Mode privat tertentu menolak penyimpanan; `sessionTheme` sudah menampungnya.
  }
  apply(theme);
  listeners.forEach((notify) => notify());
}

export function subscribeTheme(notify: () => void) {
  const sync = () => {
    apply(getTheme());
    notify();
  };
  const media = matchMedia("(prefers-color-scheme: light)");
  listeners.add(notify);
  media.addEventListener("change", sync);
  window.addEventListener("storage", sync);
  return () => {
    listeners.delete(notify);
    media.removeEventListener("change", sync);
    window.removeEventListener("storage", sync);
  };
}
