# Short Stack #39 — Mon, Dec 7, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Anthropic and OpenAI say unreleased models found weaknesses in internet cryptography
In a Dec 5 joint statement, Anthropic and OpenAI said researchers testing unreleased models separately found weaknesses in some of the cryptography that protects the internet. They say NIST's post-quantum standards aren't affected and it isn't an immediate public threat. Both are moving their own systems to post-quantum cryptography by the first half of 2027 and aren't publishing their methods.
**Try this in 10 min:** List every place your app relies on encryption (TLS certs, SSH keys, signing keys, encrypted backups) and mark which ones protect data that must stay secret past 2027.
Source: https://www.anthropic.com/news/joint-statement-cryptography
Image: /issues/issue-039/pick-1.svg | Illustration: a black padlock with a cobalt crack running through it

### 2. Microsoft's Freehand harness gives the model a shell and gets out of the way
Microsoft Research and university collaborators released Freehand: a ~200-word prompt, one bash tool, and a conversation history the model edits itself. The team says it beat Codex, Claude Code and Gemini CLI in all 11 frontier-model settings they tested, by 5.1 points on average at 49% lower cost. With lower-tier models, the first-party harnesses won.
**Try this in 10 min:** Freehand has no sandbox and doesn't ask before running commands, so run `pip install freehand-ai` inside a throwaway container and give it one small task you'd normally hand your coding agent.
Source: https://microsoft.github.io/FreeHand/
Image: /issues/issue-039/pick-2.svg | Illustration: a terminal window with a cobalt prompt beside a cost meter

### 3. Antigravity's cloud agents get /swarm, a terminal, browser use and schedules
Google said Antigravity reached 5 million weekly active users and reset everyone's Gemini quota on Dec 5. An update just before the weekend gave remote agents `/swarm` for parallel cloud agents, a terminal inside the sandbox, Git push to GitHub, setup scripts, uploaded skills, browser use and hourly, daily or weekly scheduled tasks.
**Try this in 10 min:** Start a remote agent on a small repo, add a setup script that installs your dependencies, and schedule a daily task like "run the tests and summarize failures."
Source: https://9to5google.com/2026/12/05/google-antigravity-5-million-users/
Image: /issues/issue-039/pick-3.svg | Illustration: three cobalt cloud agents linked to one shared board

### 4. Figma's agent now takes video as a design reference
Since Dec 4, you can attach MP4 videos up to 50 MB to Figma agent chats in Figma Design, as a visual reference for creating or updating designs or for Figma Motion. Audio isn't supported yet, and the agent can't view videos placed on the canvas.
**Try this in 10 min:** Screen-record 20 seconds of an app flow you like, attach it to the Figma agent, and ask it to recreate the first screen using your file's styles.
Source: https://www.figma.com/release-notes/
Image: /issues/issue-039/pick-4.svg | Illustration: a cobalt play button feeding into a design frame

### 5. Amazon's Chronos-3 forecasts can be steered with plain-English notes
Amazon released Chronos-3 on Dec 4, an open time-series forecasting model in five sizes that takes text context, like "next Monday is a holiday," alongside the numbers. Amazon says text cuts forecast error by about 30% on average on its fev-text benchmark and that Chronos-3 Large ranks first on fev-bench, GIFT-Eval and TIME.
**Try this in 10 min:** Open the getting-started notebook in Amazon's chronos-forecasting GitHub repo, load a few months of your own sales or signups, and compare forecasts with and without a note about an upcoming event.
Source: https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language
Image: /issues/issue-039/pick-5.svg | Illustration: a black line chart with a dotted cobalt forecast and a note card

---

**Also notable:** YouTube is excluding fully AI-generated tracks from music subscription payouts and rolling out a tool that detects AI clones of participating artists' singing voices. https://blog.youtube/news-and-events/youtube-ai-music-artist-protections/

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
