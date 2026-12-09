# Notes for agents and new contributors

Read `README.md` first, then the "Islands" and "Visual system" sections of `design.md`. This file is the short list
of rules and traps.

## Rules

1. **Branch:** work on `trunk` and push to `trunk`. Do not publish other branches. Do not open pull requests unless
   asked.
2. **No build tooling.** No bundler, framework, package manager or generated files. Edit the HTML, CSS and JS
   directly.
3. **Semantic HTML**, **CSS custom properties** for every design value (edit `css/tokens.css`, never hard-code a
   colour in a rule), **functional JavaScript** (small pure functions, no classes).
4. **Progressive enhancement.** Every page must work with JavaScript off and with `prefers-reduced-motion`. Islands
   are an enhancement over in-flow blocks, and they are one element with two presentations (never duplicate a
   control).
5. **Accessibility.** Keep focus styles, `aria-current`, the polite live region for counts, and the "away" island
   state (`visibility: hidden`) that removes hidden islands from the tab order.
6. **Corners are notched, never rounded.** Do not add `border-radius` to boxes; use the `.notched` family of
   classes.
7. **No analytics, ads or cookies.** The only stored value is the motion preference.

## Traps

- Header, footer and family dropdown markup are **duplicated in every page**. A change must be made in all of
  them: `index.html`, `about/`, `projects/`, `articles/*/`.
- Every page needs the **inline `<script>` in `<head>`** that sets `data-motion` before paint, and floating islands
  need `data-dock="away"` in markup. Without them, islands flash on load.
- CSS order matters. A later base rule can silently override an earlier media-query rule with the same
  specificity (this has caused two regressions). When a rule "does nothing", check what comes after it.
- Do not run an old generator script if you find one in a scratch folder: they overwrite hand-edited pages.
- `localStorage` access must stay inside try/catch (private windows throw).
- The design system now lives at `../design-system/` (Feathermode design system). This site keeps its own copy of
  `css/tokens.css`; when you rename a token, update `../design-system/index.html` and its `css/tokens.css` too.

## Checking your work

Serve the folder (`python3 -m http.server`) and check at about 1440, 1100, 900 and 390 px wide, scrolled to the
top and the middle of an article, with and without reduced motion, and with JavaScript disabled. Crawl internal
links. Headless Chromium (Playwright) was used for all checks so far; no real devices.

## Related sites

Feathermode (parent), motuALIS (one-screen LLC page), rhsattaur (author site) and somium-solest (a fiction timeline site) are separate repositories that
reuse this system. Their copies of the CSS and JS have diverged on purpose (palette, type, corners, trimmed
features). There is no shared package yet.

## Identities (read before linking, crediting or naming anything)

The author works under several names. Keep them straight:

- **Feathermode**: the company, the app (**Feathermode App**, `/app/`) and the relay network (**Feathermode Network**). **Gondola** is its distribution app. Repo `feathermode-web`. Aerodash was the app's old name and is retired.
- **Nimbus Nectar**: the Feathermode tech blog, written by R. H. Sattaur (`feathermode-web/nimbusnectar/`, `nimbusnectar.feathermode.com`). It replaced Oofytronic.
- **R. H. Sattaur**: the author (`rhsattaur`, the Somium Solest site, the stories). Also writes Nimbus Nectar and Remain Human.
- **Remain Human by R. H. Sattaur** (`remainhuman.me`, its own repo): essays and audio on philosophy, history, culture, religion and economics, including American history and culture.
- **Oofytronic**: a profile page only (logo, a short description and a link to `github.com/oofytronic`), repo `oofytronic-site`. Not part of the Feathermode family.

Rules:

1. **Cross-links between these sites are allowed** (the author decided, 8 Dec 2026), but add them only when asked. Today: `rhsattaur` lists Remain Human, Seams and Dreams and Nimbus Nectar; Feathermode links to Nimbus Nectar and the App page; Nimbus Nectar names R. H. Sattaur as its author.
2. **Keep the tone professional** on every site. The author's concern is a professional writing persona; do not add edgy or off-brand copy.
3. Do not put the author's private email address, or any personal details, in public pages, commits or external requests.
4. Do not invent biography, lore or copy for any identity; ask when text was not supplied.
