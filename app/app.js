/* iife */(() => {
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
})();
