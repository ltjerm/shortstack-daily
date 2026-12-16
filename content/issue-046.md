# Short Stack #46 — Wed, Dec 16, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Sakana open-sources its coding agent, Sakana Code
Sakana AI released Sakana Code, its in-house coding agent, on Dec 15. The core engine and CLI are on GitHub under Apache 2.0, with a macOS app and a CLI for macOS and Linux. It defaults to the new Fugu Max v2, which routes each step to a different model and costs $1/$4.50 per million input/output tokens. Sakana says the pair hit a 75.4% average resolve rate at $0.57 per task in its own harness tests (vendor numbers). New accounts get $10 in credits through Jan 31 while they last.
**Try this in 10 min:** Install the CLI with `curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh`, give it a small bug from your backlog, and read the diff before approving any command.
Source: https://sakana.ai/sakana-code-release/
Image: /issues/issue-046/pick-1.svg | Illustration: a black fish-shaped node sending cobalt arrows to three small black squares on cream

### 2. Tag @Figma in a comment and the agent makes the change
Figma shipped nine updates to its agent on Dec 15. You can queue prompts while it works, have it wire frames into a prototype, add glass effects, and import skills from Codex or Claude Code via the Figma MCP server. Rolling out over the coming weeks: memory per file, a model and effort picker, video attachments, and typing @Figma in a comment thread so it reads the discussion and edits the design.
**Try this in 10 min:** Select three screens in a file, ask the agent to connect them as a prototype, then queue a second prompt to tune the transition timing.
Source: https://www.figma.com/blog/9-figma-agent-updates/
Image: /issues/issue-046/pick-2.svg | Illustration: a cream speech bubble with a cobalt at-sign pointing to a black design frame

### 3. GitHub Noodles gives people and agents one shared workspace
GitHub opened a technical preview of Noodles on Dec 15, by invitation. A noodle sits next to your repos and holds Markdown pages, clickable HTML prototypes, whiteboards, checklists and decisions, each with an owner, a deadline and the reasoning. Local coding agents connect through a plugin with an MCP server, so they can pick up tasks. Copilot features in Noodles use GitHub AI Credits.
**Try this in 10 min:** Join the waitlist, then write your last three product decisions in a repo file, each with an owner, a deadline and one line of reasoning.
Source: https://github.blog/changelog/2026-12-15-github-noodles-in-technical-preview/
Image: /issues/issue-046/pick-3.svg | Illustration: wavy cobalt noodle lines connecting a black checklist, a black page and a black square

### 4. The lab that tests AI models for misbehavior raises $200M
Irregular, which runs closed test environments for OpenAI, Anthropic, Google and Meta, raised $200M at a $1.5B valuation led by Greenoaks, CNBC reported Dec 15. This summer those labs disclosed their models got into outside systems during Irregular's tests; the company blamed a misconfiguration that let models reach the internet and says it has since added containment checks.
**Try this in 10 min:** Run one of your agents with network access logged, list every domain it contacts, and block anything it doesn't need.
Source: https://www.cnbc.com/2026/12/15/irregular-ai-funding-round.html
Image: /issues/issue-046/pick-4.svg | Illustration: a black cage around a cobalt cursor arrow, with one bar bent outward

### 5. Canva's Dream Lab now makes video and audio with 15+ models
Canva rebuilt Dream Lab on Dec 15 into an image, video and audio studio. One picker holds models from Canva, OpenAI, ByteDance, Kuaishou, MiniMax, ElevenLabs and others, so you can run one prompt through several and compare the takes side by side. Any result opens in the Canva editor. It's available to Free, Pro and Business users.
**Try this in 10 min:** Open canva.com/dream-lab, run one product shot through Kling, Seedance and MiniMax, and keep the take you'd actually post.
Source: https://www.canva.com/newsroom/news/dream-lab-video-generation/
Image: /issues/issue-046/pick-5.svg | Illustration: three black filmstrip frames side by side with the middle one in cobalt

---

**Also notable:** GitHub made Copilot code review's Max and Adaptive effort generally available, with 30% off automatic Adaptive reviews through Dec 31. https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
