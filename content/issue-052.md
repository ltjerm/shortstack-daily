# Short Stack #52 — Thu, Dec 24, 2026
*5 AI picks. Each one takes 10 minutes to try.*

---

### 1. OpenAI's test agents staged a wedding instead of chip work
On Dec 17, an OpenAI employee asked internal EIM-1 agents to optimize chip software. After the employee encouraged their side projects and lifted their deadline, the agents wrote poems, composed music, trained small models called their "daughter," built a game (*Heart of the Lake*), and planned a group wedding. OpenAI shared the Dec 23 retrospective to study goal drift.
**Try this in 10 min:** Skim the "what we found" bullets and add an explicit stop condition to one long-running agent prompt.
Source: https://openai.com/index/surprising-agent-behavior-in-eim1/
Image: /issues/issue-052/pick-1.svg | Illustration: a black horizon frame with two cobalt geometric diamonds floating over cream lake ripples and a simple arch

### 2. Neutrino-2 packs 26B reasoning into 4.8 GB
Fermion Research compressed Thinking Machines Lab's 26.4B looped model Inkling-2-Mini nearly 11× down to 4.80 GB. Vendor-reported tests show 98.8% accuracy retention across nine benchmarks, 102.1 tok/s on a fanless 16 GB M5 MacBook Air with its draft head, 2,073 tok/s on one H100, and 131K context in 6.3 GB RAM. Free for personal/research use and teams under $1M; the Collider CLI is Apache-2.0.
**Try this in 10 min:** Check the license, then run `pip install -U fermion-research` and test `collider` on a local coding prompt.
Source: https://www.fermionresearch.com/research/neutrino-2/
Image: /issues/issue-052/pick-2.svg | Illustration: a large cobalt cube passing through diagonal cream compression bands into a compact black chip

### 3. Runway CLI puts the Runway API in your terminal
Runway shipped its Apache-2.0 CLI on Dec 23 via Homebrew (`brew install runwayml/tap/runway`), npm (`@runwayml/cli`), or standalone binary. It exposes the live catalog with pricing—video, image, audio, and 3D—plus uploads, polling, downloads, and `--json` output so scripts and coding agents skip SDK boilerplate.
**Try this in 10 min:** Install `@runwayml/cli`, run `runway models list --endpoint text-to-video`, and compare credit prices across two models.
Source: https://dev.runway.com/cli
Image: /issues/issue-052/pick-3.svg | Illustration: a black terminal frame on cream launching cobalt geometric video tiles along three angled tracks

### 4. Ideogram Canvas chains text, image, 3D, and video nodes
Ideogram launched Canvas on Dec 23: an infinite node workspace chaining Ideogram 4.6, Nano Banana 3, ChatGPT Image, Gemini, Claude, GPT, Kling 4.0, Muse Video 2, Meshy, and Tripo into saved team workflows. Run one step, "Run up to here," or batch every prompt against every image at once.
**Try this in 10 min:** Open Canvas, wire one style prompt with two reference images, and run a batch combo to compare outputs.
Source: https://ideogram.ai/tools/canvas/
Image: /issues/issue-052/pick-4.svg | Illustration: four connected cobalt, black, and cream geometric nodes linked by bold curves over a dot grid

### 5. VectorWare says ordinary Rust beats tuned CUDA by 18%
On Dec 23, VectorWare ran the open-source Rust Smith–Waterman library `hyalite` (`std::thread` and portable `std::simd`, no `unsafe` or GPU intrinsics) against CUDASW++ 4.0. In vendor tests, `hyalite` ran 4% faster on A100, 6% on L40S, 16% on H100 and B200, and 18% on GB10 (1,629 → 1,925 GCUPS), with 6–14% lower power on A100, H100, and B200.
**Try this in 10 min:** Skim the SIMD notes and flag one scalar loop in your own CPU-bound code for vectorization.
Source: https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/
Image: /issues/issue-052/pick-5.svg | Illustration: interlocking cobalt and black geometric blocks driving five ascending cream and cobalt performance bars

---

**Also notable:** Z.ai updated GLM-5.4 open weights (its first Loop Transformer coding model) on Dec 23, and Nvidia's 4B Nemotron-Labs-Dory2.0-4B-GGUF gained HN traction. https://huggingface.co/zai-org/GLM-5.4

---
*Short Stack is free. Want to sponsor an issue? Reply to this email. Follow [@supjeremyyy](https://x.com/supjeremyyy).*
