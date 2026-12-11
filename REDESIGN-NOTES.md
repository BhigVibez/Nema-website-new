# NEMA Website — BRAVIQ Recreation

## What this is

A faithful recreation of braviq.ch's UI/UX applied to the NEMA website:

- **`index.html`** — the homepage rebuilt as a BRAVIQ-style one-pager
  (the previous cinema-themed homepage is kept as `index-cinema.html`
  for comparison).
- **`assets/css/braviq.css`** — new standalone stylesheet for the one-pager.
- **All other 187 pages** keep the dark "cinema" theme
  (`assets/css/cinema.css`) so the whole site stays visually consistent.

## The one-pager, section by section (mirrors braviq.ch)

| # | BRAVIQ original | NEMA version |
|---|---|---|
| 00 | Start — camera HUD (REC, 4K, 24FPS) | Start — ops HUD (LIVE, EOC timecode, 36 STATES + FCT, viewfinder brackets) |
| 01 | Was ich produziere — 4 format tiles | What we run — Alerts, Preparedness, Search & Rescue, Relief |
| 02 | Ausgewählte Arbeiten — project cards | Selected operations — 5 real NEMA operations + archive card |
| 03 | Haltung — big statement typography | Attitude — "Warning before water. People before paperwork. No ~~alarmism~~…" |
| — | "Murat Adatepe ·" marquee | "One agency · 36 states + FCT · One number · 112" marquee |
| 04 | Hinter der Kamera — founder bio | Behind the uniform — agency bio, field photo, 3 stat cards |
| 05 | 1. Gespräch → 4. Lieferung + coverage map | Report → Verify → Coordinate → Relief + 6 zone grid |
| 06 | Stimmen — testimonial quotes | Voices — 4 illustrative community quotes (flagged as such) |
| 07 | Häufige Fragen — numbered FAQ accordion | Good to know — 8 numbered FAQ with accordion |
| — | "Lass uns drehen →" final CTA | "Be ready — before the season is." + alert signup form |

Plus the BRAVIQ furniture: numbered left chapter rail with scrollspy
(00–07), monospace HUD labels, ghost-free editorial headlines, running
EOC timecode, scroll-reveal animations, film grain overlay, Ken Burns
hero background, sticky translucent nav with red "Report Emergency" CTA.

## Interactions (vanilla JS, no dependencies)

- Live EOC clock in the hero HUD
- Chapter scrollspy + reveal-on-scroll (IntersectionObserver)
- FAQ accordion (keyboard accessible, aria-expanded)
- Marquee (pure CSS)
- Signup form guarded as prototype

## How to deploy

1. Extract over your local NEMA site folder.
2. Commit + push, or use your `upload-to-github.ps1` script — changed
   paths are: `index.html`, `index-cinema.html` (optional),
   `assets/css/braviq.css`, plus all previously themed HTML files.
3. Everything stays 100% static — no build step, no CDNs.

## Notes

- Operation cards link to real articles in `news/` (Sep 2025 items from
  the imported archive) with their real photos.
- Figures (14,118 communities, 6 zones, 24/7 EOC, 3,019 stories) come
  from the site's own content.
- Voices are illustrative and clearly labelled — not real quotes.
- Google Drive photos can later replace `assets/img/lovable/hero-bg.jpg`
  (hero) and the `assets/img/news/*.jpg` thumbs without any code changes.
- `?v=1` cache-busting is on the CSS link; bump it when editing.

## Hero — scroll-driven relief feed (update 2)

- The AI-generated hero photo is replaced with six real NEMA relief-distribution
  photographs supplied via Google Drive (`assets/img/hero/hero-01…06.jpg`,
  watermark-free crops, max 1920px, ~80KB–430KB each).
- The hero is now a sticky scroll sequence: the section is ~410svh tall; a sticky
  100svh stage cross-fades between the six photos as the visitor scrolls.
  The headline fades out after the first step; a mono `RELIEF FEED 0X / 06`
  caption strip with a green progress bar takes over.
- Sequence JS lives inline in `index.html` (rAF-throttled, passive scroll,
  `prefers-reduced-motion` respected).

## Header — three stages (update 3)

Stage order top-to-bottom: (1) announcement CTA strip (Emergency? Call 112 —
free 24/7, with Active alerts / Report a disaster quick links), (2) sticky
navigation center, (3) the scroll-driven relief-feed hero.

