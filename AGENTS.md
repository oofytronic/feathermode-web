# Notes for agents and new contributors

Read `README.md`, then `design.md`. The architecture comes from the Feathermode design system
(`design-system/` in this repo; Nimbus Nectar keeps its own copy of the tokens).

## Rules

1. Work on `trunk`; push to `trunk`. No other branches, no pull requests unless asked.
2. No build tooling, frameworks or libraries. Edit the HTML, CSS and JS directly.
3. Semantic HTML, CSS custom properties for every design value (`css/tokens.css`), functional JavaScript (small
   pure functions, no classes).
4. **Progressive enhancement:** without JavaScript the scenes must stack as an ordinary scrolling page; with
   `prefers-reduced-motion` nothing animates. The home page must never scroll when JavaScript is on, at any size
   (check 320×568 up to 1920×1080 and landscape phones).
5. Accessibility: inactive scenes stay `inert`; a polite live region (`[data-scene-status]`) names the scene;
   keep visible focus styles; the phone drawer button needs `aria-expanded` and `aria-controls`.
6. Slightly rounded corners (`--radius`); brand colours are the original motuALIS ones.
7. No analytics. Corporate wording: "motuALIS, LLC, doing business as Feathermode".

## Traps

- Header and footer markup are **copied into** `index.html`, `principles/` and `updates/`. Change all three.
- Nav links use `data-scene`. On narrow screens the click handler deliberately only *selects* a scene; do not
  make drawer links navigate on the home page.
- CSS order matters: the narrow-screen grid override for the body had to be moved to the end of the file because
  a later base rule overrode it. When a rule seems ignored, look for a later rule of equal specificity.
- Never run a leftover generator script from a scratch folder; they overwrite hand-edited pages.
- `communication/` is the old site with its own `css/` and `js/`. Do not edit, restyle or "clean up" it; it is
  waiting to be extracted into its own repository (see `communication/README.md`).
- The family list is hand-maintained on each site; a shared registry was deliberately skipped.
- Pushing to `trunk` replaces what is live at feathermode.com, including `communication/`.
- The email in `mailto:` links is `hello@feathermode.com`; the newsletter is only a `mailto:` for now.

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
