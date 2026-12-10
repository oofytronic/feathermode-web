// ============================================================
// Feathermode App page: waitlist form
// ============================================================

// Light/dark is handled site-wide by ../js/theme.js.

// ---- Signup form ----
const form = document.getElementById('signup');
const emailInput = document.getElementById('email');
const hint = document.getElementById('hint');

form.addEventListener('submit', e => {
  e.preventDefault();
  const val = emailInput.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  if (!valid) {
    hint.textContent = 'Please enter a valid address.';
    hint.style.color = 'var(--color-accent)';
    emailInput.focus();
    return;
  }

  const body = new URLSearchParams({ 'form-name': 'feathermode-app-waitlist', Email: val }).toString();
  fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
    .then(res => {
      if (!res.ok) throw new Error(res.status);
      form.innerHTML = '<p class="signup-success">You\'re on the list. We\'ll be in touch.</p>';
    })
    .catch(() => {
      hint.textContent = 'Something went wrong. Please try again.';
      hint.style.color = 'var(--color-accent)';
    });
});

// ---- Sub nav: mark the section in view ----
(function () {
  const links = [...document.querySelectorAll('.subnav a')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const mark = id => links.forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const io = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) mark(visible.target.id);
  }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] });
  sections.forEach(s => io.observe(s));
})();