Navigation center (follows the page — sticky at top while scrolling):
Home · About · DG Office · Departments · More (dropdown: Active alerts,
News & operations, Preparedness, Zonal offices, Media gallery, Archive,
Report a disaster, FAQ) · Call 112 (solid red, pulsing dot, tel:112).
Mobile: burger drawer with all items and a pinned Call 112 button.
DG Office currently anchors to about.html#leadership (Director General
section) until a dedicated DG page exists.

## Homepage rebuilt to the paper prototype (update 4)

The homepage now follows the handwritten spec: announcement CTA strip ->
centered sticky navigation -> hero -> About -> Stats -> Awareness + Local
presence -> Articles & Events -> Reports -> footer (FAQ kept for the nav link).

- Nav is centered (brand left, links centre grid column, Call 112 right).
- Hero: a stack of 5 real news stories, each with its own photo, category,
  date, headline and "Read the story" link, changing as the visitor scrolls;
  the main headline hands over to the news captions after the first step.
- About: 3D-perspective card stack (rescue boat, branded relief items, boat
  evacuation) that rotates in on scroll, with a short 1999 history, the
  official mission, the four pillars (Prepare/Mitigate/Respond/Recover) and
  the DG card (about.html#leadership) at the side.
- Stats of work done: the verified metrics block (14,118 communities / 6
  zonal offices / 24-7 EOC).
- Awareness: auto-scrolling card rail (8 real preparedness topics, pauses on
  hover, disabled under prefers-reduced-motion) + Local presence block
  (HQ Maitama, Abuja + six zonal cities, links to locations.html).
- Articles & events: six latest articles with photos and dates + archive card.
- Reports: situation reports, daily flood water levels, documentations,
  newsletters and the 2004-today archive.
- New stylesheet: assets/css/paper.css. Mobile horizontal overflow clipped
  via overflow-x: clip; news caption gated until the headline fades out.

## Type system — 3 self-hosted families (update 5)

The generic system fonts are replaced by a fixed trio, self-hosted in
assets/fonts (woff2, latin subset, ~230 KB total; no CDN needed):
- Space Grotesk 500/700 — all headlines, stats, brand, hero news titles
- Inter 400/500/600/700 — body copy everywhere (homepage + all 188 pages)
- IBM Plex Mono 400/600 — HUD labels, kickers, meta, buttons, counters

@font-face declarations and the variable overrides were injected into
braviq.css, cinema.css, refresh.css (the boilerplate of the 187 interior
pages) and paper.css. The previously undefined --font-mono variable used
inline on interior pages is now defined. body.cinema now uses Inter (it
inherited the display font before). Interior pages heading weight remains
800; Space Grotesk renders its 700 cut for that weight.

## Glossy navigation center (update 6)

The sticky navigation center keeps its approved three-part structure but is
now rendered as polished dark glass ("glossy" pass, braviq.css v2):

- Bar material: vertical glass gradient (lighter top, deep bottom) over a
  blur(22px) saturate(160%) backdrop, a 1px specular top edge, a dark inner
  bottom edge and a green-tinted bottom hairline; a static ambient sheen
  covers the upper half with a faint green refraction top-left.
- Specular sweep: a slow light band travels across the glass every 9s
  (nav-sweep keyframes; disabled under prefers-reduced-motion).
- Scroll condensation: script 1d adds .is-scrolled past 10px — the glass
  darkens, the green hairline strengthens and the shadow deepens.
- Links: flat text at rest; hover lifts each item into a glossy glass pill
  (white gradient, inner specular top edge). The current page keeps a green
  glass pill with a soft glow instead of the old flat underline.
- Logo: polished cabochon overlay (curved specular highlight) plus a white
  rim, green halo and drop shadow; same treatment in the footer brand.
- More dropdown: 12px glass panel with its own blur, a glowing green seam
  along the top edge, scale+fade origin top-right, green gradient row hover.
- Call 112: candy-gloss red capsule (vertical gradient, white specular top
  inset, outer red glow, pill radius); lifts 1px on hover. The mobile drawer
  CTA gets the same capsule plus a pulsing white dot.
- Mobile: burger becomes a round glass button; the drawer uses the glass
  gradient (near-opaque to keep the earlier see-through fix), glossy row
  hovers. The nav breakpoint moved 960px -> 1020px so the new pills never
  overflow between 960-1020px.
- Verified: computed styles, hover/active pills, dropdown open+Escape,
  sticky top=0 with .is-scrolled at 2400px, no overflow at 1024px, mobile
  drawer full-height with visible CTA, zero console errors.

## Hero HUD declutter (update 7)

Removed from the homepage hero, per review:
- The LIVE beacon (red pulsing badge, top-right).
- The EOC timecode (ticking clock, top-right) and its JavaScript block;
  the hero's first news category label "EOC activation" became
  "Operations" so no EOC text remains in the hero. Factual EOC mentions
  in body sections are untouched.
- The camera-viewfinder chrome: all four corner brackets and the faint
  72px grid overlay (.hero__grid), plus their now-orphan CSS rules.
- The GPS Map Camera watermark (map thumbnail + location banner across the
  bottom ~40%) on the first hero photo (news/37632.jpg). A dedicated
  watermark-free crop is used for the hero frame
  (assets/img/news/37632-hero.jpg, top 60%, verified clean); the article
  page keeps the original file. The other four hero frames and the three
  About cards were vision-checked: no watermarks.
- Kept: "NEMA / SITUATION ROOM · ABUJA" label, the monitoring row, the
  news counter dot and the announcement bar dot (approved Stage 1).
- Verified: no console errors, frames still switch on scroll, photo
  composition clean after the crop.

## Photo de-duplication — no scene repeated (update 8)

The home page reused the same photos in the hero sequence and the articles
grid, and the hero itself alternated only two kinds of scenes (relief
supplies / officials posing). Reworked so every picture appears once and
every hero frame is a different kind of scene:

- Hero (5 frames, one scene each): relief staging (37632-hero, top story),
  inter-agency meeting (37636, story), relief-camp inspection
  (field-camp.jpg), press briefing (field-briefing.jpg), flood-damage
  assessment (field-assessment.jpg). The last three are new picks from the
  client's Drive folder (137 photos scanned via numbered contact sheets and
  vision checks; watermark/overlay/poor shots rejected).
