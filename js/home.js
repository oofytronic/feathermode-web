/* iife */(() => {
// Feathermode home: scroll reveal and the waitlist form. Light/dark and motion are handled site-wide.
const root = document.documentElement;

// ---- Scroll reveal (only when motion is full; otherwise everything is simply visible) ----
const items = [...document.querySelectorAll(".reveal")];
if (root.dataset.motion === "full" && "IntersectionObserver" in window) {
  root.classList.add("js");
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}

// ---- Waitlist form ----
const form = document.getElementById("signup");
const email = document.getElementById("email");
const hint = document.getElementById("hint");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    hint.textContent = "Please enter a valid address.";
    hint.style.color = "var(--accent)";
    email.focus();
    return;
  }
  const body = new URLSearchParams({ "form-name": "feathermode-app-waitlist", Email: val }).toString();
  fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body })
    .then((res) => { if (!res.ok) throw new Error(res.status); form.innerHTML = '<p class="signup__success">You are on the list. We will be in touch.</p>'; })
    .catch(() => { hint.textContent = "Something went wrong. Please try again."; hint.style.color = "var(--accent)"; });
});
})();
