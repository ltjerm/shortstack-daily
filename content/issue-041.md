# Short Stack #41 — Wed, Dec 9, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Nano Banana 3 lets you edit one object without touching the rest
Google released Nano Banana 3 on Tuesday. Tap, doodle or describe an object to edit just that piece. It adds transparent backgrounds, hex-code recoloring and steadier multi-turn edits. Google Cloud says the API can also split images into layers and output layered SVGs, at Nano Banana 2.1's price ($0.034 per 1K image).
**Try this in 10 min:** In Gemini, generate a product shot, ask for a transparent background, then recolor one object to your brand's hex code.
Source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/
Image: /issues/issue-041/pick-1.svg | Illustration: one cobalt object lifted out of a black-outlined scene

### 2. Meta's Muse Ember 1.1 is free through Dec 15
Meta shipped Muse Ember 1.1, its low-cost agent and coding model. It's free through Dec 15, then $0.07/$0.35 per million input/output tokens, with no long-prompt premium. Meta says it costs about $0.077 per task at max reasoning on Artificial Analysis, down from $0.116 for Ember 1.0.
**Try this in 10 min:** Point one subagent at `muse-ember-1.1` on the Meta Model API while it's free and compare it with your current cheap model.
Source: https://research.meta.ai/blog/muse-ember-1-1
Image: /issues/issue-041/pick-2.svg | Illustration: a small cobalt ember next to a falling price bar

### 3. MiniMax says its open-source coding harness matches Claude Code with 57% fewer tokens
MiniMax added a technical report to its MIT-licensed MiniMax Code repo on Dec 8. It ran one M4 model through eight harnesses on 230 tasks: top scores were close, but token cost per task varied nearly threefold. MiniMax says its harness matched Claude Code's quality with 57% fewer tokens (vendor benchmark).
**Try this in 10 min:** Install the CLI from the README, bring your own API key, and run `mcode` on a bug you already fixed in another agent. Compare tokens.
Source: https://github.com/MiniMax-AI/minimax-code
Image: /issues/issue-041/pick-3.svg | Illustration: eight black harness rings around one cobalt core

### 4. Hermes Agent 1.0 is out of beta and can run while you're away
Nous Research released Hermes Agent v1.0.0, "The Olympus Release," on Dec 8. The open-source agent gets a redesigned Desktop and Webapp, starts at login, resumes subagents after crashes and manages all MCP servers on one screen. Remote agents can now work on your computer, off by default and only with permission. Nous says caching changes cut API spend ~15%.
**Try this in 10 min:** Run `hermes update`, open the new MCP screen, and schedule one job that drops a daily summary in the Inbox.
Source: https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0
Image: /issues/issue-041/pick-4.svg | Illustration: a black desktop window with a cobalt agent loop running inside

### 5. Sakana's AutoSim gets coding agents to write physics simulators from data
Sakana AI open-sourced AutoSim on Dec 9. Give it data from a physical system, and coding agents like Claude Code or Codex write and revise a full, readable simulation program checked against held-out data. Sakana's paper reports the lowest median final-step error on 9 of 20 datasets among the methods compared.
**Try this in 10 min:** Open an example on the AutoSim page and step through how one simulator changed version by version.
Source: https://pub.sakana.ai/autosim/
Image: /issues/issue-041/pick-5.svg | Illustration: a cobalt wave path traced over a black grid of data points

---

**Also notable:** The New York Times sued SpaceX's AI unit, alleging Grok was trained on millions of Times articles, and wants those models destroyed. https://www.theverge.com/ai-artificial-intelligence/1051811/nyt-sues-elon-musks-spacex-grok-copyright

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
