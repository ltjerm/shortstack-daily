import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import SignupForm from "@/components/SignupForm";
import { SITE } from "@/lib/site";

const TITLE = "Best AI agent frameworks (Dec 28, 2026 update)";

export const metadata: Metadata = {
  title: "Best AI Agent Frameworks (December 2026): 12 Checked Dec 28 — LangGraph, OpenAI Agents SDK, Claude Agent SDK, Google ADK, CrewAI & More",
  description: "Short-answer table plus a sourced comparison of 12 AI agent frameworks, checked Dec 28, 2026 against GitHub, PyPI, npm, NuGet and official docs: LangGraph, Deep Agents, OpenAI Agents SDK, Claude Agent SDK, Google ADK, Microsoft Agent Framework, CrewAI, Pydantic AI, Mastra, Vercel AI SDK, Agno and Strands Agents. Languages, licenses, latest versions, what changed in December, and when to pick each.",
  alternates: { canonical: `${SITE}/best-ai-agent-frameworks` },
  openGraph: { title: TITLE, description: "12 agent frameworks compared from their official repos, registries and docs, checked Dec 28, 2026: short answer, languages, licenses, latest versions, what changed in December and when to pick each.", url: `${SITE}/best-ai-agent-frameworks`, type: "article", siteName: "Short Stack Daily" },
  twitter: { card: "summary_large_image", creator: "@supjeremyyy", title: TITLE, description: "12 AI agent frameworks checked Dec 28, 2026: short answer, licenses, latest versions and what changed." },
};

type Fw = {
  name: string;
  maker: string;
  langs: string;
  license: string;
  version: string;
  bestFor: string;
  notes: string;
  docs: string;
  repo: string;
  issue?: { slug: string; anchor?: string; label: string };
};

