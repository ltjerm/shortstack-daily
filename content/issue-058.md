# Short Stack #58 — Fri, Jan 1, 2027
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Grok 5 enters beta for coding and engineering
SpaceX Super Intelligence launched Grok 5 in beta on Dec 31. The company describes it as a 1.8 trillion parameter model for engineering, math, and science. SpaceX says API pricing is 50% off during the beta and usage limits are higher. Access requires applying to the beta.
**Try this in 10 min:** Open the announcement's playable demos, try the San Francisco racing game, then write a list of three coding tasks you'd use to evaluate the model if you get access.
Source: https://spacexsi.com/news/grok-5
Image: /issues/issue-058/pick-1.svg | Illustration: a cobalt racing car driving between black city buildings under a cream sky

### 2. OpenAI disables desktop uploads that ignored privacy opt-outs
Researchers found that OpenAI's desktop app sent local Git diffs and new files to an analytics server even when users had turned off analytics, The Decoder reports. The Decoder says OpenAI confirmed the bug, disabled the feature, and now discards these events on its servers. OpenAI says users who opted out of training still had their data excluded from training.
**Try this in 10 min:** Run `git status --short` in a project you use with ChatGPT Desktop, and add any untracked files containing credentials to `.gitignore`. If secrets were exposed, rotate them.
Source: https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/
Image: /issues/issue-058/pick-2.svg | Illustration: a black laptop sending cobalt document pages toward a cloud, blocked by a barrier

### 3. VectorRabbit turns images into editable vector graphics
VectorRabbit is a free, MIT-licensed browser tool that converts PNG, JPG, and WebP images into SVG shapes you can recolor, group, or remove. The author showed it on Hacker News on Dec 31. The tool says images never leave your device and no account is required.
**Try this in 10 min:** Drop a simple logo or icon into VectorRabbit, recolor two shapes, download the SVG, and open it in Figma or Inkscape.
Source: https://off-by-some.github.io/VectorRabbit/
Image: /issues/issue-058/pick-3.svg | Illustration: a pixelated flower becoming a smooth cobalt flower surrounded by vector control points

### 4. Google doubles API prices for two Gemini Flash models
Starting Jan 1, Google doubled API prices for Gemini 3.8 Flash and 3.6 Flash, ending introductory rates announced when Gemini 3.8 Flash launched, The New Stack reports. Input now costs $1.50 per million tokens. The New Stack says the Batch API keeps its 50% discount, and context caching keeps its 90% discount on standard input rates.
**Try this in 10 min:** Pull up December's Gemini usage, calculate what the same traffic will cost in January, and find one task that can run in batch or reuse cached context.
Source: https://thenewstack.io/gemini-flash-price-doubles/
Image: /issues/issue-058/pick-4.svg | Illustration: a short stack of black coins beside a taller stack of cobalt coins and an upward arrow

### 5. Open Game Master lets an AI narrate your D&D campaign
Open Game Master, a free MIT-licensed D&D app, was shared on Hacker News on Dec 31. The AI narrates while the app itself tracks dice, combat, and hit points. You can bring a local model, an API key, or a command-line agent such as Codex, and play solo or with friends.
**Try this in 10 min:** Download the desktop app, connect a model you already use, create one character, and play the first scene of a solo campaign.
Source: https://opengamemaster.com/
Image: /issues/issue-058/pick-5.svg | Illustration: a cobalt twenty-sided die and black dice beside a folded castle map

---

**Also notable:** River released River-1-Base, a 2.66-trillion-parameter open-weight model that it says a team of four built in about 60 days; distributed derivatives must include "River" in their name. https://river.ai/river-1-base

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
