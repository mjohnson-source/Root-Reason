# Root & Reason design system

The portable design system for every Root & Reason asset. It is drawn from the live site in `site/` and the client's *Root & Reason Digital Style Guide* (Grimoire Refined), summarised in `.hallmark/brand-spec.md`.

**Use it for:** the Base44 app "Root & Reason | The Experience", printed and slide materials, email, and any new page.
**If this file and the site disagree,** `site/styles.css` is correct. Update this file to match.
**If either disagrees with the style guide,** the style guide wins.

---

## 1. Direction

A luxury editorial field manual. Mystical in atmosphere, disciplined in structure, human in imagery, exact in instruction.

- Restraint creates the luxury: fewer elements, wide margins, and a strong contrast between serif headings and sans body.
- Empty space is not unfinished space.
- Gold is for detail, not for fields. It works as a fine rule, a border or a single emphasised word.
- Navy is the field for authority moments: the header, the hero, one feature section, the footer.
- Ivory is the reading surface. Parchment marks a change of section or an inset panel.
- Lead with identity, not aesthetics. Never make AI the hero.

### Decisions already made with the client
- **No snowfall or winter motifs** outside the New Year example. They made the whole offering read as a winter event.
- **Sentence case** for labels, buttons and navigation. Spaced capitals appear only in the logo wordmark and the small `Root & Reason` wordmark in the nav.
- **Overlays and image viewers** use the browser's native `<dialog>`, with no lightbox library.
- **Two calls to action:** "Plan a gathering" is the primary action. "Explore a sample gathering" is a text link.
- **The client's copy is used verbatim.** Do not rewrite it without asking.

---

## 2. Colour

### Palette (exact values; do not approximate)

| Token | Hex | Role |
|---|---|---|
| `--color-navy` | `#0D1B2A` | Deep Navy. Dark fields, header, hero, feature section, footer, primary button |
| `--color-navy-2` | `#132539` | Pressed state on navy, slots on navy |
| `--color-navy-3` | `#1B3047` | Hover state on navy |
| `--color-ivory` | `#F6F3EC` | Warm Ivory. Page and reading surface, text on navy |
| `--color-parchment` | `#EDE8DC` | Alternate sections, panels, form surface |
| `--color-parchment-2` | `#E4DDCD` | Image wash behind photographs |
| `--color-charcoal` | `#2B2825` | Body text on light, strong rules |
| `--color-charcoal-2` | `#4A4540` | Secondary text on light |
| `--color-gold` | `#C8A96A` | Soft Gold. Rules, borders, focus on navy, the invitation button |
| `--color-gold-soft` | `#DCC79C` | Gold text and italic accents on navy |
| `--color-bronze` | `#8B6F47` | Muted Bronze. Rules, numerals, ornament on light |
| `--color-brown` | `#4A3728` | Deep Brown. Alternate dark pages (print, slides) |
| `--color-teal` | `#2F5F63` | Dusty Teal. Links, focus rings and checked controls on light |
| `--color-error` | `#8E2F2A` | Error text and invalid borders |

**Supporting jewels, from the style guide and not used on the site yet:** Muted Plum `#5E2D4D` and Moss Green `#4A5B38`.
- Use the jewels sparingly.
- Never use them as long-form backgrounds.
- Never use all three jewels at once.

### Roles (prefer these to raw colours)

```css
--color-paper: var(--color-ivory);
--color-ink: var(--color-charcoal);
--color-ink-2: var(--color-charcoal-2);
--color-rule: color-mix(in oklab, var(--color-bronze) 38%, var(--color-ivory));    /* hairlines on light */
--color-on-navy: var(--color-ivory);
--color-on-navy-2: color-mix(in oklab, var(--color-ivory) 80%, var(--color-navy)); /* secondary text on navy */
--color-rule-navy: color-mix(in oklab, var(--color-gold) 42%, var(--color-navy));  /* hairlines on navy */
--color-focus: var(--color-gold);        /* focus on navy */
--color-focus-light: var(--color-teal);  /* focus on light */
--color-link: var(--color-teal);
```

