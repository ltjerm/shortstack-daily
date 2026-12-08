# Short Stack #40 — Tue, Dec 8, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. OpenAI, Microsoft, Nvidia and Notion want your agent's context to be portable
In a public letter on Monday called Interoperable Context, the four companies committed to adopting and extending standards so knowledge bases, skills, plugins, instructions and documents can move between AI agents. They name MCP, AGENTS.md, Agent Skills and Agent Plugins as the starting point. Conversation histories and memories stay private to each platform. Anthropic isn't on the list.
**Try this in 10 min:** Move your coding agent's house rules into one `AGENTS.md` file at your repo root, then open the repo in a second agent and see how much of it carries over.
Source: https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect
Image: /issues/issue-040/pick-1.svg | Illustration: two agent windows sharing one cobalt context card

### 2. GitHub Copilot Fusion picks the model for every turn
Copilot Fusion is now generally available on all Copilot plans. You choose an effort level (Standard, High or Max) and it decides, turn by turn, which models to use, whether a cheap draft gets judged and repaired by a stronger model, and how hard each one thinks. GitHub says Fusion Max ranks first on the Artificial Analysis Coding Agent Index at about a third of the cost per task of Claude Code with Opus 5.5.
**Try this in 10 min:** Pick Fusion Standard in Copilot, give it a small bug fix you'd normally hand your top model, and compare the result and the cost.
Source: https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/
Image: /issues/issue-040/pick-2.svg | Illustration: a cobalt router splitting one task into three model paths

### 3. Codex can now record a video walkthrough of your change
OpenAI's new Capture plugin for Codex takes screenshots, before-and-after pairs or short videos of your running app, and can attach them to a GitHub pull request or GitLab merge request. You mention `@Capture` and describe what to show. OpenAI's help page says to review every capture for credentials or personal data before uploading.
**Try this in 10 min:** Install Capture from Plugins in Codex, then ask `@Capture` for a before-and-after screenshot of one UI change on a branch with test data.
Source: https://help.openai.com/en/articles/20001731-capturing-screenshots-and-videos-in-codex
Image: /issues/issue-040/pick-3.svg | Illustration: a cobalt record button over a code diff

### 4. Photoshop Beta gets a smoother canvas called Flow Canvas
Adobe posted Flow Canvas on Dec 7 as a Technology Preview in Photoshop Beta. It's new rendering tech for the canvas: smoother on-canvas interactions like crop and rulers, and animated tool feedback for tools like the Eyedropper. Adobe says some changes may be subtle and results depend on your hardware.
**Try this in 10 min:** In Photoshop Beta, go to Preferences > Technology Previews, turn on Flow Canvas, reopen a heavy file, and crop and zoom to see if it feels faster.
Source: https://community.adobe.com/announcements-698/introducing-flow-canvas-in-photoshop-beta-1658883
Image: /issues/issue-040/pick-4.svg | Illustration: a black crop frame with cobalt motion lines

### 5. Ant Group's Ling-3.2-flash weights are out under MIT
inclusionAI published Ling-3.2-flash on Hugging Face: a multimodal mixture-of-experts model with 560B total parameters, 25B active per token, text, image and video input, and a 1M-token context. Its model card says it solves 72.1% of DeepSWE tasks, up from 59.7%. Self-hosting needs a full GPU node, like eight H200-class cards.
**Try this in 10 min:** Read the model card's SGLang recipe and price an 8-GPU node for an hour, then decide whether a hosted API is the better way to test it.
Source: https://huggingface.co/inclusionAI/Ling-3.2-flash
Image: /issues/issue-040/pick-5.svg | Illustration: a grid of black blocks with a few lit cobalt experts

---

**Also notable:** Reuters reports the NSA is weighing restrictions on AI-powered cryptography research, including security clearances for sensitive work, after Google, OpenAI and Anthropic paused parts of their encryption research. https://www.cnbc.com/2026/12/06/nsa-ai-restrictions-cryptography.html

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
