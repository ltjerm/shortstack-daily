# Short Stack #51 — Wed, Dec 23, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Moonshot AI launches Kimi K3.2 Flash with 1M context
Moonshot AI rolled out Kimi K3.2 Flash on Dec 22, its first smaller model for fast everyday work. It offers a 1M-token context window with native image and video inputs across Kimi Work, Kimi Code, Kimi.ai, and the Kimi app (API and open weights follow). Announced API pricing: $0.30/M input, $1.20/M output, $0.006/M cached input. Moonshot pitches it for parallel subagents under K3.1 Pro.
**Try this in 10 min:** Open Kimi.ai or Kimi Code, drop in a long spec or UI clip, and ask for a prioritized checklist.
Source: https://www.kimi.ai/blog/kimi-k3-2-flash
Image: /issues/issue-051/pick-1.svg | Illustration: a central cobalt diamond orchestrating parallel cream and black task tiles along fast tracks

### 2. Lovable moves every preview to OJ, its Rust dev server
Lovable finished moving all previews from Vite to OJ, its Rust dev server with embedded V8 and Deno isolates, on Dec 22. In its 72-hour production report (vendor-reported, not an identical-load test; OJ served ~1.6x as many loads), median first paint fell from 16.5s to 9.1s, hot-update errors from 5.04 to 0.83 per 100 loads, and median resident memory from 933MiB to 409MiB. Apps run 2 processes instead of 6.
**Try this in 10 min:** Open a Lovable project, tweak a component style, and time the live preview reload.
Source: https://lovable.dev/blog/every-preview-runs-on-oj
Image: /issues/issue-051/pick-2.svg | Illustration: a bold cobalt hexagon core linking two cream and black browser frames with a refresh arc

### 3. Cognition brings Devin to iPhone and iPad
Cognition launched Devin on the iOS App Store on Dec 22, leaving beta. Sessions run on cloud computers, so coding keeps going after you close the app. Push pings flag blockers in a "Needs" view with PRs attached for review, merging, or live voice sessions on the go. Cognition says a Devin bot built its Android app, now in open testing on Google Play.
**Try this in 10 min:** Check the Devin iOS listing and pick one small bug or PR review you'd hand off from your phone.
Source: https://tech.yahoo.com/ai/copilot/articles/cognition-brings-ai-coding-agent-164150853.html
Image: /issues/issue-051/pick-3.svg | Illustration: a minimal black phone frame showing a cream merge fork synced to a cobalt cloud node

### 4. Deepnote tests 5 coding agents on 250 data apps
Deepnote gave Claude Code, Snowflake Cortex Code, Codex, Gemini CLI, and Databricks Genie Code 50 identical one-sentence prompts against 10 GB of simulated company data. Only 6.8% (17 of 250) answered all five hidden questions without detected data errors. Claude Code led at 3.46/5 ($1.23 mean), while Codex matched Gemini (3.00 vs 2.99) at 13x lower cost ($0.35 vs $4.62) and 2.0% vs 52.1% serious errors.
**Try this in 10 min:** Spot-check two headline numbers from an AI-generated chart against raw source rows.
Source: https://deepnote.com/research/data-apps-benchmark
Image: /issues/issue-051/pick-4.svg | Illustration: five cobalt and black bars inside a cream card frame inspected by a magnifying glass reticle

### 5. LLScenes drops 2,000 editable Blender scenes by Codex
Researchers from UC Irvine, UCSD, UPenn, and LLLab released LLScenes (arXiv Dec 21): 1,000 outdoor and 1,000 indoor editable Blender scenes modeled from real-world scans by Codex with GPT-6.3 Astra at xhigh reasoning. Inference averaged ~$10 per scene. The CC BY 4.0 release spans ~1.9M mesh parts, 2.4B polygon faces, and 1.4M camera views, with camera trajectories and GLB exports.
**Try this in 10 min:** Browse the LLScenes paper and grab one sample GLB to inspect its separated meshes in Blender.
Source: https://arxiv.org/abs/2612.34577
Image: /issues/issue-051/pick-5.svg | Illustration: an isometric room of cobalt and cream blocks on a black plane lit by two camera cones

---

**Also notable:** SAP entered exclusive talks to acquire Pigment (terms undisclosed; Axios reported €3B), Pickle raised $73M, and Stanford opened CS329Z: Engineering AI Agents at cs329z.stanford.edu. https://news.sap.com/2026/12/sap-to-acquire-pigment-deliver-autonomous-enterprise-planning/

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
