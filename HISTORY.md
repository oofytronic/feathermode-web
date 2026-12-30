# History

## The home page becomes the app pitch (30 Dec 2026)

- Content cut right back. The old one-screen "scenes" home and the Family dropdown are gone. The `/app/` page's content became the home page, rewritten as a snazzy, general pitch for the upcoming everything app: hero, ticker, manifesto, six promises, waitlist. It does not explain how the app works.
- Nav on every page is now **Nimbus Nectar**, **Updates** and the light/dark toggle. Mission and the Design system moved to the footer. `/app/` is a redirect to `/`.
- Removed `js/main.js`, `app/app.css`, `app/app.js` and the scenes CSS. Added `css/home.css` and `js/home.js`.

## Cloud cover replaces the blurred circles (11 Dec 2026)

- The accent glows on the home page and the two blurred circles on `/app/` are gone. Every page (home, app, Principles, Updates, the design-system page and Nimbus Nectar) now has a **cloud cover**: four large, soft cloud banks (`.clouds`, first child of `<body>`) that drift slowly and endlessly behind the content. Two are white/grey haze, two are tinted with the accent. On the home page the whole layer also slides sideways with the scene, as the glow did. Still under reduced motion.
- Follow-up (12 Dec): the first version was too slow and faint to notice. Removed the `blur()` filter (the clouds are soft radial gradients, so it only cost performance), shortened the drifts to 40–58 s with ±16vw travel and a slight scale, and strengthened the haze and tint. Motion stays off under the OS reduce-motion setting or the footer "Reduce motion" toggle.
- Follow-up (13 Dec): the home page no longer slides the cloud layer when a scene is hovered (App, Updates, etc.). It made the drift jump sideways; the clouds now run uninterrupted on every page.
- Tokens: `--cloud` (white haze in light, a faint tint of the text colour in dark) and `--cloud-tint` (accent); `--glow` was removed. The page background moved from `<body>` to `<html>` so the cloud layer shows through. The rules live in `design-system/css/style.css` and are copied to `css/system.css` and `nimbusnectar/css/style.css`.

## Contents island no longer covers the app page (10 Dec 2026)

- On `/app/` the sections now sit inside the same 80rem wrap the island zones use, with side padding of the island width plus a gap, so the "On this page" island clears the content at every width (it overlapped from about 1440px up before). Checked at 1120, 1280, 1440 and 1920px on `/app/` and Principles.

## The design system's header on every page (10 Dec 2026)

- The site header is now the design system's: a **wordmark island** (top left), the **Family** dropdown (top centre) and a **nav island** (top right; bottom pill on phones) that float, stay put on scroll, box up after 48px and name the section being read. Theme button is inside the nav island. The earlier header, drawer and `css/header.css` are gone.
- The nav island holds this site's own pages (App, Mission, Updates). Every product (App, Network, Gondola, Nimbus Nectar) plus the design system is in **Family**; on the home page, hovering or focusing a Family item previews its scene.
- `/app/` and Principles get the design system's **contents island** (left gutter from 70rem, in flow below) in place of the sub nav; sections carry `data-context` so the nav island shows where you are. Footers are the design system's, with the reduce-motion toggle.
- `css/system.css` and `js/system.js` are copies of the design system's `style.css` and `main.js` (the source of truth is `design-system/`); `css/style.css` and `js/main.js` hold only the home page's scenes. App page classes `hero` and `eyebrow` became `app-hero` and `app-eyebrow` to avoid clashing with the system.

## App page on the shared header; Nimbus Nectar on the Feathermode theme (10 Dec 2026)

- `/app/` now uses the same header as the other pages (logo, Platforms and Writing groups, theme button, phone drawer), shared as `css/header.css`. Its page anchors moved to a sticky **On this page** sub nav under the header with the section in view highlighted. The page's own header, nav and theme button code were removed; its spacing variables were renamed `--sp-*` so they no longer clash with the tokens.
- `nimbusnectar/` took the new palette (`css/tokens.css` copied from the design system), a light/dark theme button in its nav island, and the same logo inversion for the light theme. Its old sky/night pigments and the dark-only rule are gone. It is on another origin, so its theme choice is stored separately from feathermode.com's.

## One palette: parchment, light and dark (10 Dec 2026)