If the target can't use `color-mix` (some app builders and email clients can't), use these computed values. Each is approximate:

| Role | Approx. hex |
|---|---|
| `--color-rule` | `#CDBFA9` |
| `--color-on-navy-2` | `#C8C8C6` |
| `--color-rule-navy` | `#5D5A4F` |

### Contrast (WCAG 2.x, measured)

| Pair | Ratio | Use |
|---|---|---|
| Charcoal on Ivory | 13.2 | Body text |
| Charcoal-2 on Ivory / Parchment | 8.6 / 7.8 | Secondary text |
| Teal on Ivory | 6.5 | Links, focus |
| Error on Ivory / Parchment | 7.3 / 6.6 | Errors |
| Ivory on Navy | 15.7 | Text on navy |
| Gold-soft on Navy | 10.5 | Accent text on navy |
| Gold on Navy | 7.7 | Labels, borders on navy |
| Bronze on Ivory / Parchment | 4.3 / 3.9 | **Large type only** (numerals, display), rules, ornament |
| Gold on Ivory | 2.0 | **Never for text.** Rules and borders only |

**Rules:**
- Gold text belongs on navy only.
- On light surfaces, bronze is for numerals at display size, rules and ornament, never small text.

---

## 3. Type

**Families** (Google Fonts):
- Noto Serif Display: 300 and 400, plus italics. For `h1` and `h2` only: the display cut of the same family, with finer contrast at large sizes.
- Noto Serif: 400 and 500, plus 400 italic. For `h3`, pull quotes, numerals and every smaller serif setting.
- Inter: 400, 500 and 600.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Serif+Display:ital,wght@0,300;0,400;1,300;1,400&family=Noto+Serif:ital,wght@0,400;0,500;1,400&display=swap">
```

```css
--font-headline: "Noto Serif Display", "Noto Serif", "Iowan Old Style", Georgia, serif; /* h1, h2 */
--font-display: "Noto Serif", "Iowan Old Style", "Palatino Linotype", Georgia, serif;
--font-body: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
```

### Scale (fluid; rem values are at the 360px and 1440px ends)

| Token | Value | Used for |
|---|---|---|
| `--text-display` | `clamp(2.875rem, 1.3rem + 5.4vw, 6.5rem)` | Hero `h1` (46 to 104px) |
| `--text-display-s` | `clamp(2.125rem, 1.4rem + 2.9vw, 3.75rem)` | Large numerals, statement quotes, thank-you `h1` |
| `--text-section` | `clamp(2.25rem, 1.35rem + 3.4vw, 4.25rem)` | Section `h2` (36 to 68px) |
| `--text-title` | `clamp(1.3125rem, 1.15rem + 0.55vw, 1.5625rem)` | `h3`, italic table answers, form intro |
| `--text-lead` | `clamp(1.125rem, 1.02rem + 0.42vw, 1.3125rem)` | Lead paragraphs |
| `--text-md` | `1.0625rem` (17px) | Body |
| `--text-sm` | `0.9375rem` (15px) | Hints, captions, labels, nav links |
| `--text-label` | `0.75rem` | Reserved; avoid for reading text |

| Token | Value |
|---|---|
| `--leading-display` | 0.98 (`h2` uses 1.04) |
| `--leading-head` | 1.12 |
| `--leading-body` | 1.62 |
| `--tracking-display` | -0.022em |
| `--tracking-label` | 0.16em (wordmark-style labels only) |
| `--measure` | 62ch |

### Rules
- **Headings:** `h1` and `h2` in Noto Serif Display 300; `h3` in Noto Serif 400. Never bold. One word of the hero `h1` may be set in italic gold-soft ("*together?*"). Wrap with `text-wrap: balance`. Keep `h1` to about 12ch and section `h2` to about 20ch.
- **Body:** Inter 400 at 17px with 1.62 leading. Paragraphs use `text-wrap: pretty`.
- **Emphasis and pull quotes:** Noto Serif *italic*. This covers closing lines, quoted questions and the footer line. Don't use bold for emphasis.
- **Labels and buttons:** Inter 500, sentence case.
- **Numerals:** Roman numerals (I, II) or counters, set in Noto Serif at `--text-display-s` in bronze.
- **Brand wordmark** (nav only): Noto Serif 14px, uppercase, `letter-spacing: 0.32em`, gold-soft on navy. This is the only place spaced capitals appear.

---

## 4. Space and layout

| Token | Value |
|---|---|
| `--space-2xs` | 0.25rem |
| `--space-xs` | 0.5rem |
| `--space-sm` | 0.75rem |
| `--space-md` | 1rem |
| `--space-lg` | 1.5rem |
| `--space-xl` | 2rem |
| `--space-2xl` | 3rem |
| `--space-3xl` | 4rem |
| `--space-4xl` | 6rem |
| `--section-gap-s` | `clamp(5rem, 3.6rem + 5vw, 7.5rem)` |
| `--section-gap` | `clamp(5.5rem, 3.8rem + 6vw, 9rem)` |
| `--section-gap-l` | `clamp(6rem, 4rem + 7vw, 11rem)` |
| `--container` | 1440px |
| `--gutter` | `clamp(1.25rem, 0.4rem + 3.6vw, 4rem)` (20px on phones) |
| `--gap-columns` | `clamp(1rem, 0.5rem + 1.6vw, 2rem)` |

### Grid
- A 12-column grid sits inside `.container`.
- Text blocks sit on the left half (columns 1 to 5 or 1 to 6).
- Images and panels sit on the right (columns 7 to 12 or 9 to 12), with an empty column between them.

### Breakpoints
| Width | Change |
|---|---|
| 60rem (960px) | Everything collapses to one column |
| 52rem | The nav keeps only its button |
| 40rem | Tables restack as rows |
| 27rem | The nav wordmark hides |

### Pages (since 2026-12)
The landing page (`/`) is the hero alone, with four numbered doors along its foot: The Experience, One gathering up close, About, Plan a gathering. It should fit one screen on a laptop. Every inner page opens with a navy page head (headline left, a plate or photograph right) and closes with an ivory "Next" band linking to the following page, then the navy footer. The gathering page head is full height and plays the draw-on film.

### Section rhythm (within a page)
1. Navy hero
2. Ivory
3. Parchment
4. Ivory
5. One navy feature
6. Ivory
7. Parchment
8. Ivory form
9. Navy footer

Rules:
- Never put two navy sections next to each other.
- Never use more than one navy feature between the hero and the footer.

### Constraints
- No sideways scroll at 390px or at 200% zoom.
- Tap targets are at least 44px.

---

## 5. Shape, rules and depth

| Token | Value | Note |
|---|---|---|
| `--radius-control` | 2px | Buttons and inputs. Nearly square: precise, not soft |
| `--radius-arch` | `999px 999px 0 0` | The arched window: photographs and the threshold motif |
| `--rule-hair` | 1px | All rules and borders |
| `--shadow-lift` | navy at 12% and 45%, long and soft | The form panel and the medallions only |

### Rulework
Structure comes from hairlines, not boxes:

| Rule | Colour | Use |
|---|---|---|
| Strong | `--color-charcoal` | The top rule of a list, table or column set |
| Soft | `--color-rule` | Between items |
| On navy | `--color-rule-navy` | All rules on navy fields |
| Accent | `--color-gold` | Panels (2px top border), statement quotes (1px left border), caption leaders |

**Depth** comes from light and layers, not from boxes: a faint grain on every navy field, a soft gold glow behind the hero emblem, art that moves inside its frame, and one lifted panel (the form).

**Avoid:**
- Cards with shadows.
- Rounded boxes.
- Gradients.
- Icon grids.

---

## 6. Motion

```css
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);
--ease-in: cubic-bezier(0.55, 0, 1, 0.45);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--dur-micro: 120ms;  /* colour changes on links and fields */
--dur-short: 220ms;  /* button states, disclosure chevrons */
--dur-long: 420ms;   /* the gold underline drawing on the invitation button */
```

- Motion is slow and quiet: long `expo.out` settles, nothing bounces, labels never shift on hover.
- **Since the 2026-12 redesign the page moves on scroll,** at the client's request for dimension and movement. `site/motion.js` drives it with GSAP 3.15.1 (ScrollTrigger, SplitText) and Lenis 1.3.30, copied into `site/vendor/` (the site has no bundler).

| Pattern | Where | What happens |
|---|---|---|
| Smooth scroll | Whole page | Lenis, on GSAP's ticker; anchor links glide |
| Line reveal | Every `[data-split]` heading | SplitText masks each line; lines rise 115% with a 0.1s stagger |
| Rise | `[data-rise]`, `[data-stagger]` children, columns, steps, table rows | Fade up 28 to 48px over 1.1 to 1.3s, once |
| Hero entrance | Hero | Headline lines, then lead, aside and actions; the celestial field scales in as the sun rises; the horizon rule draws |
| Hero depth | Hero, on scroll | The text lifts and dims, the emblem eases back, the field and the light drift at their own pace |
| Hero tilt | Emblem, fine pointers only | Up to 8° toward the cursor; the field and light drift the other way |
| Turning sky | Celestial field behind the emblem | One turn every 240s, centred on the sun |
| Parallax in frames | Medallion plates, arched photographs, the sample plate | The art moves inside its frame |
| Drawing lines | How it works, the companion timeline | A gold line scrubs across with scroll |
| Gathering film | Gathering page head | The Rooted Horizon plate draws itself (10s video), then cross-fades into an 8s breathing loop; paused off screen. Reduced motion, data saver, no JS or a refused autoplay show the finished still |
| Doors | Landing page | A gold hairline draws across the top of each door on hover or focus |
| Next band | Foot of each inner page | The link's gold underline grows and its arrow lengthens on hover |
| Nav | Sticky | Transparent over the hero, navy glass after 24px, hides while reading down, returns on the way up; a gold hairline shows reading progress |

- **Under `prefers-reduced-motion: reduce`:** `motion.js` stops before any of the above (nav state only), the light video is removed, the sky doesn't turn, the logo shows finished and photographs sit still. Everything is visible at once.
- **With scripting off** nothing is hidden: the pre-reveal state is set only once `motion.js` has started.
- **The light video** (`assets/hero/light.mp4`, 8s, 105 KB) loads only when motion is allowed and the visitor isn't saving data, and pauses off screen.

### The logo animation (hero signature, about 4.2s)

**Layers.** Five layers are cut from the client's 715 × 910 PNG on one canvas, so they line up exactly. The files are in `site/assets/logo/`:

| File | Content |
|---|---|
| `horizon.webp` | The horizon line |
| `sky.webp` | The sun and its rays |
| `roots.webp` | The roots |
| `wordmark.webp` | The wordmark |
| `logo.webp` / `logo.png` | The full mark (for static use) |

**Centre point.** The emblem's centre is at **49.1% / 48.4%** of the canvas.

**Sequence:**

| Step | Layer | Duration | Starts at | Easing | What happens |
|---|---|---|---|---|---|
| 1 | Horizon | 1000ms | 150ms | `--ease-out` | Scales in from `scaleX(0)` at the centre |
| 2 | Sun | 2700ms | 600ms | linear | Rises 13% inside a clip that hides everything below the horizon (`inset(0 0 51.4% 0)`), held as a disc (`circle(14%)`). At 44% of its run, the clip opens to `circle(53%)` and the rays appear |
| 3 | Roots | 1700ms | 1850ms | `--ease-in-out` | Grow outward: `clip-path: circle(0% → 48% at 49.1% 49%)` |
| 4 | Wordmark | 900ms | 3300ms | `--ease-out` | Fades up 6px |

**Behind the emblem.** On the site, a generated celestial field (`assets/hero/sky.webp`, 3200px, transparent) sits behind the emblem at 400% of its width, its ring centred on the emblem's centre so the sun rises into it. It fades out at the edges with a radial mask and turns once every 240s.

Where that field can't be used (print, the Base44 app), use three concentric hairline arcs in `--color-rule-navy` centred on the same point, at 205% of the emblem's width and 75% opacity: radius 300 solid, radius 390 dotted (`2 9`), radius 480 solid.

**To reuse the animation elsewhere:**
- Copy the markup and the `.emblem` CSS from the site; it is CSS only.
- Use `.emblem--mark` for the version without the wordmark.
- Play it once per visit, on a navy field only.

**Elsewhere, use the static logo:**
- **Nav:** `mark-small.webp` (178 × 202), at 40px.
- **Footer:** `logo.webp`, at 9rem.
- **Favicon:** `favicon.png`, 64px.
- **Background:** always place the logo on navy.

---

## 7. Components

Each component below exists in `site/styles.css`. The class names and their states carry over as written.

### Buttons
| Button | Class | Use | Look | States |
|---|---|---|---|---|
| Primary | `.btn` | On light | Navy fill, ivory label, 52px tall (44px in the nav), Inter 500 | Hover: navy-3. Pressed: navy-2. Focus: 2px teal outline, 3px offset. Disabled: 55% opacity. Busy: `aria-busy` with a progress cursor |
| Invitation | `.btn--gold` | On navy | Transparent fill, 1px gold border, ivory label | Hover and focus: a faint gold wash, and a 1px gold rule draws under the label from left to right (420ms) |
| Text link | `.text-link` | Secondary action | Underlined, 44px tall; on navy, the underline is gold | — |

**Rule:** never put two filled buttons side by side. Pair one button with a text link.

### Links
- Teal, with a 1px underline at a 0.22em offset.
- On hover, the underline thickens to 2px.
- On navy, links are ivory.

### Focus
- Every interactive element shows a 2px outline: teal on light, gold on navy.
- Never remove the outline without a replacement.

### Arched photograph (`.arch`, `.arch-frame`)
- The image sits under a full round top (`--radius-arch`), at 4:5 or 3:4.
- `.arch-frame` adds a bronze hairline border 12px outside the image.
- **Photo treatment:** `filter: sepia(0.18) saturate(0.86) contrast(0.95)`, which gives warm, restrained saturation.
- **Background:** a parchment-2 wash shows if the image fails to load.

### Caption (`.caption`)
- Text sits after a 32px bronze leader line (gold on navy), at 15px in secondary text colour.

### Two-column set (`.ways`)
- A 1px charcoal rule runs across the top.
- A soft hairline separates the two columns.
- Each column holds a large Roman numeral in bronze, then the heading, the body, an italic closing line and a button.

### Phases and definition rows (`.phases`)
- Three columns sit between soft rules.
- Each column has a serif term above a 15px description.

### Steps (`.steps`)
- A numbered list in three columns.
- Each step has a charcoal top rule and a serif counter at display-small size in bronze.

### Question table (`.questions`)
- A real `<table>`.
- The left column holds the occasion, in Inter and the secondary text colour.
- The right column holds the question, in Noto Serif italic at title size in navy.
- Below 40rem the rows restack.

### Statement quote (`.about__question`)
- Noto Serif italic at display-small size, in navy.
- A 1px gold rule runs down the left.

### Disclosures (`.faq`, `.more`)
- Built on native `<details>` and `<summary>`.
- Each row has a 44px minimum height and a soft rule.
- A bronze chevron, drawn with CSS borders, rotates 180° when the row opens.

### Panel (`.panel`)
- A parchment surface with a 2px gold top border.
- Padding is 32px, or 48px at 60rem and wider.

### Form (`.form`, `.field`)
- **Labels:** sit above each field, in Inter 500. A 15px hint follows when needed.
- **Inputs:**
  - 52px tall, with a 2px radius and an ivory fill.
  - The border is charcoal at 72%, and full charcoal on hover.
  - On focus, the outline and border turn teal.
- **Invalid fields:** `aria-invalid="true"` turns the border to the error colour. The message sits right beside the field (`.error`) and reads as a sentence.
- **Radios and checkboxes:**
  - 20px controls in teal, inside a 44px label row.
  - Each option reads as a sentence.
- **Behaviour:**
  - A failed send keeps what the person entered.
  - Only one inquiry can be in flight at a time.
  - The confirmation shows only after a successful response.
  - A status line under the button announces progress and errors.
- **Spam:** a hidden honeypot field (`.hp`).

### Journey (`.journey`, `.phone`) and threads (`.threads`)
The gathering page shows the sample as a progression from the client's Host Call Sheet: three app screens in CSS phone frames (`assets/experience/phone-*.webp`), stepping down left to right, lead to the First Envelope board as step 04. Below it, `.threads` traces three pieces of the board (motif, mantra, first action) back to the app with a gold connector, using crops of the board (`assets/experience/board-*.webp`). Phones rise in turn and each connector draws on scroll; on hover a phone screen scrolls slowly through its full height.

### Asset slot (`.slot`)
- Holds the place of an asset the studio hasn't supplied yet.
- Looks like: a dashed bronze border on parchment, or navy-2 on navy, with a centred serif title and a short note.
- When the asset arrives, put the image inside the slot; it covers the whole slot.

### Image viewer (`.viewer`)
- Built on the native `<dialog>`, full screen on navy.
- A sticky bar holds the caption, a link to the full-size file and a Close button.
- Tapping the image zooms it to 220%.
- Escape closes the viewer, and focus returns to the button that opened it.

### Nav (`.nav`)
- A navy bar 76px tall with a gold hairline under it.
- The mark and wordmark sit on the left; links and the invitation button sit on the right.

### Footer (`.footer`)
- A navy colophon block: the full logo on the left; on the right, the name, an italic gold-soft line, the email address, photo credits and the copyright line above a gold hairline.

---

## 8. Imagery

**Subjects.** Documentary photographs of culturally diverse, thoughtful people, for example:
- Hands writing.
- Notebooks and books.
- Tables and windows.
- Warm interiors in natural light.
- People gathered around a table.

**Treatment:**
- Warm and slightly cinematic.
- Soft contrast and restrained saturation.
- Subtle grain.
- Always inside an arch, a clean rectangle or a bordered panel.

**On the site now (generated, 2026-12):** a group in conversation around a candlelit table (`assets/photos/gathering-table.webp`, Experience), two hands passing a handwritten card (`card-exchange.webp`, Gathering), a long table under an arched window at dusk (`room-dusk.webp`, About), and an open notebook with a fountain pen and candle on linen (`invitation.webp`, Plan). Each has a 900px copy. Swap in the studio's own photographs when they arrive.

**The sample board:** the client's "This is the Year of the First Envelope" collage (`assets/board/first-envelope.webp`, 4:3). It belongs to the New Year example only.

**Avoid:**
- Stock poses.
- Sterile offices.
- Laptop clichés.
- Gradients and cartoons.
- Overtly religious imagery.

**Motifs:** these are structural marks, never clip art:
- The root-light emblem.
- Celestial arcs.
- The arched window.
- Fine gold dividers.
- Small stars and sparks.
- Subtle root linework.
- Overlapping jewel-tone circles, on covers and dramatic moments only.

---

## 9. Cover art

Ten illustrated plates from the client's cover set: gold linework on a dark navy field, each grown from the same root system. They are the illustrated counterpart to the logo. Use them on covers, section openers, slides and print, one plate per surface.

**Files** live in `site/assets/cover-art/`, in three variants that share each plate's canvas, so they line up exactly:

| Variant | Path | Use |
|---|---|---|
| Original navy | `original-navy/<slug>.png` | The default. The artwork pixel for pixel, on its own navy field |
| Transparent | `transparent/<slug>.png` | Gold detail only, for layering over a navy surface of your own |
| Motion layers | `motion-layers/<slug>/upper.png` and `roots.png` | Two layers for animation: the symbol above, the roots below. Four plates only |

`preview.png` in the same folder shows all ten together, and `USAGE.txt` holds the client's notes on the files.

### The plates

| Plate | Slug | Native size (px) | Motif | Motion layers |
|---|---|---|---|---|
| Root Light | `root-light` | 389 × 347 | A half sun on the horizon with rays, over roots. The plate the logo comes from | Yes |
| Rooted Compass | `rooted-compass` | 326 × 417 | A compass star inside concentric rings | Yes |
| Tree of Discernment | `tree-of-discernment` | 369 × 431 | A leafed tree above a half-lit moon | Yes |
| Rooted Horizon | `rooted-horizon` | 321 × 363 | A star at the centre of a full burst of rays | No |
| Rooted Pen | `rooted-pen` | 377 × 390 | A fountain pen nib between laurel sprigs | No |
| Studio Constellation | `studio-constellation` | 482 × 508 | Five linked roundels (mind, document, books, gear, shield) | No |
| Document Collection | `document-collection` | 449 × 474 | Three overlapping documents, one with a compass star | No |
| Drafting Table | `drafting-table` | 371 × 474 | A drafting sheet with charts, and a pen | No |
| Book and Compass | `book-and-compass` | 333 × 345 | An open book under a drafting compass | No |
| Celestial Seal | `celestial-seal` | 361 × 367 | A four-point star inside a ring of rays | Yes |

### Rules
- **Size.** The plates are small (about 320 to 480px wide). Show them at their native size or smaller. Upscaling adds no detail, so for a full-page cover, a slide background or print, ask the client for the original artwork rather than enlarging a plate.
- **Field colour.** The plates' navy is darker than the site's: about `#020F20`, against `--color-navy` `#0D1B2A`. Don't drop an original navy plate onto a `--color-navy` field, because the edge of the plate shows. Either:
  - place the transparent plate on `--color-navy`; or
  - set the original navy plate inside a gold hairline frame or an `.arch`, so the change of field reads as deliberate.
