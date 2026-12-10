// Palette switch: Current (sky accent) or Spectrum (twelve hues). Stored in this browser only.
// The inline script in each page's <head> applies the stored choice before first paint; this wires the button.
(() => {
  const root = document.documentElement;
  const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } };
  const buttons = [...document.querySelectorAll("[data-palette-switch]")];
  const paint = () => buttons.forEach((b) => {
    b.hidden = false;
    b.setAttribute("aria-pressed", String(root.dataset.palette === "spectrum"));
  });
  const toggle = () => {
    if (root.dataset.palette === "spectrum") { delete root.dataset.palette; delete root.dataset.accent; write("feathermode:palette", "current"); }
    else { root.dataset.palette = "spectrum"; root.dataset.accent = read("feathermode:accent") || "sky"; write("feathermode:palette", "spectrum"); }
    paint();
  };
  buttons.forEach((b) => b.addEventListener("click", toggle));
  paint();
})();
