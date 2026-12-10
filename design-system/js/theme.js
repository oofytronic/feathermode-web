// Light / dark theme for the whole site. The inline script in each page's <head> applies the stored choice (or the system
// setting) before first paint; this wires the buttons. Stored in this browser only ("feathermode:theme").
(() => {
  const root = document.documentElement;
  const KEY = "feathermode:theme";
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const write = (v) => { try { localStorage.setItem(KEY, v); } catch { /* storage unavailable */ } };
  const buttons = [...document.querySelectorAll("[data-theme-toggle]")];
  const paint = () => buttons.forEach((b) => {
    b.hidden = false;
    b.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to the light theme" : "Switch to the dark theme");
  });
  const set = (theme) => { root.dataset.theme = theme; paint(); window.dispatchEvent(new Event("feathermode:theme")); };
  buttons.forEach((b) => b.addEventListener("click", () => { const next = root.dataset.theme === "dark" ? "light" : "dark"; write(next); set(next); }));
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => { if (!read()) set(e.matches ? "dark" : "light"); });
  paint();
})();
