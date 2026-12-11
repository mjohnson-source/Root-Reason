# Handoff: Root & Reason | The Experience

Read this first in a new session, then `.hallmark/brand-spec.md`.

## Where things stand
- **Branch:** pull request #2 (`claude/hopeful-mccarthy-ynml96`) is merged into `main`.
- **Site:** a static site in `site/`, published by Netlify from `site/` (`netlify.toml`). Since the redesign it is a landing hub (`index.html`) plus four pages: `experience/`, `gathering/`, `about/`, `plan/`, and `thanks/`. Shared files: `styles.css`, `app.js`, `motion.js`.
- **Copy:** the client's own, used verbatim. Do not rewrite it without asking.
- **This site sets the direction for every Root & Reason asset,** including the existing Base44 app "Root & Reason | The Experience". Do not edit the Base44 app unless the client asks.

## 2026-12 redesign (depth and motion)
- New hero: Noto Serif Display headline, a generated celestial field turning behind the animated emblem, a looping light video, pointer tilt and scroll depth. Motion in `site/motion.js` (GSAP + Lenis from `site/vendor/`). See design.md section 6.
- Generated with Artlist (2,225 credits, approved by the client): `site/assets/hero/` (sky, roots, light loop), five HD plates in `site/assets/cover-art/hd/`, two photographs in `site/assets/photos/` that replace the Wikimedia stand-ins.
- The sample section now shows the Base44 participant app as "The companion app", a six-phase timeline that links to the published app. **That copy is a draft and needs the client's approval.** The phases come from the app itself (read only; the app was not changed).
- **Multi-page split (client's request):** the long scroll was too long. The landing page now stands alone: the hero plus four numbered doors. Each page ends with a "Next" band to the following page.
- **Gathering page animation:** `site/assets/gathering/` holds a 10s draw-on film (the Rooted Horizon plate drawing itself, Kling 4.0) that hands over to an 8s breathing loop (Kling 3.0), as MP4 and WebM, plus the finished still for reduced motion, data saver and no-JS. Logic in `motion.js` block 2b.
- **Richer photographs** (second Artlist batch, 4,650 credits approved by the client): `gathering-table` (Experience), `card-exchange` (Gathering), `room-dusk` (About), `invitation` (Plan) in `site/assets/photos/`. They are AI-generated; the group photo shows generated people, not real guests. The two older photos were removed.
- **Vision board:** the client's "This is the Year of the First Envelope" board is in `site/assets/board/` and wired into the gathering page and its viewer.
- The client also sent `Root-and-Reason-Individual-PNGs.zip`: the same ten plates at the same size, plus four jewel-tone roundels (Excavate, Name, Refine, Apply, 192px) and a Studio-Logo lockup. Not used yet.

## Brand and design
- Governing source: the client's *Root & Reason Digital Style Guide* (Grimoire Refined). Its rules are summarised in `.hallmark/brand-spec.md`.
- Palette triad: Deep Navy `#0D1B2A`, Warm Ivory `#F6F3EC`, Soft Gold `#C8A96A`. Noto Serif headings, Inter body.
- All colours and fonts are tokens in `site/styles.css` `:root`. Its first lines are the Hallmark stamp and the recorded waivers.
- **Logo animation (hero):** five layers cut from the client's PNG, in `site/assets/logo/` (`horizon`, `sky`, `roots`, `wordmark` plus the full `logo`). CSS only: horizon draws, sun rises clipped to its disc, rays open while roots grow, wordmark settles (about 4s). Reduced motion shows the finished mark.
- Decisions already made with the client:
  - Snowfall dropped: it made the whole offering read as a winter event.
  - Spaced capitals avoided except the logo wordmark; labels are sentence case.
  - The board viewer is the browser's native dialog; no PhotoSwipe.
  - "Ways to Host" buttons preselect the facilitation choice; the general "Plan a gathering" selects none.

## Verified in this session
- Hallmark `sloplint --render`: 0 FAIL.
- axe: no violations at 390 and 1440.
- Form: errors beside fields; a failed send keeps entries; one inquiry per send while in flight; confirmation only after a 200.
- No sideways scroll at 200% zoom; reduced motion and scripting off both work.
- Not verified: real Netlify delivery to the inbox, and the companion app link (the sandbox blocks the base44.app host, so the app was read from its source, not seen).

## Waiting on the client
1. **Approval of the companion app timeline copy** on the gathering page (draft).
2. **The studio's own photographs**, if wanted, to replace the generated ones.
3. **Netlify setup:**
   - Turn on form detection.
   - Add an email notification to rootandreasoninfo@gmail.com.
   - Send one test inquiry and confirm it arrives.
4. **Confirm the one added line:** the form hint "If you are still working that out, say so. That is a fine place to begin."

## Suggested next steps
- **`design.md` is written** (repo root): the portable design system for the Base44 app and other assets. Keep it in step with `site/styles.css`.
- **Cover art** (ten illustrated plates from the client) is documented in `design.md` section 9. The files live in `site/assets/cover-art/`.
- Swap in the board and the photos as they arrive.

## Tools in the repo
- **Skills** in `.claude/skills/`: `hallmark` (design and lint), `ui-ux-pro-max` (reference), `motion` (Motion AI Kit).
- **Agent** in `.claude/agents/`: `motion-reviewer`.
- **Motion MCP server** in `.mcp.json` (`https://mcp.motion.dev`). Claude Code asks once to trust it. It should connect in a new session; it was blocked mid-session in the last one.
- **Animation packages:** `motion`, `gsap` (3.15.1, pinned; includes every plugin, such as ScrollTrigger and SplitText) and `lenis` (1.3.30, pinned) in `package.json`. The site uses GSAP, ScrollTrigger, SplitText and Lenis, copied into `site/vendor/`. The site has no bundler, so to use one, copy the needed files from its `node_modules/<package>/dist/` folder into `site/` (or load them from a CDN at the exact version).
- **Running the Hallmark render checks in the cloud container:**
  - Install `puppeteer-core` in the scratchpad and point `HALLMARK_PUPPETEER` at it.
  - Point `CHROME_PATH` at a wrapper that runs `/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --no-sandbox`.
  - Serve `site/` locally and pass `--url`.
- **Left from earlier:** `21st.dev` is still in the Default environment's allowed hosts, with a saved key. The client cancelled that install; remove both if no longer wanted.
