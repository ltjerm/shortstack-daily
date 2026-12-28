# Short Stack #54 — Mon, Dec 28, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Bloodshot turns a whole film into one ~5 MB program
Anomaly open-sourced Bloodshot (MIT, v0.1.0 on Dec 25), a code-first film studio written in Blood. It combines 3D modeling, path tracing, simulation, 2D motion graphics, compositing, editing, and sound mixing. Each film compiles to a single ~5 MB native binary, and frames render independently with deterministic output. It's early, with no backward compatibility promised before 1.0.
**Try this in 10 min:** Run `brew install anomalyco/tap/bloodshot`, build the Celadon example, and render its single 1080p frame of a ceramic cup.
Source: https://github.com/anomalyco/bloodshot
Image: /issues/issue-054/pick-1.svg | Illustration: a black film strip curling into a compact cobalt cube beside a cream clapperboard shape and three stacked frame tiles

### 2. Blood Browser fits a headless browser in one 26 MB file
Context.dev open-sourced Blood Browser on Dec 25 (MIT), a headless browser written from scratch in Blood with no Chromium inside. It returns rendered HTML, Markdown, screenshots, and PDFs, works with Playwright, Puppeteer, and Selenium scripts, and includes an MCP server for Claude Code, Codex, and Cursor. Vendor benchmarks: a 933-page crawl used 29 MB vs. 1,011 MB for headless Chromium; the gap shrinks on heavy sites.
**Try this in 10 min:** Run `npx -y @context-dot-dev/blood-browser markdown example.com` and compare the Markdown with your current scraper.
Source: https://github.com/context-dot-dev/blood-browser
Image: /issues/issue-054/pick-2.svg | Illustration: a small cobalt browser window with three dots shrinking a large black browser outline, beside a stack of thin cream page sheets

### 3. MotionSites' free skill builds sites that play as you scroll
MotionSites published Cinematic Scroll Websites on Dec 25 (MIT), a free skill for Claude Code, Codex, Cursor, or any coding agent. It includes ten scroll designs and the full prompt behind each one. Scrolling acts as the play button: a burger floats apart into labeled layers, a camera dives into an espresso, and scrolling back reverses it.
**Try this in 10 min:** Tell your coding agent to clone the repo, read `plugins/cinematic-scroll-websites/skills/cinematic-scroll-websites/SKILL.md`, and build a scroll site for one product you have.
Source: https://github.com/Motionsites-AI/cinematic-scroll
Image: /issues/issue-054/pick-3.svg | Illustration: a tall cream browser page with cobalt scene panels cascading downward along a black scroll track with a round play marker

### 4. Ant Group's Ling-3.3-flash scores 41 on the Intelligence Index
Ant Group's inclusionAI released Ling-3.3-flash (MIT) over the weekend; TechNode reported it Dec 28 as a Saturday release. The multimodal mixture-of-experts model has 560B total parameters, 25B active per token, and a 1M-token context for text, image, and video. Ant reports 41 on the Artificial Analysis Intelligence Index, up from 30 for Ling-3.2-flash, and a 40% lower hallucination rate on AA-Omniscience.
**Try this in 10 min:** Open the model card, compare its benchmark rows with the model you use now, and decide whether self-hosting 560B is realistic for you.
Source: https://huggingface.co/inclusionAI/Ling-3.3-flash
Image: /issues/issue-054/pick-4.svg | Illustration: a wide cobalt ring of many small black nodes with a few lit cream nodes, rising into four ascending cobalt bars

### 5. Moonotype is a font that runs Lua
Moonotype (MIT, repo created Dec 24) drew 111 points on Hacker News on Dec 26. Type a line of Lua in it and the font draws the output underneath. The interpreter is built from glyph substitution rules, the kind that normally turn "fi" into a ligature, and runs while the browser lays out text. The manual says the page uses no JavaScript.
**Try this in 10 min:** Open the Moonotype manual, click the `print("Moonotype")` example, and edit the program to watch the font redraw the result.
Source: https://moonotype.jross.dev/
Image: /issues/issue-054/pick-5.svg | Illustration: a large cream tile holding an abstract cobalt glyph with cobalt substitution arrows flowing into rows of small black output glyphs below

---

**Also notable:** Vercel put Auto Routing into public beta on AI Gateway on Dec 26: its `vercel/decision` model rates each request as Light, Standard, Advanced, or Frontier and routes to the top-ranked model in that tier, keeping warm prompt caches. https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
