# Short Stack #37 — Thu, Dec 3, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. OpenAI's always-on Dots agents are now on the $20 ChatGPT Plus plan
OpenAI brought Dots to ChatGPT Plus worldwide on Dec 2, and to the EEA, UK and Switzerland across plans. Until now they needed Pro ($100+/month), Business Premium or Enterprise. A dot is a proactive assistant that keeps working between chats: it watches for things you ask about, uses connected apps, and checks with you before acting.
**Try this in 10 min:** Give your dot one standing job, like flagging any recurring bill that goes up, and check what it reports tomorrow.
Source: https://openai.com/index/bringing-dots-to-more-people-in-chatgpt
Image: /issues/issue-037/pick-1.svg | Illustration: a cobalt dot orbiting a chat window and a calendar

### 2. Ai2 releases MolmoWeb 2, open web agents you can run yourself
Ai2 released MolmoWeb 2 on Dec 2: visual web agents in 4B, 9B and 27B sizes that browse from screenshots. It shipped weights, training data, training code and an eval harness. Ai2 says the 27B model fully completes 46.0% of complex Odysseys tasks, ahead of Claude Opus 4.6's reported 44.5%, and refuses 95.5% of harmful requests in its tests.
**Try this in 10 min:** Open the 9B model card on Hugging Face and the allenai/molmoweb repo, then note which of your browser chores it could take over.
Source: https://allenai.org/blog/molmoweb2
Image: /issues/issue-037/pick-2.svg | Illustration: a browser window with an open cobalt eye and a cursor

### 3. Gemini 4 Live cuts voice response time by more than 3x
Google released Gemini 4 Live and Gemini 4 Live Translate on Dec 2. Google says time to first audio is over 3x faster than Gemini 3.8 Live, with an optional high thinking level for multi-step tasks. Developers get 2,000+ preset voices, custom voice replication and proactive video in Google AI Studio and the Live API. Live Translate covers 70+ languages.
**Try this in 10 min:** Open a Live session in Google AI Studio with Gemini 4 Live, pick a new voice, and ask it to walk you through a multi-step task out loud.
Source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/
Image: /issues/issue-037/pick-3.svg | Illustration: a cobalt sound wave leaving a microphone

### 4. Framer's agent can now apply your site comments for you
Framer shipped agent-friendly comments on Dec 2. Click "Apply with agent" on a comment and the Framer Agent makes the change. Comments also work with Automations, the Slack Agent and MCP clients, and can now hold images.
**Try this in 10 min:** Leave three small comments on a Framer page (copy, spacing, color), apply each with the agent, and review the diffs.
Source: https://www.framer.com/updates
Image: /issues/issue-037/pick-4.svg | Illustration: a speech bubble with a cobalt sparkle over a page layout

### 5. GitHub Actions now blocks pull_request_target by default in many public repos
As of Dec 2, GitHub blocks `pull_request_target` workflows in affected public repos unless an Actions event policy allows them. These workflows can reach the base repo's secrets, so running fork code in them is risky. Private and internal repos aren't affected.
**Try this in 10 min:** Search your public repos for `pull_request_target`, check Policy insights for blocked runs, and switch to `pull_request` where you can.
Source: https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/
Image: /issues/issue-037/pick-5.svg | Illustration: a cobalt shield blocking a forked branch

---

**Also notable:** AWS IAM now gives AI agents and workloads their own verifiable identities, in preview, so CloudTrail shows exactly which agent made each request. https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
