# Short Stack #44 — Mon, Dec 14, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. OpenAI's GPT-6.3 Astra can watch, listen and work on one task for a day
OpenAI released GPT-6.3 Astra on Dec 11 in ChatGPT, Codex and the API. It's the first Astra that takes in audio and video directly, and a new Persistent mode keeps working on one request for hours, up to 24 in the API beta. OpenAI says it tops Gemini 4 Neon and Claude Fable 5.2 on Terminal-Bench 4.1 (67.3%) at a tenth of Fable's cost per task (vendor benchmark). Plus, Pro and Business plans get 3x the usage they had on GPT-6.2 Astra.
**Try this in 10 min:** In the Responses API, set the model to `gpt-6.3-astra`, send a short product demo recording, and ask whether the narration matches each step on screen.
Source: https://openai.com/index/introducing-gpt-6-3-astra/
Image: /issues/issue-044/pick-1.svg | Illustration: a black eye outline holding a cobalt sound wave, ringed by a long cobalt arc

### 2. Ask Claude why your build failed without pasting the error
Since Dec 13, Claude's VS Code extension can look up recent commands you ran in the integrated terminal, their output, and which files you have open in tabs. In Auto, Plan or Bypass permissions mode it may look without asking; in Manual or Accept edits mode it asks first. Permission rules can require approval each time or switch access off. Not available with third-party providers or telemetry off.
**Try this in 10 min:** Update the Claude Code extension, run a build you know will fail, then type "why did my build fail?" in the Claude panel.
Source: https://claude.com/changelog/vs-code-reads-terminal-and-tabs
Image: /issues/issue-044/pick-2.svg | Illustration: a black terminal window linked by a dotted cobalt line to a cobalt chat bubble

### 3. Krea's agent in Illustrator now drops in real vectors
Krea's Dec 11 update lets its Agent in Illustrator place SVG vectors straight into your document, so you can edit the result with the pen tool instead of tracing a raster. The update also adds Gemini 4 Neon to the Agent and two new video models.
**Try this in 10 min:** In the Krea panel in Illustrator, ask the Agent for a two-color icon set, then click one icon with the Direct Selection tool and check how clean its anchor points are.
Source: https://www.krea.ai/docs/changelog
Image: /issues/issue-044/pick-3.svg | Illustration: a cobalt bezier curve with black anchor squares and handles

### 4. Runlayer raises $90M to keep company agents in check
Runlayer, an MCP gateway and control layer for enterprise AI founded by three people who met at Zapier, raised a $90M Series B led by ICONIQ on Dec 10. It's the company's third round in 12 months, bringing total funding to $132M. Satya Nadella, Mustafa Suleyman and Jeff Weiner invested personally. Runlayer says Klaviyo employees built 750 agents on it in two months (company claim).
**Try this in 10 min:** List every MCP server and tool your agents can reach today, and mark each one that can write, send or delete.
Source: https://www.runlayer.com/blog/series-b
Image: /issues/issue-044/pick-4.svg | Illustration: a cobalt shield in the middle of black lines running out to small black squares

### 5. A machine check passes on OpenAI's claimed Riemann proof
On Dec 12, OpenAI posted a 145-page manuscript claiming the extended Riemann hypothesis to its public github.com/openai/math repo, along with a formal proof in Lean. Waterloo mathematician Michael Rubinstein reran the check with Claude Code: all 1,083 files compiled and every check passed. He notes that only shows the Lean statements follow from Lean's axioms. People still have to confirm the statements say what the hypothesis says.
**Try this in 10 min:** Open live.lean-lang.org, ask any AI model for a Lean 4 proof that addition of natural numbers is commutative, and paste it in to watch the checker accept or reject it.
Source: https://www.math.uwaterloo.ca/~mrubinst/openai_erh/
Image: /issues/issue-044/pick-5.svg | Illustration: black dots lined up on a vertical cobalt line over a faint grid

---

**Also notable:** Cloudflare released Clef 2, an open-weight decision model (Apache 2.0) that reads up to 32 images per request at $0.24 per million input tokens. https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