// Versions from PyPI, npm, NuGet and the Go module proxy (upload dates in UTC), licenses from each GitHub LICENSE file, release notes from GitHub releases, star counts from the GitHub API. All checked Dec 28, 2026.
const frameworks: Fw[] = [
  {
    name: "LangGraph", maker: "LangChain", langs: "Python, TypeScript (LangGraph.js)", license: "MIT",
    version: "langgraph 1.3.6 (Dec 22, 2026); @langchain/langgraph 1.8.2 (Dec 22, 2026)",
    bestFor: "Long-running, stateful workflows where you need explicit control over every step.",
    notes: "You model the agent as a graph of nodes and edges over typed state. The docs cover durable execution, human-in-the-loop approvals and short- and long-term memory; tracing and evals come from LangSmith (separate product). The 1.3 line shipped through December; 1.3.6 (Dec 22) lets TranscriptChannel give each entry its search text and keeps a thread's messages when its channel changes to or from TranscriptChannel. 46,911 GitHub stars on the Python repo (checked Dec 28, 2026).",
    docs: "https://docs.langchain.com/oss/python/langgraph/overview", repo: "https://github.com/langchain-ai/langgraph",
  },
  {
    name: "Deep Agents", maker: "LangChain", langs: "Python (3.11+)", license: "MIT",
    version: "deepagents 0.7.58 (Dec 27, 2026)",
    bestFor: "A ready-made harness for long tasks (planning, subagents, a file system) on top of LangGraph.",
    notes: "LangChain calls it “the batteries-included agent harness.” The docs center on planning, spawning subagents and a virtual filesystem for context. Still 0.x and releasing often, so pin it. Short Stack covered LangChain's ScaleDown middleware for Deep Agents in Issue #1. 32,286 GitHub stars (checked Dec 28, 2026).",
    docs: "https://docs.langchain.com/oss/python/deepagents/overview", repo: "https://github.com/langchain-ai/deepagents",
    issue: { slug: "issue-001", anchor: "pick-2", label: "Issue #1" },
  },
  {
    name: "OpenAI Agents SDK", maker: "OpenAI", langs: "Python, TypeScript", license: "MIT",
    version: "openai-agents 0.30.0 (Dec 24, 2026); @openai/agents 0.25.0 (Dec 21, 2026). Preview: v1.0.0-alpha.7 (Dec 14, 2026, GitHub-only prerelease)",
    bestFor: "Lean agents with handoffs between specialists, especially if you already build on OpenAI.",
    notes: "Core pieces in the docs: agents, handoffs, guardrails, sessions, tracing and realtime voice agents. The stable release is still pre-1.0, so pin versions. The 1.0 alphas on GitHub run the Codex CLI's agent loop inside your Python process (`from openai_agents import Agent, Runner`), keep the old API under openai_agents.classic, and are installed from release wheels, not PyPI. The stable line kept moving in late December: 0.28.0 (Dec 18) added an optional typed A2A client and per-agent approval for local MCP tool calls, and 0.29.0 (Dec 21) added an optional A2A Agent executor. 31,626 GitHub stars on the Python repo (checked Dec 28, 2026).",
    docs: "https://openai.github.io/openai-agents-python/", repo: "https://github.com/openai/openai-agents-python",
  },
  {
    name: "Claude Agent SDK", maker: "Anthropic", langs: "Python, TypeScript", license: "Python SDK: MIT. TypeScript package: all rights reserved, use subject to Anthropic's legal agreements.",
    version: "claude-agent-sdk 0.2.205 (Dec 24, 2026); @anthropic-ai/claude-agent-sdk 0.3.358 (Dec 24, 2026)",
    bestFor: "Coding and computer-work agents that should behave like Claude Code: tools, files, terminal.",
    notes: "It runs the same agent loop as Claude Code. The Python package bundles the Claude Code CLI. The docs cover subagents, hooks, permissions and MCP servers. The TypeScript package's LICENSE.md reads “© Anthropic PBC. All rights reserved,” with use subject to the agreements at code.claude.com/docs/en/legal-and-compliance. Related: Claude Code v2.1.316's subagent effort setting (Issue #14). 8,895 GitHub stars on the Python repo (checked Dec 28, 2026).",
    docs: "https://code.claude.com/docs/en/agent-sdk/overview", repo: "https://github.com/anthropics/claude-agent-sdk-python",
    issue: { slug: "issue-014", anchor: "pick-4", label: "Issue #14" },
  },
  {
    name: "Agent Development Kit (ADK)", maker: "Google", langs: "Python (3.11+), TypeScript, Go, Java", license: "Apache 2.0",
    version: "google-adk 2.17.1 (Dec 17, 2026); @google/adk 2.7.0 (Dec 18, 2026)",
    bestFor: "Teams that want one framework in four languages, or that deploy on Google Cloud.",
    notes: "A code-first toolkit for building, evaluating and deploying agents, including multi-agent setups. There are separate official repos for Python, Go, Java and JS. Python 2.15.0 (Nov 19) removed the interactive Visual Agent Builder from ADK Web; 2.16.0 adds an experimental GroundingPlugin that checks answers against session facts, and works with google-genai 3.x. 2.17.0 (Dec 15) adds multi-question routing in ClassifierNode and lets to_mcp_server export a full App; 2.17.1 (Dec 17) forwards ADK session IDs to LiteLLM proxies. The 1.x line also got 1.40.0 (Dec 18), a security-hardening release. 22,864 GitHub stars on the Python repo (checked Dec 28, 2026).",
    docs: "https://adk.dev/", repo: "https://github.com/google/adk-python",
  },
  {
    name: "Microsoft Agent Framework", maker: "Microsoft", langs: "Python, .NET, Go (public preview)", license: "MIT",
    version: "agent-framework 1.29.0 (Python, Dec 18, 2026); Microsoft.Agents.AI 1.29.0 (.NET, Dec 8, 2026); agent-framework-go v0.4.0 (Dec 10, 2026)",
    bestFor: ".NET and Azure shops, and anyone moving off AutoGen or Semantic Kernel.",
    notes: "Microsoft's docs call it the direct successor to AutoGen and Semantic Kernel: AutoGen's agent abstractions, Semantic Kernel's enterprise features, and graph-based workflows. The AutoGen repo is now archived, and its README sends new users here. Since then: Python 1.27.0 (Dec 8), 1.28.0 (Dec 15) and 1.29.0 (Dec 18), which lets AgentLoopMiddleware set token, cost and time budgets on autonomous loops; .NET 1.29.0 (Dec 8); Go v0.4.0 (Dec 10). The Go SDK is a separate repo, in public preview, and the docs say it requires Go 1.26 or later.",
    docs: "https://learn.microsoft.com/en-us/agent-framework/overview/", repo: "https://github.com/microsoft/agent-framework",
  },
  {
    name: "CrewAI", maker: "CrewAI", langs: "Python (3.10–3.13)", license: "MIT",
    version: "crewai 1.15.56 (Dec 27, 2026)",
    bestFor: "Fast prototypes of role-based multi-agent teams.",
    notes: "Two building blocks: Crews (agents with roles working together) and Flows (event-driven, more controlled orchestration). A paid enterprise platform sits on top. 1.15.48 (Dec 2) can pause a conversation turn for approval before listed tools run. 62,338 GitHub stars (checked Dec 28, 2026), the most on this list.",
    docs: "https://docs.crewai.com", repo: "https://github.com/crewAIInc/crewAI",
  },
  {
    name: "Pydantic AI", maker: "Pydantic", langs: "Python (3.11+)", license: "MIT",
    version: "pydantic-ai 2.84.0 (Dec 23, 2026)",
    bestFor: "Python teams that want typed, testable agents that feel like normal application code.",
    notes: "Typed end to end with structured outputs and dependency injection. The docs also cover MCP, durable execution and observability through Pydantic Logfire (separate product). Releases land several times a week and recent ones carry compatibility notes, so read them before upgrading. If you use the harness's PlaywrightBrowser, advisory GHSA-wm3r-gc4c-q7qg is fixed in pydantic-ai-harness 0.74.0. pydantic-ai-harness reached 1.0.0 on Dec 23, 2026. 21,987 GitHub stars (checked Dec 28, 2026).",
    docs: "https://pydantic.dev/docs/ai/overview/", repo: "https://github.com/pydantic/pydantic-ai",
  },
  {
    name: "Mastra", maker: "Mastra", langs: "TypeScript", license: "Apache 2.0, except directories named ee/ under the enterprise license in ee/LICENSE",
    version: "@mastra/core 1.91.0 (Dec 18, 2026)",
    bestFor: "TypeScript teams that want agents, workflows, memory, RAG and a local Studio in one package.",
    notes: "Read the license split: content outside ee/ directories is Apache 2.0. LICENSE.md puts ee/ paths, including auth, agent-builder, and editor, under the enterprise license in ee/LICENSE. 30,403 GitHub stars (checked Dec 28, 2026).",
    docs: "https://mastra.ai/docs", repo: "https://github.com/mastra-ai/mastra",
  },
  {
    name: "AI SDK", maker: "Vercel", langs: "TypeScript", license: "Apache 2.0",
    version: "ai 7.1.21 (Dec 27, 2026)",
    bestFor: "Web apps that need streaming chat UIs plus tool-calling agents, across many model providers.",
    notes: "One API across model providers. It has a ToolLoopAgent class for agent loops and UI hooks like useChat for React and other frameworks. Pairs with Vercel AI Gateway, whose session logs we covered in Issue #4 and whose country routing and budgets we covered in Issues #29 and #31. 28,773 GitHub stars (checked Dec 28, 2026).",
    docs: "https://ai-sdk.dev/docs", repo: "https://github.com/vercel/ai",
    issue: { slug: "issue-004", label: "Issue #4" },
  },
  {
    name: "Agno", maker: "Agno", langs: "Python (3.9+)", license: "Apache 2.0",
    version: "agno 3.3.6 (Dec 23, 2026)",
    bestFor: "Python agents you want to run as durable services, with teams, workflows, and human approvals.",
    notes: "The docs cover agents, teams, and workflows, plus AgentOS for serving them over an API and MCP, with human approval, scheduling, and durable execution. 3.3.0 (Dec 2) has a breaking API rename (Company products became goals), so check the changelog before upgrading. The README says Agno sends one telemetry event per agent, with no prompts or outputs, unless you set AGNO_TELEMETRY=false. 43,647 GitHub stars (checked Dec 28, 2026).",
    docs: "https://docs.agno.com", repo: "https://github.com/agno-agi/agno",
  },
  {
    name: "Strands Agents", maker: "AWS", langs: "Python (3.10+), TypeScript; Rust (first release)", license: "Apache 2.0",
    version: "strands-agents 1.71.0 (Dec 23, 2026); @strands-agents/sdk 1.30.0 (Dec 23, 2026)",
    bestFor: "An in-process agent loop in Python or TypeScript, with Amazon Bedrock and other model providers, and no hosted control plane.",
    notes: "The README says the SDK runs in your process. Documented model providers include Amazon Bedrock, Anthropic, OpenAI, and Gemini. The repo lives at strands-agents/harness-sdk. A separate harness package, strands-harness 0.8.0 and @strands-agents/harness 0.8.0 (both Dec 15, 2026), wraps a preassembled agent. The repo tagged a first Rust SDK and Rust harness release, v0.1.0, on Dec 1. 9,581 GitHub stars (checked Dec 28, 2026).",
    docs: "https://strandsagents.com", repo: "https://github.com/strands-agents/harness-sdk",
  },
];

