# Short Stack #57 — Thu, Dec 31, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. SpaceX reportedly trained Grok on Claude's answers
The New York Times reports that SpaceX spent more than a year using Anthropic's models to improve Grok, according to Engadget. The Times says employees sometimes uploaded Claude's answers directly into Grok. SpaceX reportedly shut down those projects, and Anthropic secured the right to audit SpaceX's use of its models. Anthropic had not publicly addressed the allegations when Engadget published.
**Try this in 10 min:** Check the API terms for each model your product uses, and write down whether they allow you to use outputs to train or fine-tune another model.
Source: https://www.engadget.com/2360256/spacex-reportedly-used-anthropics-ai-models-to-train-grok/
Image: /issues/issue-057/pick-1.svg | Illustration: a cobalt robot feeding speech bubbles through a funnel into a black rocket

### 2. Picgrep lets you search screenshots like a grep query
Picgrep is a new MIT-licensed tool that searches local images by objects, layout, recognized text, and visual similarity. Its GitHub repo was created Dec 29, and it reached Hacker News this morning. The author says it runs locally with zero telemetry, and coding agents can use it through a skill or MCP server.
**Try this in 10 min:** Install it with one of the README's options, then run `picgrep -r -l '-dark text:/Error 500/ @top' ./screenshots` on your test screenshots to find light-mode pages showing that error.
Source: https://github.com/sunmodza/picgrep
Image: /issues/issue-057/pick-2.svg | Illustration: a cobalt magnifying glass over a stack of screenshots, highlighting a black warning triangle

### 3. Qwen-Audio-4 lets voice agents listen while they talk
Alibaba released three hosted Qwen-Audio-4 models on Dec 30, MarkTechPost reports. The Live model listens and speaks at once and hands harder tasks to a background model. Alibaba says users can interrupt, change, or cancel a request mid-task. Active Live sessions cost $0.039 per minute, plus separate charges for background reasoning.
**Try this in 10 min:** Multiply your voice agent's daily conversation minutes by $0.039, then compare that amount with what the same minutes cost you today.
Source: https://www.marktechpost.com/2026/12/31/qwen-audio-4-live-asr-tts/
Image: /issues/issue-057/pick-3.svg | Illustration: a black microphone and a cobalt speaker exchanging sound waves in both directions

### 4. Qwen-Image-3.5 generates transparent images directly
Alibaba's new image model generates and edits pictures on QwenCloud and Alibaba Cloud Model Studio. Alibaba says it preserves details across more than 100 successive edits, accepts up to 10 reference images, and outputs transparent PNGs without a separate background-removal step. International API pricing is $0.012 per 1K image; there are no downloadable weights.
**Try this in 10 min:** Open QwenCloud's Qwen-Image-3.5 page, generate a glass teapot on a transparent background, then ask for three edits to see whether its shape stays the same.
Source: https://the-decoder.com/alibaba-says-qwen-image-3-5-can-preserve-image-details-through-hundreds-of-edits/
Image: /issues/issue-057/pick-4.svg | Illustration: three overlapping cobalt picture frames showing the same teapot through successive edits

### 5. General AI models drove real cars around a parking lot
Axiom Math researchers connected general-purpose models to cameras and controls in real cars, the New York Post reports, citing Axios. OpenAI's GPT-6 Astra and Google's Gemini 4 Carbon scored perfect results in separate closed-course tests. Gemini took 26 to 49 minutes on courses a human finished in about three; the cars drove slowly and often stopped to think.
**Try this in 10 min:** Show a vision model a photo of a street, ask it to describe the next safe action, and compare its response time with a written question to the same model.
Source: https://nypost.com/2026/12/30/us-news/ai-models-have-figured-out-how-to-drive-real-cars-and-thats-a-little-terrifying/
Image: /issues/issue-057/pick-5.svg | Illustration: a cobalt car following a winding path between black traffic cones

---

**Also notable:** Vercel added Moonshot AI's Kimi K3.2 Flash to AI Gateway's Audited ZDR tier, where Vercel says requests never fall back to providers that retain data. https://vercel.com/changelog/kimi-k3-2-flash-now-available-on-audited-zdr-in-ai-gateway

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