- The author set the new palette (see `design.md`): parchment light `#EDEADE` and dark `#1C1917` with surface, hairline, field and on-accent roles; eight accents (blue default); three status colours.
- **The spectrum toggle and the Current/Spectrum palettes are gone.** `css/tokens.css` (and the design-system copy) now define the roles for light, `html[data-theme="dark"]` and `html[data-accent]`.
- **A light/dark theme button on every page** (`js/theme.js`, key `feathermode:theme`), defaulting to the system setting, applied before first paint. `/app/` uses it too; its own toggle logic and `fm-app-theme` key were removed. The white logo artwork is inverted in the light theme.
- The design-system page's Color section was rewritten: base roles (live), a role table, the accent picker and light/dark grid, and status colours. The accent picker stays there until the app has a Settings screen.
- Scene glows use the one accent; the per-scene hues went with Spectrum. Status dots use the status colours. The Nimbus Nectar blog keeps its own tokens for now.

## Neutrals follow the palette (10 Dec 2026)

- **Current** palette: the design system's warm near-black and cream. **Spectrum** palette: the Feathermode site's original neutrals (slate `#0c1018` dark, `#f9fbff` light, cool greys) plus the twelve-hue accents. Done by redefining the pigments (`--night-*`, `--cream-*`, `--stone-500`) under `html[data-palette="spectrum"]` in `css/tokens.css` (and the design-system copy); `/app/` light-theme greys follow in `app.css`.

## The whole site on the design system; palette switch in the nav (10 Dec 2026)

- `css/tokens.css` is now a copy of the design system's tokens (warm night and cream, sky accent, Cormorant Garamond / Inter / Newsreader, square corners). Urbanist and the slate/violet/blue/cyan palette and brand gradient are gone. The home scenes, Principles and Updates use them; scene glows now follow `--accent`.
- `/app/` keeps its Aerodash layout but takes the design-system colours, fonts, square corners and no shadows; its accent follows the palette. Its light/dark attribute is now `data-theme` (was `data-palette`, which the palette switch uses).
- **Palette switch** in the nav of every page (inside the drawer on phones): *Current* keeps sky; *Spectrum* gives each home scene its own hue (home sky, app green, network orange, Gondola violet, Nimbus Nectar magenta, updates teal) and other pages the accent picked on the design-system page. Stored per browser (`feathermode:palette`, `feathermode:accent`); `js/palette.js` plus a tiny inline head script avoid a flash.

## Feathermode design system (9 Dec 2026)

- The Nimbus Nectar design-system page moved to **`design-system/`** here and was renamed **the Feathermode design system**, for the whole ecosystem. Its own `css/`, `js/` and `assets/`; header, family dropdown, nav and footer now describe Feathermode. Nimbus Nectar's copy was removed and its footers link to `https://feathermode.com/design-system/`. Motion storage key on the page is `feathermode:motion`.
- **Spectrum palette preview** added to the Color section: a Current / Spectrum toggle, a hue picker, a swatch grid (twelve hues, two shades each) and an "on cream" preview. New tokens `--spec-*` and `--accent-deep` (used by `::selection`). The choice persists in `localStorage` (`feathermode:palette`, `feathermode:accent`). Preview only; the live sites are unchanged.

## Feathermode becomes the app; Nimbus Nectar moves in (8 Dec 2026)

- **Aerodash is retired as a name.** Feathermode is the company and the app; the relay network is the **Feathermode Network**; Gondola stays. The nav's Platforms group is now Feathermode App, Feathermode Network, Gondola.
- **New `/app/` page:** the Aerodash landing page and theme, with the text renamed to Feathermode and its cream and near-black swapped for Feathermode's light and slate dark. The nav item opens it. The waitlist form checks the response before saying thanks (it used to say thanks even if the post failed).
- **New Feathermode Network scene** (coming soon), using the relay wording from the Aerodash page.
- **Nimbus Nectar lives here now,** in `nimbusnectar/`, to be hosted at `nimbusnectar.feathermode.com`. The nav item and scene button point there. It is bylined R. H. Sattaur for Feathermode.

## Oofytronic out, Nimbus Nectar in (24 Nov 2026)

- The Oofytronic nav item and scene were removed from the home, Updates and Principles pages (and its glow colour from the CSS). The **Nimbus Nectar** nav item and the scene's button now open `https://nimbusnectar.com` (it was a "Not live yet" scene). Its scene text became the tech-blog description that Oofytronic had.
- Docs now name the Nimbus Nectar design system (repo `nimbusnectar`).

## Identities noted (20 Nov 2026)

- `AGENTS.md` gained an **Identities** section (which persona is which, and the no-cross-linking rules).