- Hero captions rewritten to match each frame; Drive frames carry
  "Field archive" labels and link to news.html / media.html. HUD counter
  corrected to 00 / 05.
- About 3D stack: the "Mark — relief items" card (which duplicated the
  hero's relief photo) became "Prepare — water-safety briefing in the
  field" (field-community.jpg). Respond / Prepare / Evacuate now show three
  distinct scenes, vision-verified.
- Articles: the two cards whose photos repeat in the hero (37632, 37636)
  were replaced by the Kaduna flood response story (19958, Sep 2025) and a
  slimmed five-story + archive grid, so no photo appears twice on the page.
- The training-pool photo tested too dark under the veil and was dropped in
  favour of the camp photo; the muddy first pick was vision-checked and
  rejected. about-marked.jpg / field-training.jpg removed as orphans.
- Verified: all frames switch on scroll with matching captions, images
  200/200, no broken images, zero console errors.

## Stage 2 — glossy chrome on all 162 interior pages (update 9)

The homepage's glossy BRAVIQ header is now the site-wide chrome. Every
interior page (12 root pages + 150 news articles) swapped its old
emergency-bar + site-header block for the three-part header:

- Announcement topstrip (Emergency? Call 112 + quick links) and the
  polished-glass sticky nav — gradient glass over blur(22px)
  saturate(160%), specular top edge, green-tinted bottom hairline, slow
  sheen sweep, condensing .is-scrolled state, glossy link pills with
  green active pill, glass-cabochon logo, glossy red CALL 112 capsule,
  12px glass More-dropdown with the glowing green seam, round glass
  burger + full-height opaque mobile drawer.
- Correct aria-current per page (About/Departments top level; the eight
  More items; news articles mark News & operations), links prefixed
  ../ on news pages, FAQ links route back to the homepage anchor.
- New shared files: assets/css/chrome.css (self-contained tokens, the
  extracted nav styles, and a body.cinema-scoped link/hover colour guard
  against cinema.css's global a rules) and assets/js/nav.js (dropdown,
  drawer, Escape, is-scrolled — null-safe, deferred).
- Interior gloss pass in the same file: .page-hero becomes a dark glass
  panel with a specular top edge; .btn--primary a glossy green capsule;
  .btn--danger the red CALL 112 capsule; .card a glass lift on hover.
- The old 58 KB header (base64 logo + department mega-menu) is replaced
  by a 4 KB block — every page got ~54 KB lighter; site-extra.js keeps
  working (its old-header bindings are null-guarded).
- Verified: 162/162 pages structurally clean; desktop dropdown + mobile
  drawer + scroll condensation pass on about/alerts/departments/news/
  locations; page-hero gloss, brand and CTA colours correct against
  cinema.css specificity; homepage untouched (5 hero frames); zero
  console errors everywhere.

## Stage 3 — BRAVIQ design on every page (update 10)

The homepage's BRAVIQ design language now covers the whole site, not
just the chrome. All 170 interior pages (11 root pages, 150 news
articles, 9 pages/ sub-pages) carry it via one new layer:

- New stylesheet: assets/css/braviq-interior.css (loads after
  chrome.css). It adds:
  - Film grain overlay (the .grain div, injected after <body> on every
    page — same texture as the homepage).
  - Numbered chapter kickers via CSS counters: every .section eyebrow
    gets an "01 — " mono prefix; the dormant cinema.css ghost numeral
    (.section-head__text::after, was attr(data-chapter) that no page
    set) is activated with the same counter. Card-nested eyebrows keep
    the plain dash.
  - Editorial rhythm: taller sections (clamp 4.25–7rem), tighter
    section-title tracking, mono breadcrumbs with green arrows, larger
    page-hero titles, mono article-meta rows.
  - One card hover language for every card family (card, mini-card,
    zone/location/person/plugin cards, alert/news/guide cards,
    archive-entry, resource, related/aside cards): 2px radius, hairline
    border, green hover border + 4px lift + glass shadow; card imagery
    sits back (saturate .72) and wakes on hover.
  - Article polish: framed figures with mono captions, green prose
    links, chip-style share buttons, ghost prev/next pager.
  - Accordion hairlines + green open state; mono table heads; black
    ticker strip with green hairline.
  - Footer furniture: glossy red Emergency-112 capsule, glass social
    discs, legal hairlines; glass back-to-top disc; green focus-visible
    and a thin dark scrollbar.
  - Restored components that earlier theme swaps had orphaned (no CSS
    anywhere): location/person/unit/resource/media-story grids, state
    chips (now proper mono chips — they used to run together),
    location-card anatomy, person-card bodies, media-story cards,
    page-stats strips, media-archive banner, resource cards, map
    toolbar/filters/legend, archive timeline entries + current-DG
    banner.
- nav.js v2 adds the reveal-on-scroll engine (the homepage .rv
  language): tags .brv-rv targets, staggers per parent, Intersection
  Observer, delay cleared after reveal so hovers stay snappy. No-JS
  safe (hiding only happens when JS runs) and disabled under
  prefers-reduced-motion.
- The 9 pages/ files (contact-us, flood-alert-2024, about-nema,
  about-us, 2014-newsletter, anti-corruption ACTU, snelei enumeration,
  user-dashboard, homepage) had been missed by the Stage-2 chrome pass
  (they only existed in the serve copy); they now live in nema-repo
  too and got the full three-part header + all of the above.
- Lost image assets rebuilt (scripts/restore_images.py): the logo
  (from the embedded favicon base64), the DG portrait (from about.html
  leadership), 146 news thumbnails (extracted from each article's own
  figure base64, max 800px), and 33 designed initials avatars for
  people portraits (dark plate, green mono initials; .svg paths get
  hand-written SVGs, "portrait pending" gets the NEMA monogram).
  13 thumbnails only exist as 150px embeds anywhere — they render a
  little soft; replace from the client's Drive when convenient.
- Verified: 170/170 pages carry the layer with correct link order;
  zero console errors on 18 sampled pages; desktop + 390px mobile
  (drawer, no horizontal overflow); reveal leaves no stuck-hidden
  elements; grids, chips, avatars, footer, article furniture and both
  pages/ samples vision-checked.

## Stage 4 — the braviq.ch pill navbar, exactly (update 11)

The header was rebuilt to match a braviq.ch screenshot pixel for pixel
(pill measured from the image: y20–111 of 144, x16–1729 of 1758,
rgb(150,152,156) glass, blue CTA gradient #1b5ccb→#0092cf):

- The dark full-width glass bar and the announcement topstrip are gone.
  The nav is now a floating light capsule: sticky at top with a ~16px
  viewport gap, ~16px side insets, full-round radius, ~78px tall,
  rgba(233,234,236,.60) over blur(22px) saturate(140%), 1px white
  border, specular top gradient, soft drop shadow; .is-scrolled
  condenses it to .80 alpha. (The topstrip's content survives in the
  pill: the CTA is the 112 line and the More menu keeps Active alerts /
  Report a disaster.)
- Brand: logo cabochon + "NEMA" (Space Grotesk 700) + "NIGERIA"
  (Inter 400, same near-black #26292d — the reference's BRAVIQ/STUDIO
  lockup is two weights of one colour, not two colours).
- Links: flat 1rem medium-gray text, centred between brand and right
  cluster (left-of-true-centre, exactly like the reference), current
  page = darkest + 600.
- Right cluster (.nav__end): four white social discs (Facebook, X,
  Instagram, YouTube — NEMA's real profiles, inline SVGs) + the blue
  "Call 112" capsule: 90deg gradient #1b5ccb→#006fcd→#0092cf, white
  600 text, translucent arrow disc with an up-right arrow, tel:112.
- More dropdown: light glass panel, blue seam, blue hover tint.
  Mobile: white-disc burger, light glass drawer (dark text, socials
  row, blue drawer CTA). Responsive: ≤1280 tighter, ≤1120 socials
  hide, ≤1000 links hide + burger, ≤560 compact brand.
- Homepage only: the hero photo is pulled up behind the pill
  (paper.css negative margin) so the sequence's first frame shows
  through the glass, like the reference screenshot.
- Footer brands unaffected: all new brand rules are scoped to .nav,
  and chrome.css re-adds the old mono lockup for footer .brand only.
- Interior guards: body.cinema prefixes re-assert every pill colour
  against cinema.css's global a rules, plus a text-decoration:none
  guard (cinema.css was underlining nav links) and the hero
  news-counter dot (.rec-dot) restored to braviq.css.
- All 172 pages re-patched via scripts/nav_pill_{css,html,fix1}.py
  (topstrip removed, .nav__end inserted, cache-busters bumped:
  braviq.css v4, chrome.css v4, paper.css v2).
- Verified: pill geometry/colours match the reference within a few
  RGB points on home/about/news/pages samples; dropdown, drawer,
  scrolled state, 1280px and 390px layouts, zero console errors,
  zero horizontal overflow; footer lockups and hero sequence intact.


## Theme switch — white editorial (latest)

The site moved from the dark cinematic theme to a **white editorial theme,
with the heroes kept dark**:

- **Homepage (`braviq.css` + `paper.css`)** — `:root` palette flipped to
  white (`--bg #ffffff`, ink text `#11150f`, darker green `#00794e` for
  readable accents, hairline borders). The original dark palette is now
  scoped to `.hero` only, so the scroll-driven ops-monitor hero keeps its
  cinematic look (light text, bright green, dark veil) while every chapter
  below renders white. The CTA capsule in the hero stays light;
  `.btn-solid` outside the hero is now an ink capsule. The footer is a
  light `--bg-2` band.
- **Interior pages (`cinema.css` + `chrome.css` + `braviq-interior.css`)** —
  the `--cin-*` tokens flipped to light values and every hardcoded dark was
  re-inked (menus, inputs, cards, footer, Leaflet popups, back-to-top).
  `body.cinema .hero / .page-hero / .page-head` re-scope the original dark
  tokens, so all page heroes keep the night-ops look. The ticker stays a
  dark editorial accent band (hardcoded light text). `data-theme` on all
  171 pages flipped to `light`, activating the base light palette.
- **Call 112** — the nav capsule and drawer CTA use the red family
  (`#b3221a → #d92c22 → #ff5a45`), matching the footer hotline.

## Government institutional skin (latest)

The site moved from the agency-portfolio look to a **mature government
presentation** via one new final layer, `assets/css/gov.css` (v1), plus a
small homepage pass:

- **Asset restore first**: the Dec-1 recycle had wiped `assets/img`,
  `assets/js`, `assets/fonts`, `assets/vendor` and `refresh.css` /
  `expansion.css`; all restored from the /tmp snapshot before styling.
- **Header**: the floating glass pill is now a full-width, flat white
  sticky bar — 3px green top rule, hairline bottom border, centered links
  with underline states, flat white More dropdown, quiet square social
  icons, flat red Call 112 rectangle, flat burger + drawer.
- **Federal utility strip** (`gov-topbar`, injected before the header on
  171 pages by scripts/gov_pass.py): deep-green band, mini flag mark,
  "Federal Republic of Nigeria", Emergency 112 link, nema.gov.ng link.
- **Typography**: display flipped from Space Grotesk to an institutional
  serif stack (Georgia/Times) by overriding the `--display`,
  `--font-display` and `--cin-font-display` tokens; Inter body and
  IBM Plex Mono meta retained; headline scale reduced and letter-spacing
  normalised.
- **De-gimmicked**: film grain, chapter rail (00-07), HUD labels, scroll
  cue, sequence progress bar, news captions, Ken Burns, scroll-reveal
  animations, 3D photo rotation and the auto-scrolling awareness rail are
  all neutralised (rail is now manually scrollable).
- **Homepage hero**: the 410svh scroll-driven photo sequence is replaced
  by one static official banner (first frame photo, flat veil, serif
  headline, factual tagline); the sequence JS was removed from index.html.
- **Copy formalised**: hero tagline and section headlines rewritten in
  plain government register (About the agency / The work, in numbers /
  Latest news and operations / Reports and publications / Frequently
  asked questions / Get emergency alerts).
- **Interior pages**: page-hero flattened to a dark green band with a
  green base rule; ticker kept as an official alert band; buttons, cards
  and footer hotline de-glossed; ghost chapter numerals off.
- Patched by scripts/gov_pass.py: gov.css link + topbar injected into
  188 pages (index-cinema.html kept as the old reference).

### Gov pass QA round (same day)

Vision-checked via headless-Chromium screenshots + VLM review; fixes folded
back into gov.css: dropdown given a stronger border/shadow separation; the
decorative arrow disc removed from the Call 112 capsule; ticker given wide
edge fades (mask-image, mobile-tuned), a separated SIMULATED ALERTS label
block and calmer item spacing; mobile utility bar collapses to a single
"Emergency? Call 112" line (white, cinema-link specificity fixed —
body.cinema a was out-ranking the strip links); hero eyebrow/tagline gained
a text-shadow over the photo. Verified: 0 console errors, no horizontal
overflow at 390px, all pages 200.

## Site-wide professional type system — Montserrat (latest)

Context: after the Cyphra-light refresh (pill buttons, rounded glass cards,
green hover glow, mono section tags — cyphra.css on index + locations) and
the Cyphra motion pass (card hover lift + scroll-reveal `.rv` recipe with
stagger and prefers-reduced-motion guard), the whole site now moves to one
professional, mature type system at the request of the site owner:

- **`assets/css/fonts.css`** — new site-wide type authority, loaded as the
  LAST stylesheet on all 189 HTML pages. Self-hosted **Montserrat variable**
  (wght 100-900, latin, plus the italic variable) for display + headings +
  body, **IBM Plex Mono** for HUD micro-labels, timestamps and data chips.
  It overrides every earlier font token at equal specificity via cascade
  order: `--font/--mono` (braviq.css), `--font-sans/--font-mono/
  --font-display` (refresh.css), `--display` (paper.css),
  `--cin-font-display/--cin-font-mono` (cinema.css body.cinema) and the
  body.cyphra token block (cyphra.css).
- **Retired families**: Clash Display, Satoshi and JetBrains Mono (the Cyphra
  font files) are fully removed — 9 woff2 files deleted, @font-face blocks
  stripped from cyphra.css, preloads swapped to montserrat-var.woff2 +
  ibm-plex-mono-400.woff2. Inter / Space Grotesk remain only as fallbacks.
- **Hardcoded selectors updated**: `.nav .brand__name`, `.nav .brand__sub`
  and `.nav__cta` in braviq.css + chrome.css now lead with Montserrat.
  Subpage nav brand lockup stays IBM Plex Mono by design (cinema.css
  body.cinema rule, unchanged).
- **Legacy WordPress mirror pages** (20 pages with the external Jannah
  theme) get a `<style id="nema-montserrat-override">` block injecting
  Montserrat with !important on text selectors; icon elements (i/span) are
  untouched so icon fonts keep working.
- Applied by scripts/apply_montserrat.py (idempotent); cache-busting
  versions bumped (cyphra v3, braviq v6, chrome v5).
- **QA**: regression expanded to 38 checks (fonts.css load order, Montserrat
  400/600/900 + Plex 400/600 document.fonts checks, retired faces absent,
  computed stacks on index/locations/about/news article/WP mirror body +
  h1 + kicker, pills, radii, Leaflet, overflow at three viewports) —
  38/38 PASS. VLM screenshot review: geometric sans confirmed rendering,
  professional and clean, no layout regressions.

## Navbar wordmark trim (latest)

Removed the "Nigeria" wordmark beside NEMA from the top navbar brand
lockup on all 172 pages that had it (scripts/remove_nav_nigeria.py) — the
nav now shows the round agency badge + "NEMA" only. The footer lockup is
untouched: its <span class="brand__sub">National Emergency Management
Agency</span> spells out the full agency name (different content, kept for
context/accessibility). QA: 38/38 regression checks pass, VLM review of
index + interior navbars confirms clean alignment.

## Navbar NEMA wordmark — bold + big (latest)

Following the "Nigeria" trim, the nav wordmark is now a proper brand
statement: Montserrat weight 800 (ExtraBold), 1.45rem (23.2px) desktop /
1.15rem mobile, letter-spacing tightened to 0.04-0.08em (was 0.22-0.3em).
Unified across all layers — braviq.css + chrome.css + cinema.css + cyphra.css
— and the interior nav wordmark switched from the mono HUD face to
Montserrat so weight 800 is a real cut, not faux-bold (IBM Plex Mono tops
out at 600). cinema.css rule scoped to body.cinema .nav so the footer
lockup keeps its original mono treatment. Cache versions bumped
(braviq v7 / chrome v6 / cinema v2 / cyphra v4). QA: 38/38 regression,
computed-style asserts on index + interior + mobile (no 390px overflow),
VLM review confirms balance with the 40px round badge.

## NEMA-logo palette re-skin + animated stats (latest)

Two changes shipped together:

1. **Logo palette everywhere** — colors extracted programmatically from
   assets/img/lovable/nema-logo.png: azure #008ee2 (primary), green #009030
   (secondary), deep navy #00314e, white, black. scripts/logo_palette.py
   remapped the whole green accent system to logo azure (primary #00794e ->
   #008ee2, deep #005c3a -> #005c9e, HUD bright #00c26e -> #00a3f7) across 9
   stylesheets AND the <style> blocks of 188 pages (~22,000 color values):
   kickers, buttons, hover glows, links, hero veil radial, section tints now
   cool navy-hued. Alert reds and warning ambers kept their emergency
   semantics; the interior page-hero eyebrow was also moved from red to azure
   (cinema.css body.cinema .page-hero .eyebrow — red now reserved for real
   alerts only). Two-tone accent system: primary section tags (kicker) azure,
   secondary micro-labels (eyebrow2) logo green with green accent bar; map
   zonal legend/pins green vs headquarters blue vs operations amber.
2. **Stat count-up** — the homepage metric numerals (14,118 / 6 / 24)
   now count from 0 with an easeOutCubic 1.4s animation when the stats
   section scrolls into view (IntersectionObserver, scripts/add_countup.js
   inline in index.html); the /7 suffix markup is preserved;
   prefers-reduced-motion users get the final values instantly.

QA: regression extended to 47 checks — palette computed-color asserts
(kicker/button azure, eyebrow2 green), count-up armed-at-0 / final-value /
counted-flag asserts, plus the full prior suite. 47/47 PASS. VLM review of
hero/stats/about/locations: coherent azure+green professional look, no
contrast or clash issues (its one flag — red "Find Us" label — fixed and
re-verified).

## Section-label dash trim (latest)

The mono section tags dropped their em-dashes: "01 — About" is now
"01 About" (all six homepage kickers). Prose em-dashes in copy and metadata
untouched.

## FAQ section removed (latest)

The "Frequently asked questions" section is gone from the homepage
(section markup, the 06 chapter-rail entry, desktop + drawer nav links, the
accordion JS block and its scrollspy id), and all 342 nav/drawer links
pointing at index.html#faq were removed from the other 171 pages
(scripts/remove_faq.py). The signup section follows Reports directly.
Regression asserts the removal (no #faq anchors or links anywhere) —
index-cinema.html kept as the untouched reference page.
