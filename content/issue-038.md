# Short Stack #38 — Fri, Dec 4, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. MiniMax M4 is a 2.74T-parameter model at $0.80 per million input tokens
MiniMax released M4 on Dec 3: a natively multimodal mixture-of-experts model with 2.74T total parameters, 66B active per token and a 1M-token context. API pricing is $0.80/$3.10 per million input/output tokens ($0.05 cached). Weights come after safety evaluations, which it hopes to finish "within the next few weeks."
**Try this in 10 min:** Run one real coding task from your backlog through M4 in MiniMax Code and compare the result and cost with your usual model.
Source: https://www.minimax.io/blog/m4
Image: /issues/issue-038/pick-1.svg | Illustration: a grid of black cubes with a few lit up in cobalt

### 2. Gemini API agents can now take new rules mid-conversation without breaking the cache
Google put mid-conversation system instruction and tool changes in preview in the Gemini API on Dec 3, through the Interactions API. Send a `system_input` step before the next user turn to change rules or tools. It outranks user messages, and earlier turns stay cached.
**Try this in 10 min:** In a multi-turn Interactions API session, add a `system_input` step with a new rule (say, "answer in under 50 words") and check the next reply follows it.
Source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-api-mid-conversation-updates/
Image: /issues/issue-038/pick-2.svg | Illustration: chat bubbles with a cobalt rule card in the middle

### 3. You can now edit a live Figma canvas with your team inside ChatGPT
Figma shipped live team collaboration on its canvas inside ChatGPT on Dec 3. Teammates see each other's edits as they happen, make precise changes to text, shapes and layouts, and review feedback together in real time.
**Try this in 10 min:** Install the Figma plugin in ChatGPT, open a small file with a teammate, and have each of you change one layout in the same session.
Source: https://www.figma.com/release-notes/
Image: /issues/issue-038/pick-3.svg | Illustration: a design canvas with two cursors editing shapes

### 4. Copilot code review now flags risky dependencies and licenses in the PR
GitHub added dependency vulnerability and license compliance scans to Copilot code review on Dec 3, in public preview. When a PR adds or updates a package, Copilot names matching GitHub-reviewed advisories, their severity and the first patched version, and flags licenses outside a common allowed set. Both scans are off by default and use AI credits.
**Try this in 10 min:** In repo Settings > Copilot > Code review, turn on both scans, then open a PR that bumps one dependency and read what Copilot says.
Source: https://blog.github.com/changelog/2026-12-03-copilot-code-review-dependency-scans/
Image: /issues/issue-038/pick-4.svg | Illustration: a package box beside a cobalt shield

### 5. Anthropic shows how honeytokens can stop an agent the moment it strays
Anthropic's Frontier Red Team published a Dec 3 write-up on honeytokens: decoy data placed where agents shouldn't go. When an agent reads one, the model's response is aborted on the spot. Claude Enterprise users can set this up with inference hooks, and Anthropic released an open-source Rust implementation.
**Try this in 10 min:** List three places your agents should never read, like a secrets folder, and note where a honeytoken would go in each.
Source: https://www.anthropic.com/research/honeytokens
Image: /issues/issue-038/pick-5.svg | Illustration: a honeycomb with one cobalt cell and an arrow stopped at a barrier

---

**Also notable:** Anthropic's Terraform provider is in beta, so you can manage Claude Platform workspaces, service accounts and Managed Agents resources as code. https://platform.claude.com/docs/en/release-notes/overview

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
