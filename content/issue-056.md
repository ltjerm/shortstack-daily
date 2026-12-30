# Short Stack #56 — Wed, Dec 30, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. Google says an attacker copied Gemini model code from a test environment
Google says that on Dec 24 and 25 an attacker used a vulnerability involving an employee credential to get into a standalone cloud testing environment and copy code from versions of two widely available models, Gemini 4 Hydrogen and Gemini 4 Carbon. Google says it blocked the access, sees no signs of model tampering or access to customer, user, or training data, and is working with law enforcement.
**Try this in 10 min:** Run `gcloud iam service-accounts keys list --iam-account=YOUR_SA --managed-by=user` on each service account that can reach a test project, and delete any key nobody can explain.
Source: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
Image: /issues/issue-056/pick-1.svg | Illustration: a cobalt cloud-shaped test box with a black key jammed in its side and two cream model cubes sliding out on a conveyor

### 2. Marlin-4B packs a strong local model into 2.6 GB
Simeron Technologies released Marlin (Apache-2.0) open weights with an arXiv paper; it hit the Hacker News front page Dec 29. The authors say Marlin-4B, built on Qwen3.5-4B with 256K context, averages 66.0% across six exams, matching Devstral Small 2 24B, and runs at about 115 tokens per second on an M4 Max at 2.6 GB. Those are the authors' own benchmarks, with raw logs in the repo.
**Try this in 10 min:** Run `ollama run hf.co/SimeronAI/Marlin-4B --hidethinking` and give it a small coding task you'd normally send to a cloud model.
Source: https://github.com/simeronAI/marlin
Image: /issues/issue-056/pick-2.svg | Illustration: a small black laptop with a cobalt looping arrow circling above it and a cream speed gauge pinned high

### 3. Kanti Tiny fits neural text to speech in 254 KB
Kanti Tiny (Apache-2.0) is an open-source English voice that fits in 254 KB, engine included, written in plain C99 with no memory allocation. Its makers show it speaking on an ESP32-C3 chip, and say it peaked at 1.6 MB of memory on a Mac versus 455 MB for KittenTTS Nano. It hasn't been through their blind listening test yet.
**Try this in 10 min:** Run `git clone https://github.com/kantiai/kanti-tts && cd kanti-tts && make kanti && ./kanti "Your coffee is ready." kanti.wav`, then play the file.
Source: https://kantiai.com/
Image: /issues/issue-056/pick-3.svg | Illustration: a tiny black microcontroller board with cobalt sound waves rising from a cream speaker cone

### 4. TexFont typesets LaTeX inside a font
TexFont is a font that turns LaTeX into typeset math as you type: put `$\frac{a}{b}$` in a text box set in TexFont and the closing `$` stacks the fraction. The text stays LaTeX, so copying gives you the source back. The author says it typeset 75,142 of 75,148 formulas from 94 arXiv papers.
**Try this in 10 min:** Open the demo and type `$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$`, then download texfont.woff2 and drop it into a textarea with the README's three-line CSS.
Source: https://theblazehen.github.io/texfont/
Image: /issues/issue-056/pick-4.svg | Illustration: a cream text box where a black fraction bar and cobalt square-root sign rise out of plain letters

### 5. Spotify's biggest AI artists lost 66% of their listeners
Soulless Music, which sells an AI music detector, says the 18 biggest AI artists it tracks fell from 14.3 million combined Spotify monthly listeners on June 29 to 4.9 million on Dec 30. It says newer AI acts aren't picking up the lost listening.
**Try this in 10 min:** Pull your product's 28-day active users for June 29 and today, and check whether your AI-made growth held up the same way.
Source: https://soullessmusic.com/articles/biggest-ai-artists-december-2026
Image: /issues/issue-056/pick-5.svg | Illustration: a black headphone pair over a cobalt bar chart whose bars step sharply down on a cream background

---

**Also notable:** Wakefield says its agents found a 26-year-old glibc bug (CVE-2026-136270) that gives local root on many Linux desktops through su, sudo, or chfn; the fix shipped Dec 8, so update glibc. https://wakefield.co/research/glibc-local-privilege-escalation

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
