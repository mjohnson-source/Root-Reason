# Handoff: Root & Reason | The Experience

Read this first in a new session, then `.hallmark/brand-spec.md`.

## Where things stand
- **Branch:** pull request #2 (`claude/hopeful-mccarthy-ynml96`) is merged into `main`.
- **Site:** a static one-page site in `site/` (`index.html`, `styles.css`, `app.js`, `thanks/`), published by Netlify from `site/` (`netlify.toml`).
- **Copy:** the client's own, used verbatim. Do not rewrite it without asking.
- **This site sets the direction for every Root & Reason asset,** including the existing Base44 app "Root & Reason | The Experience". Do not edit the Base44 app unless the client asks.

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
- Not verified: real Netlify delivery to the inbox, and the Wikimedia photos (the sandbox blocks that host).

## Waiting on the client
1. **The "This is the Year of the Extra Chair" board image,** high resolution. Then:
   - Put the image inside the `data-slot="board"` slot.
   - Set `data-full` on the "View the sample board" button; that enables the viewer.
2. **Stock photographs** to replace the two Wikimedia stand-ins in `data-slot="experience"` and `data-slot="about"`. Update the footer photo credits to match.
3. **Netlify setup:**
   - Turn on form detection.
   - Add an email notification to rootandreasoninfo@gmail.com.
   - Send one test inquiry and confirm it arrives.
4. **Confirm the one added line:** the form hint "If you are still working that out, say so. That is a fine place to begin."

## Suggested next steps
- **`design.md` is written** (repo root): the portable design system for the Base44 app and other assets. Keep it in step with `site/styles.css`.
- **Cover art** (ten illustrated plates from the client) is documented in `design.md` section 9. The files live in `site/assets/cover-art/`, with 8K upscales in `site/assets/cover-art/8k/`.
- Swap in the board and the photos as they arrive.

## Tools in the repo
- **Skills** in `.claude/skills/`: `hallmark` (design and lint), `ui-ux-pro-max` (reference), `motion` (Motion AI Kit).
- **Agent** in `.claude/agents/`: `motion-reviewer`.
- **Motion MCP server** in `.mcp.json` (`https://mcp.motion.dev`). Claude Code asks once to trust it. It should connect in a new session; it was blocked mid-session in the last one.
- **Animation packages:** `motion`, `gsap` (3.15.1, pinned; includes every plugin, such as ScrollTrigger and SplitText) and `lenis` (1.3.30, pinned; smooth scrolling, from darkroomengineering/lenis) in `package.json`. The site uses none of them yet. The site has no bundler, so to use one, copy the needed files from its `node_modules/<package>/dist/` folder into `site/` (or load them from a CDN at the exact version).
- **Running the Hallmark render checks in the cloud container:**
  - Install `puppeteer-core` in the scratchpad and point `HALLMARK_PUPPETEER` at it.
  - Point `CHROME_PATH` at a wrapper that runs `/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --no-sandbox`.
  - Serve `site/` locally and pass `--url`.
- **Left from earlier:** `21st.dev` is still in the Default environment's allowed hosts, with a saved key. The client cancelled that install; remove both if no longer wanted.