Commit hashes are on `trunk`. The Oct 2026 work was one extended session across four sites.

## Transparent favicon (3 Nov 2026)

- The favicon no longer sits on a dark rounded square: `assets/favicon.svg` is the bare mark, transparent, and switches between cyan (dark theme) and blue (light theme). A transparent `favicon.ico` was added and linked from every page.

## Product renames (31 Oct 2026)

- **Common Tongue became Aerodash** and is now described as an *everything app* (communication first), not just a
  communication app. **Airlift became Gondola**, and is described as a mini-app that rides inside Aerodash. Scene ids
  and links changed (`#aerodash`, `#gondola`). Names were weighed against many alternatives (wind, sky, airship,
  castle-in-the-sky, feather-anatomy systems); Aerodash and Gondola were chosen by the owner. Both are still unchecked
  for trademarks and domains. Earlier entries below use the old names.

## The launchpad site (25 to 27 Oct 2026)

- `66de238` The welcome scene is visible from first paint (no flash before the script runs).
- `6b6bfc1` **Scene buttons hidden on desktop.** A scene only shows while its link is hovered and the link goes to
  the same place, so the button was redundant. They stay on touch and in the phone drawer.
- `7f04dfe` **Phone nav is a slide-up drawer**: logo on the left of a slim bottom bar, an up-arrow button on the
  right (down arrow to close). Replaces the stacked two-row bar, which was "way too busy".
- `b4edd3f` The logo moved into the bottom bar on narrow screens; fixed a grid-order bug that stretched the footer
  and pushed content around; the bar height is now measured so nothing hides behind it; the page is pinned to the
  top.
- `4471b5a` Scene content lifted slightly away from the phone nav bar.
- `09152e2` **Family dropdown removed** from this site (the nav already is the family) and the logo moved to the top
  left. The dropdown stays on the child sites. The nav now fits beside the logo down to 50rem.
- `43e9a5c` **Home page reworked: no more slides.** Logo, family dropdown and nav in the header; one scene per nav
  item that appears on hover and links onward on click; added `/updates/`; moved the mission text onto
  `/principles/`; contact address changed to `hello@feathermode.com`.
- `ec699e1` **Feathermode became the parent site.** The previous Feathermode site was moved, unchanged, into
  `communication/` (it is meant to seed a future repo). The root became a new site built on the Oofytronic design
  system with the motuALIS brand colours: a stage of full-screen scenes (Welcome, Mission, Platforms, Principles,
  Writing, Contact) with pickers for the platforms and principles. The Feathermode lockup logo was rebuilt from the
  mark in the old site's header SVG, with the wordmark outlined from Crimson Pro.

## Before (to 22 Aug 2026)

- `c646778` (merge of PR #8, "feathermode-aerial-sports-redesign") is the last state of the **previous
  Feathermode**: a pitch for a user-owned writing and self-publishing platform (a site of the writer's own for
  novels, serial fiction, nonfiction and manga, with storefront, reader support tiers and built-in newsletters),
  in a parchment palette with Crimson Pro and DM Sans. That site is what `communication/` contains.

## How the idea evolved

1. The motuALIS LLC site was rebuilt on the Oofytronic design system (see the `motualis` repo).
2. motuALIS became a quiet technology-company parent. Names were explored for the parent and its platforms; the
   user kept **Feathermode** and the product names **Common Tongue** (communication), **Airlift** (distribution) and
   **Nimbus Nectar** (a publication from Feathermode). Retired names: MTF Technologies, WWWinged, Alula, Penna,
   Flight Log.
3. Plan (37signals-style): motuALIS becomes a one-screen page linking to Feathermode; the former motuALIS site moves
   to Feathermode; the old Feathermode site goes to `communication/`; Oofytronic stays the same except the family
   dropdown moves top-right on phones.
4. The slide/stage idea was then dropped in favour of the hover-to-preview scenes, and later the phone nav became a
   drawer.

## Decisions to remember

- Feathermode is the public face; motuALIS, LLC is only the legal entity.
- No family dropdown here; it belongs on the child sites.
- Work on `trunk` only; an `experimental` branch comes later when asked for.
- Do not delete `communication/` until its replacement repo exists.
- A shared brand registry for the family list was deliberately skipped.

## Not done yet

See `design.md` (to-do list): a real newsletter list, final names and domains for the products, trademark and
domain checks, moving `communication/` into its own repo, analytics decision, real-device testing.
