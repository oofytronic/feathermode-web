# Notes for agents and new contributors

Read `README.md`, then `design.md`. The architecture comes from the Nimbus Nectar design system
(`nimbusnectar`: `design.md` and its `/design-system/` page).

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

The author works under separate identities. Keep them straight:

- **Nimbus Nectar**: the tech blog, written by R. H. Sattaur for Feathermode (`feathermode-web/nimbusnectar/`, `nimbusnectar.feathermode.com`). It replaced Oofytronic.
- **Oofytronic**: now only a logo on a black landing page (`oofytronic-site`). No longer part of the Feathermode family.
- **Feathermode**: the tech business (`feathermode-web`). It has customers, so it is the identity to protect most.
- **R. H. Sattaur**: the author persona (`rhsattaur`, the Somium Solest site, the stories). Fiction lives on the sites; the
  author's non-fiction lives elsewhere.
- **Remain Human by R. H. Sattaur** (`remainhuman.me`, its own repo): essays and audio on philosophy, history, culture,
  religion and economics, including American history and culture. It may be controversial.

Rules:

1. **Only `rhsattaur` links to Remain Human** (nav, home section and footer). No other site links to it, mentions it or
   borrows its themes. Ask first before adding any other link.
2. **Nimbus Nectar and Feathermode do not link to, credit or mention** R. H. Sattaur, Remain Human or Somium Solest, and the
   author sites do not link to them, unless a link already exists. Ask before adding a new cross-link between any two identities.
3. Do not put the author's private email address, or any personal details, in public pages, commits or external requests.
4. Do not invent biography, lore or copy for any identity; ask when text was not supplied.
5. Do not share accounts, analytics or contact details between identities. Remain Human gets its own repo and hosting
   account; ask which GitHub account before creating it.