- **Transparent plates** are made for a dark field. On ivory or parchment the gold loses contrast and the edges look rough, so don't use them on light surfaces.
- **One plate at a time.** One plate per cover, slide or section. Don't tile them into an icon grid; the full set appears together only on a contents or index page.
- **Match the plate to the moment:**
  - Root Light: the opening, welcome and title cover.
  - Rooted Compass, Book and Compass: direction, purpose, the question at the centre of a gathering.
  - Tree of Discernment: reflection, choices, the conversation itself.
  - Rooted Horizon, Celestial Seal: closings, commitments, a new season.
  - Rooted Pen, Document Collection, Drafting Table: writing, the take-home materials, planning.
  - Studio Constellation: how the studio and its facilitators work together.
- **Don't recolour them,** crop through the roots, or add jewel tones inside a plate. The roots are what ties the set to the logo.

### HD plates (generated 2026-12)
Five new high-resolution plates in the same visual language, drawn fresh (not upscaled) with Artlist (Nano Banana 3) using Root Light as the style reference. Transparent backgrounds, so they sit on `--color-navy` with no field mismatch.

| Plate | File | Used on the site |
|---|---|---|
| Rooted Compass | `hd/rooted-compass.webp` | Two ways to host |
| Rooted Pen | `hd/rooted-pen.webp` | How it works |
| Rooted Horizon | `hd/rooted-horizon.webp` | One gathering, up close |
| Tree of Discernment | `hd/tree-of-discernment.webp` | Questions hosts ask |
| Celestial Seal | `hd/celestial-seal.webp` | Plan a gathering |

