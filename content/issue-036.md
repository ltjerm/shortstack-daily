# Short Stack #36 — Wed, Dec 2, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Amazon releases Ergo, an open-weights coding model you can use in Claude Code or Codex
Amazon released Ergo on Dec 1. It's a 1.1T-parameter mixture-of-experts model (55B active) with a 1M-token context. Weights are on Hugging Face under a free license that allows commercial use. On Bedrock it costs $1/$3 per million input/output tokens. Amazon says it runs at 400+ tokens per second and leads U.S. open-weights models on its coding benchmarks.
**Try this in 10 min:** Point Claude Code or Codex at Ergo on Bedrock, hand it one small bug, and compare time and cost with your usual model.
Source: https://www.aboutamazon.com/amazon-ergo
Image: /issues/issue-036/pick-1.svg | Illustration: an open cobalt box releasing code brackets

### 2. Codex can now use a browser and desktop in the cloud to test what it builds
OpenAI said Nov 30 that Codex Cloud can control a browser and desktop to test features or reproduce bugs. You can watch it work, try the app through a private preview link, or SSH in. It's for Plus, Pro and Business users, though not every cloud task gets it yet.
**Try this in 10 min:** Start a Codex Cloud task in the Default environment with no repo, ask for a tiny browser game, and open the preview link.
Source: https://the-decoder.com/codex-gains-browser-and-desktop-control-letting-it-build-and-test-web-apps-autonomously/
Image: /issues/issue-036/pick-2.svg | Illustration: a cloud above a browser with a cobalt cursor

### 3. Baidu open-sources a model that redraws any image as editable SVG
Baidu released Unlimited-SVG on Dec 1. It turns an image into an editable SVG with about 0.5B active parameters, so it runs locally on one NVIDIA GPU. Code and weights are MIT-licensed on GitHub and Hugging Face.
**Try this in 10 min:** Upload a logo or a whiteboard sketch to the Hugging Face demo, then open the SVG in Figma and check the layers.
Source: https://github.com/baidu/Unlimited-SVG
Image: /issues/issue-036/pick-3.svg | Illustration: a picture turning into a cobalt vector path

### 4. Google now lets you run Antigravity inside other agent tools
Google rewrote Antigravity's terms after a viral ban. You can now wrap the unmodified harness in a third-party UI, call it as a tool or subagent from another harness, or run its CLI headless. Reusing its OAuth tokens elsewhere, raw model proxying and account pooling are still banned. Violations now cost only Antigravity access, not your Google account.
**Try this in 10 min:** If another agent setup calls Antigravity, read section 6 of the new terms and confirm you use the official harness, not copied tokens.
Source: https://9to5google.com/2026/11/30/google-antigravity-terms-account-bans/
Image: /issues/issue-036/pick-4.svg | Illustration: a cobalt puzzle piece beside a terminal window

### 5. DeepMind's open CellGemma model predicts how cells react to drugs
Google DeepMind released CellGemma on Dec 1, an open model built on Gemma 4 E4B. Trained on 564M+ cell states, it predicts how human cells respond to drugs, immune signals and CRISPR edits, and runs on one workstation GPU. It helped researchers find drugs that made resistant tumor cells respond to CAR T therapy, confirmed in the lab.
**Try this in 10 min:** Read the CellGemma model card on Hugging Face to see how a small open model gets packaged for non-ML scientists.
Source: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/
Image: /issues/issue-036/pick-5.svg | Illustration: round cells around a cobalt capsule

---

**Also notable:** As of Dec 1, Gemini API calls to gemini-2.5-pro route to gemini-3.8-flash and gemini-2.5-flash to gemini-3.5-flash-lite, at the new models' rates. https://aistudio.google.com/docs/changelog

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
