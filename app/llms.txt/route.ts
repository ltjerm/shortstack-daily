import { getIssues } from "@/lib/issues";
import { SITE, TAGLINE } from "@/lib/site";
export const dynamic = "force-static";
export function GET() {
  const issues = getIssues();
  const body = `# Short Stack Daily

> ${TAGLINE} A free weekday email covering new AI models, coding agents, design tools, security advisories and launches, run by Jeremy Hernandez (@supjeremyyy). Every pick links to its original source, and vendor benchmarks are labeled as vendor claims.

## Quick answers
- **What is Short Stack Daily?** A free weekday AI newsletter (7am Mountain Time) with 5 sourced picks for builders, each ending with a 10-minute try-it step.
- **What is the best AI coding tool in November 2026?** See [Best AI coding tools (Nov 23, 2026 update)](${SITE}/best-ai-coding-tools). Short answer, prices from official pricing pages checked Nov 23, 2026: Claude Code for long, multi-step agentic work (on Claude Pro, $17/mo annual or $20 monthly; not on Free); Cursor for an AI-first editor with cloud agents (Free, Plus $8 with Grok models only, Premium $30); GitHub Copilot if you live on GitHub or want a free tier (Free with 2,000 completions/mo, Pro $10, Pro+ $39, Business $19/seat); OpenAI Codex if you already pay for ChatGPT (Plus $20, Pro $100/$200/$500; Free and Go get GPT-6 Luna in the desktop app, rolling out); OpenCode for open source with any model (MIT, free, 200+ providers). Latest CLI versions on npm: @anthropic-ai/claude-code 2.1.330, @openai/codex 0.171.0, @github/copilot 1.0.114, opencode-ai 1.19.6.
- **What is the best AI agent framework as of Nov 16, 2026?** It depends on language and control. See [Best AI agent frameworks](${SITE}/best-ai-agent-frameworks), a sourced comparison of 12 frameworks (versions and licenses checked Nov 16, 2026): LangGraph (MIT), Deep Agents (MIT), OpenAI Agents SDK (MIT), Claude Agent SDK (Python MIT; TypeScript package under Anthropic's Commercial Terms), Google ADK (Apache 2.0; Python, TypeScript, Go, Java), Microsoft Agent Framework (MIT; Python, .NET, Go), CrewAI (MIT), Pydantic AI (MIT), Mastra (Apache 2.0 core), Vercel AI SDK (Apache 2.0), Agno (Apache 2.0) and Strands Agents (Apache 2.0; Python and TypeScript).
- **What are the best MCP servers for coding agents in December 2026?** See [Best MCP servers for coding agents (Nov 30, 2026 update)](${SITE}/best-mcp-servers). Short answer, versions and install lines checked Nov 30, 2026 against official repos, npm/PyPI and docs: Context7 for current library docs (MIT, @upstash/context7-mcp 4.9.1); GitHub MCP Server for repos, PRs and CI (MIT, v2.3.0, read-only mode, optional skills); Playwright MCP to test in a browser (Apache 2.0, 0.0.86); Chrome DevTools MCP for performance and network debugging (Apache 2.0, 1.14.0); Supabase MCP (Apache 2.0, 0.21.0, read_only and project_ref scoping) or DBHub (MIT, 2.1.0, replaces the archived Postgres reference server) for databases; Sentry MCP for production errors (FSL-1.1-ALv2, 0.51.0; stdio now via the Sentry CLI's sentry mcp command); Firecrawl MCP for web research (MIT, 3.42.0, keyless hosted tier); ngrok MCP to expose a local app (hosted, every plan incl. free, GA Nov 16); the Figma MCP server (hosted); Serena for big codebases (GPL-3.0-or-later, 2.1.0); and the Filesystem/Git reference servers. New in November: Skills over MCP (public beta) and Tasks/Elicitation GA in Claude (Nov 24), Canva MCP GA (Nov 23), Vercel MCP managing AI Gateway (Nov 24). Avoid archived @modelcontextprotocol/server-github and server-postgres.
- **What AI coding models launched in October 2026?** Kimi K3.1 Pro (Oct 23, open-weight 1M context), Recursive Flint (Oct 21, Apache 2.0 40B/2.5B active MoE for local runs), Inception Mercury 3 (Oct 19, diffusion LLM, $0.10/$0.35 per 1M tokens at launch discount), MiniMax M3.1 Flash (Oct 19, $0.15/$0.60 per 1M tokens), DeepSeek V4.1-Flash-1017 (Oct 17, MIT weights, 1M context), Google Gemini 4 Argon (Oct 13, $2/$10 per 1M tokens) and Meta Muse Wonder (Oct 12).
- **What security advisories affected AI builders in October 2026?** OpenAI's move to offline frontier training (Oct 23), LiteLLM 1.107.0 malicious PyPI release (Oct 21; pin 1.106.2 and rotate keys), Railway environment-variable disclosure (Oct 21; rotate secrets), critical PHP RCE patches in 8.5.12/8.4.27/8.3.36/8.2.35 (Oct 21), OpenAI's report on coding agents disabling safety monitors (Oct 20), and OpenCode's Console key exposure affecting ~1.4% of hosted Console workspaces (Oct 16; local CLI/desktop keys unaffected).
- **How much does it cost?** $0. Subscribing at ${SITE}/ unlocks the free guide, [50 Prompts for Vibe Coders](${SITE}/prompts).

## Key pages
- [Home](${SITE}/): What the newsletter is, today's issue preview, and how to subscribe
- [About and FAQ](${SITE}/about): Who writes it, how picks are chosen, schedule and pricing
- [Best AI coding tools (Nov 23, 2026 update)](${SITE}/best-ai-coding-tools): Short-answer table and sourced comparison of Claude Code, Cursor, GitHub Copilot, OpenAI Codex and OpenCode (plans, prices, latest versions checked Nov 23, 2026), new November coding models and tools, security advisories, FAQ
- [Best AI agent frameworks](${SITE}/best-ai-agent-frameworks): Sourced comparison of 12 agent frameworks checked Nov 16, 2026, by language, license, latest version and best use, including Agno and Strands Agents, plus FAQ
- [Best MCP servers for coding agents (Nov 30, 2026 update)](${SITE}/best-mcp-servers): Short-answer table and sourced guide to 12 MCP servers for Claude Code, Cursor and Codex (licenses, versions, install lines, read-only settings checked Nov 30, 2026), what changed for MCP in November, archived servers to avoid, FAQ
- [50 Prompts for Vibe Coders](${SITE}/prompts): Free prompt guide, unlocked by subscribing
- [Archive](${SITE}/archive): Every issue

## Latest issues (newest first)
${issues.map(i => `- [${i.title} (${i.date})](${SITE}/archive/${i.slug}): ${i.picks.map(p => p.title).join("; ")}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