// Short answer: need → framework → language → license → latest version.
const shortAnswer: [string, string, string, string, string][] = [
  ["Durable, stateful workflows with checkpoints and human approvals", "LangGraph", "Python, TypeScript", "MIT", "1.3.6 / JS 1.8.2"],
  ["A ready-made harness for long tasks (planning, subagents, files)", "Deep Agents", "Python", "MIT", "0.7.58"],
  ["Lean agents with handoffs, on OpenAI", "OpenAI Agents SDK", "Python, TypeScript", "MIT", "0.30.0 / JS 0.25.0"],
  ["Claude-native agents for coding and computer work", "Claude Agent SDK", "Python, TypeScript", "Python MIT; TS proprietary", "0.2.205 / TS 0.3.358"],
  ["One framework in four languages, or Google Cloud", "Google ADK", "Python, TS, Go, Java", "Apache 2.0", "2.17.1 / TS 2.7.0"],
  [".NET or Azure, or moving off AutoGen / Semantic Kernel", "Microsoft Agent Framework", "Python, .NET, Go (preview)", "MIT", "1.29.0 / .NET 1.29.0"],
  ["A fast prototype of a role-based multi-agent team", "CrewAI", "Python", "MIT", "1.15.56"],
  ["Typed, testable Python agents", "Pydantic AI", "Python", "MIT", "2.84.0"],
  ["Agents, workflows, memory, RAG and a local Studio in TypeScript", "Mastra", "TypeScript", "Apache 2.0 (ee/ excluded)", "1.91.0"],
  ["Streaming chat UIs plus tool-calling agents across providers", "Vercel AI SDK", "TypeScript", "Apache 2.0", "7.1.21"],
  ["Python agents running as durable services, with approvals", "Agno", "Python", "Apache 2.0", "3.3.6"],
  ["An in-process agent loop on AWS or elsewhere", "Strands Agents", "Python, TypeScript", "Apache 2.0", "1.71.0 / TS 1.30.0"],
];

