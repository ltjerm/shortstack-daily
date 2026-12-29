# Short Stack #55 — Tue, Dec 29, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Anthropic pulls Claude Desktop's hidden device check
Anthropic says it removed a fraud prevention test from Claude Desktop that ran on fewer than 10% of Free, Pro, Max, and Ultra accounts, and none on Team or Enterprise. Researchers found the encrypted module, called Umber Finch, in builds shipped Dec 15–28. Anthropic says the test was meant to catch bulk fake accounts and resellers, didn't read chats or documents, is now off for everyone, and that it is deleting the data collected.
**Try this in 10 min:** Update Claude Desktop, then read and run `python3 umber_finch_check.py` from the Umber-Finch-check repo to see whether the module ever started on your machine.
Source: https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude
Image: /issues/issue-055/pick-1.svg | Illustration: a cobalt desktop window with a small black padlock module being lifted out by a cream tab, beside a crossed-out radar sweep

### 2. FastAPI now ships its own MCP server
FastAPI 0.169.0 (Dec 27) adds MCP support powered by FastMCP, and it hit the Hacker News front page Dec 28. Call `app.mcp()` and your app serves an MCP endpoint at `/mcp`; decorate a function with `@mcp.tool` and its docstring and type hints become the tool description that Claude, Codex, or other clients see.
**Try this in 10 min:** Run `uv add "fastapi[standard,mcp]"`, add one `@mcp.tool` function, start `uv run fastapi dev`, then list it with `uv run fastmcp list http://127.0.0.1:8000/mcp`.
Source: https://fastapi.tiangolo.com/tutorial/mcp/
Image: /issues/issue-055/pick-2.svg | Illustration: a black server block with a cobalt plug socket, connected by cream cables to three small tool tiles

### 3. Claymation turns three.js scenes into stop-motion clay
Claymation (MIT) was #1 on Hacker News on Dec 28. Draw a shape in the browser and it swells into a clay creature that blinks and walks, with no install and nothing uploaded. Install it as a skill and Claude Code, Codex, or Cursor writes a whole clay scene in three.js and renders an MP4. Every shape is made in code, with no downloaded models and no video AI.
**Try this in 10 min:** Run `npx skills add fournarin/claymation` (Node 22.20+), then ask your agent for "a clay cat asleep on a windowsill in the rain, as a loop."
Source: https://github.com/fournarin/claymation
Image: /issues/issue-055/pick-3.svg | Illustration: a lumpy cobalt clay blob with two round eyes standing on a cream sheet, next to a black stylus drawing a loop

### 4. Mistral asks Vibe users to rotate credentials after a breach
Mistral told affected customers that an unidentified third party reached a limited number of Vibe sandboxes created Nov 3–4, BleepingComputer reported Dec 28. Mistral says it can't confirm exactly what was copied; depending on use, that could include GitHub source code, uploaded files, and session history. It started emailing customers Dec 24 and says the attack was contained within hours.
**Try this in 10 min:** List every token you've pasted into a cloud agent sandbox, rotate any that live longer than a day, and swap in short-lived, repo-scoped tokens.
Source: https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/
Image: /issues/issue-055/pick-4.svg | Illustration: a cream sandbox tray with a cracked cobalt wall, and a black key on a circular rotate arrow beside it

### 5. Meta open-sources Stem Fission for splitting songs
Meta's Stem Fission (MIT) splits a song into vocals, drums, bass, and other, and was a Show HN on Dec 28. The large model has 1,034M parameters and needs about 7 GB of VRAM; a 444M small model runs about 40x faster. The authors report a state-of-the-art 14.97 dB average cSDR on MUSDB18-HQ.
**Try this in 10 min:** Run `uv tool install --python 3.12 git+https://github.com/facebookresearch/stem-fission` and split a WAV of a track you have rights to.
Source: https://github.com/facebookresearch/stem-fission
Image: /issues/issue-055/pick-5.svg | Illustration: one thick black waveform splitting into four parallel bands in cobalt, black, cream outline, and light cobalt

---

**Also notable:** Lava says an attacker breached Ansible Galaxy's production infrastructure, Red Hat confirmed an incident Dec 28, and Galaxy is offline; anyone who pulled collections since Dec 7 should verify them. https://lava.security/blog/ansible-galaxy-compromise

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
