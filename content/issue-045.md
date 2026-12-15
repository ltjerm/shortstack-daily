# Short Stack #45 — Tue, Dec 15, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. OpenAI's Skydive lets ChatGPT drive your Mac while you talk
OpenAI launched Skydive on Dec 14 in the ChatGPT Mac app. Instead of a screenshot loop, it streams live video of your desktop to the model, so it clicks and types while you're still talking. OpenAI says OSWorld 2.1 tasks took about 2 minutes instead of 11 at similar accuracy (vendor numbers). It's for Pro users outside the EEA, UK and Switzerland plus Business Premium, and it draws from your ChatGPT and Codex limits.
**Try this in 10 min:** Update the ChatGPT Mac app, click the Skydive icon, and ask it to circle a setting you can never find. Press Esc twice to stop.
Source: https://openai.com/index/meet-skydive/
Image: /issues/issue-045/pick-1.svg | Illustration: a black cursor arrow diving down a cobalt trail toward a cream desktop window

### 2. DeepSeek's new Flash model runs computer-use agents, weights included
DeepSeek-V4.1-Flash-1214 went live Dec 14 at the same API price; `deepseek-flash` now points to it. It calls tools in parallel and can operate a computer in the background inside harnesses like Claude Code, Codex and OpenCode. DeepSeek reports 61.1 on Terminal-Bench 4.1, up from 39.2 (its own benchmark). Weights are on Hugging Face under the MIT license.
**Try this in 10 min:** Point an agent you already use at `deepseek-flash`, rerun one task it handled last week, and compare wall-clock time and cost.
Source: https://api-docs.deepseek.com/news/news261214/
Image: /issues/issue-045/pick-2.svg | Illustration: three cobalt arrows leaving one black node at once and landing on three black squares

### 3. Kling 4.5 Preview makes 45-second videos, with a cheap draft mode
Kling 4.5 Preview, out Dec 14 for subscribers, generates up to 45 seconds of video with sound in one pass from prompts up to 16,000 tokens, covering shot order, actions and pacing. A new Draft Mode renders at 480p for less, so you can test a scene before paying for 1080p. API access is limited to select customers for now.
**Try this in 10 min:** Write a five-shot storyboard as one prompt, generate it in Draft Mode, and note which shots it reorders or drops.
Source: https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access
Image: /issues/issue-045/pick-3.svg | Illustration: a long black filmstrip with one cobalt frame, running across a cream background

### 4. ClickHouse raises $500M at $25B because agents query a lot
ClickHouse raised a $500M Series E led by Goldman Sachs Alternatives on Dec 14, valuing it at $25B, up from $15B in January. "A single task can trigger hundreds of queries," CEO Aaron Katz said of AI agents. The money goes to Managed Postgres, observability, security and Langfuse, the LLM tracing tool it owns.
**Try this in 10 min:** Log every database query one agent run makes in your app, count them, and multiply by the runs you expect next month.
Source: https://clickhouse.com/blog/clickhouse-raises-500-million-series-e
Image: /issues/issue-045/pick-4.svg | Illustration: a black database cylinder with many thin cobalt lines fanning into it

### 5. Four in five vibe-coded sites fail Google's speed test
Chrome engineer Annie Sullivan looked at about 52,000 sites built on Lovable, Base44, Manus, v0, Bolt and Replit. Only 18.8% passed all three Core Web Vitals on Android, against 52.1% of sites with similar traffic (September Chrome field data, per Search Engine Journal). The fastest group shared three habits: static pages, a hero image in the HTML (not lazy loaded), and under 300 KB of JavaScript.
**Try this in 10 min:** Run your vibe-coded site through PageSpeed Insights, then ask your AI tool to make the home page static and drop lazy loading from the hero image.
Source: https://www.searchenginejournal.com/vibe-coding-platforms-core-web-vitals/601593/
Image: /issues/issue-045/pick-5.svg | Illustration: a black speed gauge with its cobalt needle stuck in the slow zone

---

**Also notable:** In the Claude app on iPhone, iPad and Android, you can now ask Claude to build a Home Screen widget (beta, Pro, Max and Ultra). https://claude.com/changelog/home-screen-widgets-from-claude

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
