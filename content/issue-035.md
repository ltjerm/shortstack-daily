# Short Stack #35 — Tue, Dec 1, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. The new AWS Amplify takes an app from code to a live URL in under a minute
AWS relaunched Amplify at its re:Invent keynote on Nov 30. Hosting, a Postgres database and auth live in one place, and you or your coding agent deploy with `aws amplifygen3 deploy` or a Git push. Each app gets preview and production environments. The Basic plan is $0 a month, and flat-rate plans start at $20.
**Try this in 10 min:** Ask your coding agent to deploy a small side project with `aws amplifygen3 deploy -e preview`, then open the preview URL it returns.
Source: https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/
Image: /issues/issue-035/pick-1.svg | Illustration: a cobalt paper plane carrying a code bracket toward a browser window

### 2. Claude Security now reviews your pull requests in GitHub Actions
Anthropic said on Nov 30 that its Claude Security plugin for Claude Code runs as a GitHub Action. It scans each pull request for vulnerabilities, posts a review with fixes you can commit, and can block the merge as a required check. It's in beta and needs an API key. Anthropic says use it only where you trust everyone who can push.
**Try this in 10 min:** In a private repo, run `/plugin install claude-security@claude-plugins-official` in Claude Code and scan one recent change locally before wiring up CI.
Source: https://code.claude.com/docs/en/claude-security
Image: /issues/issue-035/pick-2.svg | Illustration: a cobalt shield standing guard over two merging branch lines

### 3. Framer's agent now hands you design sliders right in the chat
Framer updated its agent on Nov 30. Ask for a visual change and it shows interactive controls for spacing, colors, fonts, shadows and transitions. You can also ask for a custom control that adjusts many layers at once.
**Try this in 10 min:** Open a Framer site, ask the agent to "make the cards feel softer," then drag its shadow and radius controls until it looks right.
Source: https://www.framer.com/updates/agents-design-controls
Image: /issues/issue-035/pick-3.svg | Illustration: a chat bubble holding cobalt sliders and a rounded card

### 4. Mistral open-sources Clipstral to search images and video with text
Mistral released Clipstral on Nov 30, a 1.2B-parameter embedding model that puts images, short video clips and multilingual text in one shared space. Weights are on Hugging Face under Apache 2.0. Mistral says it's the strongest open model up to 4B parameters for image and video retrieval.
**Try this in 10 min:** Run the Gradio demo from Mistral's GitHub repo and search a folder of your own photos with a plain-English query.
Source: https://mistral.ai/news/mistral-multimodal-embed/
Image: /issues/issue-035/pick-4.svg | Illustration: photos and a film strip orbiting a cobalt magnifying glass

### 5. Anthropic delays training its next model by six weeks
In an essay posted Nov 30, Dario Amodei said Anthropic pushed pretraining of its next model from November to at least January, to better protect its weights and improve alignment. He also asks Congress for rules, including a waiting period before a much stronger model can help build its successor.
**Try this in 10 min:** If your product depends on the next Claude, list which features wait on it and pick one to ship on today's models.
Source: https://darioamodei.com/post/we-must-pace-the-frontier-part-2
Image: /issues/issue-035/pick-5.svg | Illustration: an hourglass with cobalt sand beside a calendar page

---

**Also notable:** GitHub Copilot for JetBrains can now run scheduled automated tasks (preview) and use Microsoft Foundry models in agent mode. https://github.blog/changelog/2026-11-30-automation-and-more-in-github-copilot-for-jetbrains/

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