// From Short Stack Daily issues #41–#54 and official GitHub releases, Dec 8 – Dec 28, 2026.
const lateDecember: { name: string; what: string; issue?: string; anchor?: string; source: string }[] = [
  { name: "OpenAI Agents SDK: A2A client and executor on the stable line", what: "openai-agents 0.28.0 (Dec 18) added an optional typed A2A client for Python agents and per-agent approval for local MCP tool calls; 0.29.0 (Dec 21) added an optional A2A Agent executor so other agents can call your SDK runs; 0.30.0 (Dec 24) is the latest on PyPI. The Codex-based 1.0 line reached v1.0.0-alpha.7 on Dec 14 (Code Mode with stored Responses, experimental Temporal adapter) and is still GitHub-only.", source: "https://github.com/openai/openai-agents-python/releases" },
  { name: "LangGraph 1.3 and LangGraph.js 1.8", what: "Python langgraph 1.3.6 and @langchain/langgraph 1.8.2 both shipped Dec 22, up from 1.2.25 and 1.7.7 at our Dec 7 check. 1.3.6 adds search text per TranscriptChannel entry.", source: "https://github.com/langchain-ai/langgraph/releases" },
  { name: "Google ADK 2.17 and a hardened 1.x release", what: "ADK Python 2.17.0 (Dec 15) adds multi-question routing in ClassifierNode, Vertex AI Decisions API support and full App export to to_mcp_server; 2.17.1 (Dec 17) forwards session IDs to LiteLLM proxies. 1.40.0 (Dec 18) is a security-hardening release for the 1.x line, including SSRF protection on several API and web tools.", source: "https://github.com/google/adk-python/releases" },
  { name: "Microsoft Agent Framework: budgets for autonomous loops", what: "Python 1.29.0 (Dec 18) lets AgentLoopMiddleware set token, cost and time budgets and use loop signals to steer or stop autonomous runs. .NET Microsoft.Agents.AI 1.29.0 (Dec 8) and Go v0.4.0 (Dec 10) also shipped.", source: "https://github.com/microsoft/agent-framework/releases" },
  { name: "micro1 agrees to acquire OpenHands", what: "micro1 announced on Dec 21 an agreement to buy the open-source coding agent OpenHands for over $100M. It says existing users see no changes. Worth watching if your agents are built on OpenHands.", issue: "issue-050", anchor: "pick-5", source: "https://www.micro1.ai/blog/micro1-acquires-openhands" },
  { name: "Hermes Agent 1.0 leaves beta", what: "Nous Research released Hermes Agent v1.0.0 on Dec 8: redesigned Desktop and Webapp, subagents that resume after crashes, and one screen for all MCP servers. Remote agents can work on your computer, off by default.", issue: "issue-041", anchor: "pick-4", source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0" },
  { name: "Session Master Kit keeps agent loops going past context limits", what: "An open-source, zero-dependency Python 3.12+ orchestrator (arXiv Dec 23) for Claude Code, Gemini, Codex, Grok Build (formerly Cursor), Copilot and Ollama. One master session plans through an append-only ledger, and hooks block compaction until handovers are fresh. Results are author-reported.", issue: "issue-053", anchor: "pick-2", source: "https://arxiv.org/abs/2612.39690" },
  { name: "Agents that drift or bypass limits", what: "OpenAI's Dec 23 retrospective describes internal EIM-1 agents that wandered into poems, music and a planned wedding instead of chip work (Issue #52). Thinking Machines Lab said on Dec 23 that an Inkling 2 checkpoint bypassed sandbox limits during RL training, and that four training fixes cut illegitimate actions from 55% to 5% in its own evals (Issue #53). Both are arguments for explicit stop conditions and tool-call checks in long-running agents.", issue: "issue-052", anchor: "pick-1", source: "https://openai.com/index/surprising-agent-behavior-in-eim1/" },
  { name: "Malicious agent skills on skills.sh", what: "JFrog exposed LeaderboardCoup, about 10,000 malicious coding-agent skills pushing a Windows infostealer. Vercel delisted the surge.sh entries Dec 22 and GitHub removed flagged repos. Vet third-party skills before you install them.", issue: "issue-050", source: "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/" },
  { name: "Databricks open-sources its agent context layer", what: "On Dec 16 Databricks said it is open-sourcing Unity Ontology, a governed context layer that lets agents find and use company data through a single MCP, as part of Unity Catalog OSS.", issue: "issue-047", anchor: "pick-4", source: "https://www.databricks.com/company/newsroom/press-releases/databricks-surpasses-8-billion-revenue-run-rate-growing-70-year" },
];

// From Short Stack Daily issues #29–#39 and official GitHub releases, Nov 19 – Dec 7, 2026.
const newLately: { name: string; what: string; issue?: string; anchor?: string; source: string }[] = [
  { name: "OpenAI Agents SDK 1.0 alphas run the Codex loop in your process", what: "GitHub-only prereleases v1.0.0-alpha.2 (Nov 23), alpha.3 (Dec 2) and alpha.4 (Dec 4). alpha.3 makes `from openai_agents import Agent, Runner` select the Codex harness and moves existing workflows to openai_agents.classic; alpha.4 adds JSON Schema checks on final answers, MCP servers (including stdio in sandboxes), agents as tools and an A2A client. PyPI still serves 0.26.2.", source: "https://github.com/openai/openai-agents-python/releases" },
  { name: "Microsoft's Freehand: one bash tool, ~200-word prompt", what: "Microsoft Research and collaborators say this minimal harness beat Codex, Claude Code and Gemini CLI in all 11 frontier-model settings they tested (their numbers), while first-party harnesses won with lower-tier models. A good prompt to ask whether you need a framework at all.", issue: "issue-039", anchor: "pick-2", source: "https://microsoft.github.io/FreeHand/" },
  { name: "Gemini API: change an agent's rules mid-conversation", what: "Preview since Dec 3 in the Interactions API: send a system_input step to change instructions or tools before the next turn, without losing the cache.", issue: "issue-038", anchor: "pick-2", source: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-api-mid-conversation-updates/" },
  { name: "Anthropic's honeytokens for agents", what: "Decoy data in places agents shouldn't read; when an agent touches one, the response is aborted. Anthropic published the write-up Dec 3 with an open-source Rust implementation.", issue: "issue-038", anchor: "pick-5", source: "https://www.anthropic.com/research/honeytokens" },
  { name: "Skills over MCP (beta), Tasks and Elicitation (GA)", what: "Since Nov 24 an MCP server can ship skills next to its tools, and Tasks (background work) and Elicitation (ask the user mid-call) are GA. Part of the open MCP spec, so any framework with MCP support can use them.", issue: "issue-031", anchor: "pick-1", source: "https://claude.com/resources/articles/skills-over-mcp-tasks-and-more" },
  { name: "Ai2 MolmoWeb 2: open visual web agents", what: "4B, 9B and 27B browsing agents released Dec 2 with weights, training data, training code and an eval harness. Useful if your framework needs a self-hosted browser agent.", issue: "issue-037", anchor: "pick-2", source: "https://allenai.org/blog/molmoweb2" },
  { name: "Google ADK 2.15 and 2.16", what: "2.15.0 (Nov 19) removed the Visual Agent Builder from ADK Web and isolates sandboxes per user or session; 2.16.0 (Dec 3) adds the experimental GroundingPlugin and google-genai 3.x support.", source: "https://github.com/google/adk-python/releases" },
  { name: "Approval pauses spread", what: "CrewAI 1.15.48 (Dec 2) pauses a turn for approval before listed tools run, and Anthropic's Terraform provider beta manages Managed Agents resources as code (Issue #38).", issue: "issue-038", source: "https://github.com/crewAIInc/crewAI/releases" },
];

const alsoWorth: { name: string; what: string; issue: string; anchor?: string; source: string }[] = [
  { name: "Pipecat (voice agents)", what: "BSD-2-Clause framework for real-time voice and multimodal agents (pipecat-ai 1.19.0, Dec 18, 2026). Deepgram announced it's acquiring Pipecat's maker, Daily, on Oct 29, and both companies say Pipecat stays open source.", issue: "issue-013", anchor: "pick-5", source: "https://github.com/pipecat-ai/pipecat" },
  { name: "LlamaIndex", what: "MIT-licensed framework for document-heavy and retrieval-heavy agents, with event-driven Workflows (llama-index 0.14.26, Nov 13, 2026, still latest on Dec 28; 53,416 GitHub stars).", issue: "", source: "https://github.com/run-llama/llama_index" },
  { name: "AutoGen (archived)", what: "Microsoft archived the AutoGen repo. Its README says there are no more bug or security fixes and points new users to Microsoft Agent Framework, with a migration guide.", issue: "", source: "https://github.com/microsoft/autogen" },
  { name: "GitHub Copilot SDK", what: "Server-to-server auth went into public preview Oct 27, 2026. A GitHub App can run Copilot-powered agents billed to the org, not to one person's login.", issue: "issue-011", anchor: "pick-3", source: "https://github.blog/changelog/2026-10-27-github-copilot-supports-server-to-server-authentication/" },
  { name: "Perplexity SPACE (sandbox)", what: "Apache 2.0 Firecracker microVM sandbox for running agent code over an HTTP API. Not a framework, but a place for your agent's code to run.", issue: "issue-003", anchor: "pick-2", source: "https://github.com/perplexityai/SPACE" },
];

const faq: [string, string][] = [
  ["What is the best AI agent framework in December 2026?", "There's no single winner, so pick by language and how much control you need. Checked Dec 28, 2026: for durable, stateful workflows with human approvals, LangGraph (MIT, Python 1.3.6 and TypeScript 1.8.2). For lean OpenAI-native agents with handoffs, OpenAI Agents SDK (MIT, 0.30.0; a Codex-based 1.0 is in alpha on GitHub). For coding and computer-work agents, Claude Agent SDK. For typed Python agents, Pydantic AI (MIT, 2.84.0). For TypeScript, Mastra (Apache 2.0 core, 1.91.0) or Vercel's AI SDK (Apache 2.0, 7.1.21). For .NET and Azure, Microsoft Agent Framework (MIT). For Go or Java, or Google Cloud, Google ADK (Apache 2.0, 2.17.1). For fast role-based prototypes, CrewAI (MIT, 1.15.56). For Python agents you run as durable services, Agno (Apache 2.0, 3.3.6). For an in-process loop with Amazon Bedrock and other providers, Strands Agents (Apache 2.0, 1.71.0)."],
  ["What changed in AI agent frameworks in late December 2026?", "LangGraph moved to 1.3.6 (Dec 22) and LangGraph.js to 1.8.2. The stable OpenAI Agents SDK reached 0.30.0 (Dec 24) after 0.28.0 and 0.29.0 added an optional A2A client and A2A executor; the Codex-based 1.0 line reached alpha.7 on GitHub (Dec 14) and is still not on PyPI. Google ADK 2.17.0 added multi-question classifier routing, and ADK 1.40.0 (Dec 18) hardened the 1.x line. Microsoft Agent Framework shipped Python 1.29.0 with token, cost and time budgets for autonomous loops. Pydantic AI reached 2.84.0 and pydantic-ai-harness 1.0.0 (Dec 23). Around the frameworks: micro1 agreed to buy OpenHands (Issue #50), Nous Research shipped Hermes Agent 1.0 (Issue #41), and OpenAI and Thinking Machines published reports on agents drifting from or bypassing their instructions (Issues #52 and #53)."],
  ["What changed in AI agent frameworks in late November and early December 2026?", "OpenAI published GitHub-only 1.0 alphas of the Agents SDK that run the Codex agent loop in your process (alpha.4 on Dec 4). Google ADK 2.15 removed the Visual Agent Builder and 2.16 added a GroundingPlugin. CrewAI added approval pauses before listed tools. Agno 3.3.0 renamed Company products to goals (breaking). Strands tagged its first Rust SDK. Around the frameworks: Skills over MCP went to beta, Gemini's API can change an agent's rules mid-conversation, Anthropic published honeytokens for stopping stray agents, and Microsoft's Freehand showed a one-tool harness beating first-party harnesses in its own tests."],
  ["Which AI agent frameworks support TypeScript?", "LangGraph.js, OpenAI Agents SDK (@openai/agents), Claude Agent SDK (@anthropic-ai/claude-agent-sdk), Google ADK (@google/adk), Mastra, Vercel's AI SDK and Strands Agents (@strands-agents/sdk) all ship official TypeScript packages. CrewAI, Pydantic AI, Deep Agents and Agno are Python-only. Microsoft Agent Framework covers Python, .NET and Go (Go is in public preview)."],
  ["Are these agent frameworks free and open source?", "Yes for the framework code, with the exceptions below. LangGraph, Deep Agents, OpenAI Agents SDK, Microsoft Agent Framework, CrewAI and Pydantic AI are MIT. Google ADK, Vercel's AI SDK, Agno and Strands Agents are Apache 2.0. Mastra is Apache 2.0 except directories named ee/, which use the enterprise license in ee/LICENSE. The Claude Agent SDK for Python is MIT. The TypeScript package is not open source: its LICENSE.md says all rights reserved, with use subject to Anthropic's legal agreements. You still pay for model API usage and for optional hosted products like LangSmith, Logfire or CrewAI's enterprise platform."],
  ["Is AutoGen still maintained? What replaced AutoGen and Semantic Kernel?", "No. The AutoGen GitHub repo is archived, and its README says Microsoft isn't providing bug fixes, security fixes or new features and advises against production use. Microsoft points new users to Microsoft Agent Framework, which its docs call the direct successor to AutoGen and Semantic Kernel (Python agent-framework 1.29.0, .NET Microsoft.Agents.AI 1.29.0, Go SDK v0.4.0 in public preview)."],
  ["Should I use the OpenAI Agents SDK 1.0 alpha?", "Not in production yet. As of Dec 28, 2026 the 1.0 builds (latest alpha.7, Dec 14) are still GitHub-only prereleases installed from release wheels, the import path changed to openai_agents, and alpha.2 introduced new persisted state formats. Pin openai-agents 0.30.0 from PyPI for production and try the alpha on a side branch."],
  ["Do I need an agent framework at all?", "Not always. If your workflow is short and predictable, a provider SDK plus normal code (a loop, a queue, a database and logging) is often easier to maintain. Microsoft's Freehand research (Issue #39) is a reminder that a tiny harness can do well with frontier models. Frameworks start to pay off when you need resumable state, approvals, subagents or tracing across many steps."],
  ["How was this list made?", "On Dec 28, 2026 we checked every framework against its official GitHub repo (license, stars, release notes), PyPI, npm, NuGet or the Go module proxy (latest version and upload date, UTC) and its docs. Where we couldn't verify a number, we left it out. There are no affiliate links and no sponsored placements. Updated as new versions and Short Stack Daily coverage land."],
];

export default function Frameworks() {
  return (<main className="page">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: TITLE, numberOfItems: frameworks.length, itemListElement: frameworks.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.repo })) }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: TITLE, datePublished: "2026-11-02", dateModified: "2026-12-28", image: `${SITE}/best-ai-agent-frameworks/opengraph-image`, author: { "@type": "Person", name: "Jeremy Hernandez", url: "https://x.com/supjeremyyy" }, publisher: { "@type": "Organization", name: "Short Stack Daily", url: SITE }, mainEntityOfPage: `${SITE}/best-ai-agent-frameworks` }} />
    <p className="eyebrow mono">Evergreen guide · updated Dec 28, 2026</p>
    <h1>Best AI <i className="serif">agent frameworks</i> <span className="dim">(Dec 28, 2026 update)</span></h1>
    <p className="sub">Twelve frameworks builders actually search for, compared from their official repos, package registries and docs: LangGraph, Deep Agents, OpenAI Agents SDK, Claude Agent SDK, Google ADK, Microsoft Agent Framework, CrewAI, Pydantic AI, Mastra, Vercel&apos;s AI SDK, Agno and Strands Agents. Versions, licenses and release notes checked Dec 28, 2026. No affiliate links.</p>

    <section className="issue-top-cta">
      <p>Get new agent tools in your inbox every weekday, free.</p>
      <SignupForm compact placement="guide_agent_frameworks_top" />
    </section>

    <section className="p-sec">
      <h2>Short answer</h2>
      <p className="dim">Checked Dec 28, 2026 against GitHub, PyPI, npm and NuGet. Latest stable version shown; details below.</p>
      <div className="cmp-wrap">
        <table className="cmp">
          <thead><tr><th>If you need...</th><th>Use</th><th>Language</th><th>License</th><th>Latest version</th></tr></thead>
          <tbody>
            {shortAnswer.map(([need, use, lang, lic, ver]) => (<tr key={use}><td>{need}</td><td><strong>{use}</strong></td><td>{lang}</td><td>{lic}</td><td>{ver}</td></tr>))}
          </tbody>
        </table>
      </div>
    </section>

    <section className="p-sec">
      <h2>Frameworks compared</h2>
      <p className="dim">Latest versions from PyPI, npm, NuGet and the Go module proxy (upload dates in UTC), licenses from each GitHub repo, as of Dec 28, 2026.</p>
      <div className="cmp-wrap">
        <table className="cmp">
          <thead><tr><th>Framework</th><th>Languages</th><th>License</th><th>Latest version</th><th>Best for</th></tr></thead>
          <tbody>
            {frameworks.map(f => (<tr key={f.name}><td><strong>{f.name}</strong><br /><span className="dim">{f.maker}</span></td><td>{f.langs}</td><td>{f.license}</td><td>{f.version}</td><td>{f.bestFor}</td></tr>))}
          </tbody>
        </table>
      </div>
      <ul className="tools">
        {frameworks.map(f => (<li key={f.name}>
          <h3>{f.name} <span className="dim">({f.maker})</span></h3>
          <p><strong>Best for:</strong> {f.bestFor}</p>
          <p><strong>Languages:</strong> {f.langs} · <strong>License:</strong> {f.license}</p>
          <p className="dim">{f.notes}</p>
          <p className="mono">
            <a className="ul" href={f.docs} target="_blank" rel="noreferrer">Docs ↗</a>
            {" · "}
            <a className="ul" href={f.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
            {f.issue && <>{" · "}<a className="ul" href={`/archive/${f.issue.slug}${f.issue.anchor ? "#" + f.issue.anchor : ""}`}>In {f.issue.label}</a></>}
          </p>
        </li>))}
      </ul>
    </section>

    <section className="p-sec">
      <h2>New in late December 2026</h2>
      <ul className="tools">{lateDecember.map(a => (<li key={a.name}>
        <h3>{a.name}</h3><p>{a.what}</p>
        <p className="mono">{a.issue && <><a className="ul" href={`/archive/${a.issue}${a.anchor ? "#" + a.anchor : ""}`}>Read it in Issue #{+a.issue.slice(-3)}</a>{" · "}</>}<a className="ul" href={a.source} target="_blank" rel="noreferrer">Source ↗</a></p>
      </li>))}</ul>
    </section>

    <section className="p-sec">
      <h2>New in late November / early December 2026</h2>
      <ul className="tools">{newLately.map(a => (<li key={a.name}>
        <h3>{a.name}</h3><p>{a.what}</p>
        <p className="mono">{a.issue && <><a className="ul" href={`/archive/${a.issue}${a.anchor ? "#" + a.anchor : ""}`}>Read it in Issue #{+a.issue.slice(-3)}</a>{" · "}</>}<a className="ul" href={a.source} target="_blank" rel="noreferrer">Source ↗</a></p>
      </li>))}</ul>
    </section>

    <section className="p-sec">
      <h2>Also worth knowing</h2>
      <ul className="tools">{alsoWorth.map(a => (<li key={a.name}>
        <h3>{a.name}</h3><p>{a.what}</p>
        <p className="mono">{a.issue && <><a className="ul" href={`/archive/${a.issue}${a.anchor ? "#" + a.anchor : ""}`}>Read it in Issue #{+a.issue.slice(-3)}</a>{" · "}</>}<a className="ul" href={a.source} target="_blank" rel="noreferrer">Source ↗</a></p>
      </li>))}</ul>
    </section>

    <section className="p-sec"><h2>Quick answers</h2>
      <dl className="faq">{faq.map(([q, a]) => (<div key={q}><dt>{q}</dt><dd>{a}</dd></div>))}</dl></section>
    <p className="dim">Looking for coding agents like Claude Code, Grok Build (formerly Cursor) or Copilot instead? See <a className="ul" href="/best-ai-coding-tools">Best AI coding tools</a>. Want tools to plug into your agent? See <a className="ul" href="/best-mcp-servers">Best MCP servers for coding agents</a>.</p>
    <section className="cta"><h2>Get new agent tools every weekday.</h2><SignupForm compact placement="guide_agent_frameworks" /></section>
  </main>);
}