Each is 1600 × 2000 with an 800px copy. On light sections they sit inside a **medallion**: a navy arch with a gold hairline 12px outside it (`.medallion`). The originals above stay the reference for print and for any plate not yet redrawn.

### Animating a plate
- Stack `upper.png` and `roots.png` at the same coordinates and reveal each with a mask or `clip-path`, as the logo animation does (section 6): the symbol first, then the roots growing outward.
- The split falls where the trunk meets the roots. The layers are not separated further, so individual branches and rays can't be animated on their own; that would need the client's original layered illustration.
- Play it once, on a navy field. Under reduced motion, show the finished plate.

### Source
The plates come from the illustrated covers in the client's optimised PDF: Root Light p. 1, Rooted Compass p. 5, Tree of Discernment p. 10, Rooted Horizon p. 20, Rooted Pen p. 29, Studio Constellation p. 34, Document Collection p. 47, Drafting Table p. 53, Book and Compass p. 61, Celestial Seal p. 65.

---

## 10. Voice

- Reflective, not vague.
- Warm, not sentimental.
- Rigorous, not clinical.
- Literary, not decorative.
- Quietly powerful.

**Rhythm.** Follow a longer, layered sentence with a short declaration.

**Never use:** "unlock your potential", "level up", "stand out online", "elevate your presence", "game-changing", "disruptive", "hustle".

**Naming:**
- The full name is "Root & Reason | The Experience". After that, use "Root & Reason".
- The offering is a *reflective gathering*. Never call it "personal branding".
- The person who leads it is a *Root & Reason facilitator*.

**Contact:** rootandreasoninfo@gmail.com

---

## 11. Accessibility baseline

Every asset must meet:
- WCAG 2.2 AA contrast, using the pairs in section 2.
- A visible focus outline on every interactive element.
- A skip link to the main content.
- Tap targets of at least 44px.
- Real headings, lists, tables, `<details>` and `<dialog>`, rather than look-alikes.
- Reduced-motion support. The page works with scripting off: the form posts to `/thanks/`.
- No sideways scroll at 390px or at 200% zoom.

**Status of the site:** axe found no violations at 390px or 1440px.

---

## 12. Adopting this in the Base44 app

Only do this when the client asks. Until then, the Base44 app stays as it is.

1. **Tokens.**
   - Paste the `:root` block from `site/styles.css` into the app's global CSS.
   - Or, if the app uses Tailwind, map the tokens in `tailwind.config` `theme.extend`:
     - `colors`: navy, ivory, parchment, charcoal, gold, bronze, teal, error.
     - `fontFamily`: display and body.
     - `borderRadius`: control is 2px.
     - Spacing follows the scale in section 4.
   - If the app can't use `color-mix`, use the computed values in section 2.
2. **Fonts.** Load the Google Fonts link from section 3.
3. **Surfaces.**
   - App screens use ivory, with parchment panels.
   - Use navy for the app header and one key moment, such as a welcome or the end of a gathering.
4. **Controls.** Restyle buttons, inputs, radios and disclosures to the specifications in section 7, including every state.
5. **Logo.** Use `mark-small` in the header. Use the animated emblem once, on the app's opening screen on navy, and include the reduced-motion fallback.
6. **Example artwork.** The New Year winter palette and the "First Envelope" board belong to that one example. Don't use them as app chrome.
7. **Check before shipping:**
   - Contrast pairs.
   - Focus outlines.
   - 44px tap targets.
   - A width of 390px.
   - Reduced motion.
