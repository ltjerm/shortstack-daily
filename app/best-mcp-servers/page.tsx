import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import SignupForm from "@/components/SignupForm";
import { SITE } from "@/lib/site";

const TITLE = "Best MCP servers for coding agents (Dec 21, 2026 update)";
export const metadata: Metadata = {
  title: "Best MCP Servers for Coding Agents (December 2026): 12 Checked Dec 21 — GitHub, Context7, Playwright, Chrome DevTools & More",
  description: "Short-answer table plus a sourced guide to 12 MCP servers for Claude Code, Grok Build (formerly Cursor), Codex and other coding agents, checked Dec 21, 2026 against official repos, npm/PyPI and docs: GitHub, Context7, Playwright, Chrome DevTools, Supabase, DBHub, Sentry, Firecrawl, ngrok, Figma, Serena and the Filesystem/Git reference servers. What changed in December, licenses, versions, install lines and read-only modes.",
  alternates: { canonical: `${SITE}/best-mcp-servers` },
  openGraph: { title: TITLE, description: "12 MCP servers for coding agents, checked Dec 21, 2026 against their official repos and docs: short answer, what each adds, license, latest version, install line, how to scope it down and what changed in December.", url: `${SITE}/best-mcp-servers`, type: "article", siteName: "Short Stack Daily" },
  twitter: { card: "summary_large_image", creator: "@supjeremyyy", title: TITLE },
};

type Srv = {
  name: string;
  maker: string;
  job: string;
  license: string;
  version: string;
  install: string;
  scope: string;
  notes: string;
  docs: string;
  repo: string;
  issue?: { slug: string; anchor?: string; label: string };
};

// Licenses and versions from each GitHub repo, npm or PyPI, checked Dec 21, 2026. Install lines copied from each project's README or docs (re-read Nov 30, 2026; package versions re-checked Dec 21, 2026). Star counts from the GitHub API, Dec 21, 2026.
const servers: Srv[] = [
  {
    name: "GitHub MCP Server", maker: "GitHub", job: "Repos, issues, pull requests, Actions runs and code security alerts",
    license: "MIT", version: "v2.4.1 (Dec 17, 2026)",
    install: "Remote: https://api.githubcopilot.com/mcp/ (read-only: https://api.githubcopilot.com/mcp/readonly)",
    scope: "Pick toolsets (--toolsets repos,issues,pull_requests,…) and use --read-only or a /readonly URL for review work.",
    notes: "GitHub's official server, hosted remotely or run locally with Docker. The local server can now bundle workflow skills (codebase exploration, issue authoring, Copilot task delegation and more) with --features=skills; they're off by default. The old reference package @modelcontextprotocol/server-github is archived, and npm marks it \"Archived and unmaintained; no security guarantees\", so use this one. About 35.4k GitHub stars.",
    docs: "https://github.com/github/github-mcp-server#readme", repo: "https://github.com/github/github-mcp-server",
  },
  {
    name: "Context7", maker: "Upstash", job: "Current, version-specific library docs pulled into the prompt",
    license: "MIT", version: "@upstash/context7-mcp 4.9.15 (Dec 18, 2026)",
    install: "npx ctx7 setup (Node.js 22.13+), or remote https://mcp.context7.com/mcp with an API key header",
    scope: "Setup signs you in with OAuth and generates an API key. It asks whether to install the MCP server or a CLI + skill instead (no MCP needed); --cursor, --claude or --opencode target one agent, and npx ctx7 remove undoes it.",
    notes: "Fixes the most common agent mistake: writing against an API version that isn't the one you installed. After the reference servers, it's the second most-starred server on this list (about 66.8k stars).",
    docs: "https://context7.com/docs/resources/all-clients", repo: "https://github.com/upstash/context7",
  },
  {
    name: "Playwright MCP", maker: "Microsoft", job: "Drive a real browser through accessibility snapshots, not screenshots",
    license: "Apache 2.0", version: "@playwright/mcp 0.0.88 (Dec 17, 2026)",
    install: "claude mcp add playwright npx @playwright/mcp@latest",
    scope: "Microsoft's README says high-throughput coding agents may do better with Playwright CLI + skills, which uses fewer tokens. Keep MCP for long, stateful browser sessions.",
    notes: "Lets the agent click through your app and check its own work. Still pre-1.0 (0.0.x), so pin a version in CI. About 41.3k stars.",
    docs: "https://github.com/microsoft/playwright-mcp#readme", repo: "https://github.com/microsoft/playwright-mcp",
  },
  {
    name: "Chrome DevTools MCP", maker: "Google Chrome DevTools team", job: "Performance traces, console and network debugging in a live Chrome",
    license: "BSD-3-Clause", version: "chrome-devtools-mcp 1.17.0 (Dec 17, 2026)",
    install: "claude mcp add chrome-devtools --scope user npx chrome-devtools-mcp@latest",
    scope: "Usage statistics are on by default; add --no-usage-statistics to opt out. Don't point it at a browser profile with personal data.",
    notes: "Officially supports Google Chrome and Chrome for Testing. Performance tools may send trace URLs to the CrUX API for field data (turn off with --no-performance-crux). The package now ships skills too (accessibility audits, LCP, memory leaks, cookies), installable as one plugin with the server. About 64.0k stars, more than Playwright MCP. npm and the repo LICENSE list BSD-3-Clause as of 1.17.0 (Dec 17, 2026); earlier releases, including 1.14.0 through 1.16.0, were Apache-2.0.",
    docs: "https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md", repo: "https://github.com/ChromeDevTools/chrome-devtools-mcp",
  },
  {
    name: "Serena", maker: "Oraios AI", job: "Symbol-level code navigation and edits through language servers",
    license: "GPL-3.0-or-later (Serena app); SolidLSP component MIT", version: "serena-agent 2.1.0 (Oct 19, 2026)",
    install: "uv tool install -p 3.13 serena-agent",
    scope: "Serena's README warns against installing it from MCP or plugin marketplaces, which it says carry outdated install commands. Follow its own client setup docs.",
    notes: "Gives the agent find-symbol and refactor-style tools instead of grep and whole-file reads, which helps in large codebases. An optional paid JetBrains plugin backend exists. No new release since 2.1.0 (Oct 19), but the repo is still active (checked Dec 21). About 32.4k stars.",
    docs: "https://github.com/oraios/serena#readme", repo: "https://github.com/oraios/serena",
  },
  {
    name: "Sentry MCP", maker: "Sentry", job: "Production errors, issues, traces and logs from your Sentry projects",
    license: "FSL-1.1-ALv2 (Functional Source License)", version: "@sentry/mcp-server 4.9.0 (Dec 18, 2026)",
    install: "Remote: https://mcp.sentry.dev/mcp, or stdio through the Sentry CLI: sentry auth login, then claude mcp add sentry -- sentry mcp",
    scope: "Use a user auth token with only the scopes you need. The AI-powered search tools need an LLM provider key; the other tools work without one.",
    notes: "Built for human-in-the-loop coding agents, not as a general Sentry API wrapper. The code lives in the getsentry/toolkit repo alongside the Sentry CLI, whose `sentry mcp` command is now the recommended stdio route; the README labels npx @sentry/mcp-server as legacy. There's also a Claude Code plugin (claude plugin marketplace add getsentry/sentry-mcp). FSL is source-available and converts to Apache 2.0 later; it isn't an OSI open-source license.",
    docs: "https://mcp.sentry.dev", repo: "https://github.com/getsentry/toolkit",
  },
  {
    name: "Supabase MCP", maker: "Supabase", job: "Tables, SQL, config, logs and docs for a Supabase project",
    license: "Apache 2.0", version: "@supabase/mcp-server-supabase 0.22.0 (Dec 16, 2026)",
    install: "Remote: https://mcp.supabase.com/mcp?project_ref=<project-ref>&read_only=true&features=database,docs",
    scope: "Scope to one project with project_ref, add read_only=true, and limit features (for example features=database,docs). Supabase asks you to read its security best practices first.",
    notes: "Your MCP client prompts you to log in to Supabase during setup. Connect to a development project, not production, unless a task really needs it. About 3.1k stars.",
    docs: "https://supabase.com/docs/guides/getting-started/mcp", repo: "https://github.com/supabase/mcp",
  },
  {
    name: "DBHub", maker: "Bytebase", job: "One server for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle and SQLite",
    license: "MIT", version: "@bytebase/dbhub 2.3.0 (Dec 18, 2026)",
    install: "npx @bytebase/dbhub@latest --transport http --port 8080 --dsn \"postgres://user:password@localhost:5432/dbname?sslmode=disable\"",
    scope: "With --dsn alone, its execute_sql tool can also write. For read-only, point --config at a TOML file that sets readonly = true, and add row limits and query timeouts. DBHub's README calls read-only mode a guardrail, not a permission boundary, so also connect as a database user that can only read.",
    notes: "A lightweight option if you're not on Supabase. Bytebase points teams that need approval flows, masking and audit logs to its paid Bytebase product. It's the maintained replacement for the archived reference Postgres server (@modelcontextprotocol/server-postgres). Now on 2.x. About 4.2k stars.",
    docs: "https://dbhub.ai/", repo: "https://github.com/bytebase/dbhub",
  },
  {
    name: "Firecrawl MCP", maker: "Firecrawl", job: "Search, scrape, map and crawl the web into clean markdown",
    license: "MIT", version: "firecrawl-mcp 3.46.0 (Dec 19, 2026)",
    install: "env FIRECRAWL_API_KEY=fc-YOUR_API_KEY npx -y firecrawl-mcp",
    scope: "The full profile now lists 34 tools with default settings. On the hosted keyless free tier (https://mcp.firecrawl.dev/v2/mcp), only scrape, search and parse work without a key, rate-limited, which keeps tool lists short.",
    notes: "Useful when the agent needs a page its built-in fetch can't read well. Scraping uses Firecrawl credits on its hosted API. About 8.1k stars.",
    docs: "https://docs.firecrawl.dev/mcp-server", repo: "https://github.com/firecrawl/firecrawl-mcp-server",
  },
  {
    name: "ngrok MCP", maker: "ngrok", job: "Endpoints, traffic logs and Traffic Policy rules (like rate limits) for your ngrok tunnels",
    license: "Hosted service (not open source)", version: "Remote server (GA Nov 16, 2026)",
    install: "claude mcp add --transport http --scope user ngrok https://mcp.ngrok.com/mcp, then claude mcp login ngrok",
    scope: "It signs in with OAuth instead of your API key and can do anything your ngrok plan allows, so review Traffic Policy changes before you save them.",
    notes: "Works on every ngrok plan, including free (per ngrok). Useful when your agent needs to expose a local app for a webhook or a demo and then check what hit it.",
    docs: "https://ngrok.com/blog/mcp", repo: "https://ngrok.com/blog/mcp",
    issue: { slug: "issue-025", anchor: "pick-2", label: "Issue #25" },
  },
  {
    name: "Figma MCP server", maker: "Figma", job: "Design context from Figma frames for code, plus writing back to the canvas",
    license: "Hosted service (not open source)", version: "Remote server (hosted)",
    install: "Remote: https://mcp.figma.com/mcp (recommended by Figma over the desktop server)",
    scope: "Writing to the canvas needs the remote server and a Full seat outside your drafts. Figma says it's free during the beta and will become a usage-based paid feature.",
    notes: "Supported in Claude Code, Codex, Cursor, Copilot CLI, VS Code, OpenCode, Xcode (beta) and more, per Figma's client table. The Figma MCP can also call Weave image and video models.",
    docs: "https://developers.figma.com/docs/figma-mcp-server/", repo: "https://developers.figma.com/docs/figma-mcp-server/",
    issue: { slug: "issue-010", anchor: "pick-3", label: "Issue #10" },
  },
  {
    name: "Filesystem and Git reference servers", maker: "MCP project (modelcontextprotocol/servers)", job: "Read and write files in allowed folders; read and act on a local Git repo",
    license: "Moving from MIT to Apache 2.0 (per the repo's LICENSE); mcp-server-git on PyPI: MIT", version: "@modelcontextprotocol/server-filesystem 2.5.0 (Dec 18, 2026); mcp-server-git 2026.12.18",
    install: "mcp-server-filesystem --read-only /path/to/project (npm: @modelcontextprotocol/server-filesystem)",
    scope: "List only the folders it needs and add --read-only to drop every write tool. Confine the Git server to one repo with --repository.",
    notes: "Reference implementations from the MCP project itself. Mostly useful for chat clients without built-in file tools; Claude Code, Codex and Grok Build (formerly Cursor) already read and edit files. Many other reference servers (GitHub, Postgres, Brave Search, Google Drive and more) are archived; Brave now ships its own official server. About 93.1k stars on the repo.",
    docs: "https://github.com/modelcontextprotocol/servers#readme", repo: "https://github.com/modelcontextprotocol/servers",
  },
];

const alsoWorth: { name: string; what: string; issue: string; anchor?: string; source: string }[] = [
  { name: "OpenCode Browse", what: "An MCP server plus Chromium extension (Nov 7, 2026) that lets agents drive your own signed-in browser, take screenshots and save HAR files, then hand the tab back to you for logins, 2FA and payments.", issue: "issue-019", anchor: "pick-3", source: "https://opencode.ai/product/browse" },
  { name: "Canva MCP", what: "Generally available with no waitlist (Nov 23, 2026), alongside new REST APIs, an expanded Canva CLI and service accounts. Agents can generate editable designs, images and video, remove backgrounds, resize and export.", issue: "issue-030", anchor: "pick-2", source: "https://www.canva.com/newsroom/news/canva-mcp-update/" },
  { name: "Google Connected Apps", what: "Public beta (Oct 28, 2026, US waitlist) for putting your own cloud-hosted MCP server inside Gemini and Google Search. This is about shipping an MCP server, not using one.", issue: "issue-012", anchor: "pick-3", source: "https://shortstackdaily.com/archive/issue-012#pick-3" },
  { name: "Security check: Claude Code settings.local.json", what: "Apiiro reported that \"Yes, and don't ask again\" can save exact commands, secrets included, in .claude/settings.local.json, with 1,122 public GitHub copies holding at least one secret (per The Hacker News, Nov 7). Check that file before you add servers with tokens.", issue: "issue-019", anchor: "pick-1", source: "https://thehackernews.com/2026/11/claude-codes-dont-ask-again-file.html" },
];

const shortAnswer: [string, string, string, string, string][] = [
  ["Current library docs", "Context7", "npx ctx7 setup", "MIT; hosted API with a key", "4.9.15 (Dec 18)"],
  ["Repos, PRs, issues, CI", "GitHub MCP Server", "https://api.githubcopilot.com/mcp/", "MIT", "v2.4.1 (Dec 17)"],
  ["Test your app in a browser", "Playwright MCP", "npx @playwright/mcp@latest", "Free, Apache 2.0", "0.0.88 (Dec 17)"],
  ["Debug performance, console, network", "Chrome DevTools MCP", "npx chrome-devtools-mcp@latest", "Free, BSD-3-Clause", "1.17.0 (Dec 17)"],
  ["A Supabase project", "Supabase MCP", "https://mcp.supabase.com/mcp", "Apache 2.0", "0.22.0 (Dec 16)"],
  ["Postgres, MySQL, SQL Server, SQLite…", "DBHub", "npx @bytebase/dbhub@latest", "Free, MIT", "2.3.0 (Dec 18)"],
  ["Production errors", "Sentry MCP", "https://mcp.sentry.dev/mcp", "FSL-1.1-ALv2; needs Sentry", "4.9.0 (Dec 18)"],
  ["Web search and scraping", "Firecrawl MCP", "https://mcp.firecrawl.dev/v2/mcp", "MIT; keyless tier rate-limited", "3.46.0 (Dec 19)"],
  ["Expose a local app, read its traffic", "ngrok MCP", "https://mcp.ngrok.com/mcp", "Hosted; every plan incl. free", "GA Nov 16"],
  ["Build from Figma designs", "Figma MCP server", "https://mcp.figma.com/mcp", "Hosted; canvas writes free in beta", "Hosted"],
  ["Navigate a huge codebase", "Serena", "uv tool install -p 3.13 serena-agent", "GPL-3.0-or-later", "2.1.0 (Oct 19)"],
];

const novemberNew: { name: string; what: string; issue: string; anchor?: string; source: string }[] = [
  { name: "Skills over MCP (public beta) + Tasks and Elicitation (GA)", what: "Since Nov 24, an MCP server can publish skills (workflows, playbooks) next to its tools, and Claude loads one only when needed. Tasks (long-running background work) and Elicitation (pause and ask the user mid-call) are GA on Claude Pro, Max and Ultra. They're part of the open MCP spec, not Claude-only.", issue: "issue-031", anchor: "pick-1", source: "https://claude.com/resources/articles/skills-over-mcp-tasks-and-more" },
  { name: "MCP turned two", what: "The maintainers' anniversary recap covers stateless servers, MCP Apps and Skills over MCP.", issue: "issue-033", source: "https://blog.modelcontextprotocol.io/posts/mcp-turns-two/" },
  { name: "ngrok MCP server (GA)", what: "Nov 16: list endpoints, read traffic logs, and write and validate Traffic Policy rules from your coding agent, on every plan including free. Now on the list above.", issue: "issue-025", anchor: "pick-2", source: "https://ngrok.com/blog/mcp" },
  { name: "Paper remote MCP (early access)", what: "Nov 16: cloud agents and CI jobs can read and write Paper design files without Paper Desktop open. Metered like local MCP (Free gets 100 tool calls a week); long-term pricing was due about a month later.", issue: "issue-025", anchor: "pick-3", source: "https://paper.design/docs/mcp" },
  { name: "Canva MCP (GA)", what: "Nov 23: no waitlist, plus new REST APIs, an expanded CLI and service accounts. Canva says 72% of typed CLI commands in October came from agents (Canva's number).", issue: "issue-030", anchor: "pick-2", source: "https://www.canva.com/newsroom/news/canva-mcp-update/" },
  { name: "Vercel MCP manages AI Gateway", what: "Nov 24: agents connected to Vercel MCP can create virtual models, add routing rules and set spend budgets for teams, projects and members in plain language.", issue: "issue-031", anchor: "pick-4", source: "https://vercel.com/changelog/agents-can-now-manage-ai-gateway-through-vercel-mcp" },
  { name: "Gemini API Tool Retrieval (preview)", what: "Not an MCP server, but it targets the same problem as trimming servers: mark tools defer_loading: true and the model loads a full schema only when it needs it. No separate charge.", issue: "issue-028", anchor: "pick-2", source: "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/" },
];


const decemberNew: { name: string; what: string; issue?: string; anchor?: string; source: string }[] = [
  { name: "Google SpannerCG (open source)", what: "Dec 18: an open-source code-graph indexer and MCP tool that maps a repository so coding agents can pull code slices, caller chains and impact paths instead of scanning files. Google says internal tests showed up to 50% fewer tokens and up to 65% fewer tool calls, varying by codebase and model (vendor claim). It connects to Claude Code, Antigravity and Codex over MCP. MIT, about 700 GitHub stars on Dec 21.", issue: "issue-049", anchor: "pick-4", source: "https://github.com/cloudspannerecosystem/spannercg" },
  { name: "Sentry MCP server moves to 4.x", what: "On Dec 4, @sentry/mcp-server jumped from 0.51.0 to 4.0.0, matching the Sentry CLI's v4 line. Latest on Dec 21: 4.9.0 (Dec 18). The stdio route is still the Sentry CLI's sentry mcp command, or the remote server at mcp.sentry.dev.", source: "https://github.com/getsentry/toolkit/releases/tag/cli%404.9.0" },
  { name: "GitHub MCP Server 2.4.1", what: "Dec 17: adds a pull request auto-merge tool and a list_code_quality_findings tool, among other changes. Still MIT.", source: "https://github.com/github/github-mcp-server/releases/tag/v2.4.1" },
  { name: "Chrome DevTools MCP license change", what: "Release 1.17.0 (Dec 17) lists BSD-3-Clause on npm, and the repo LICENSE is the BSD 3-clause text. Releases 1.14.0 through 1.16.0 listed Apache-2.0. 1.17.0 also adds a custom performance-track analysis tool.", source: "https://github.com/ChromeDevTools/chrome-devtools-mcp/releases/tag/chrome-devtools-mcp-v1.17.0" },
  { name: "Figma MCP can edit prototypes", what: "Since Dec 10, Codex, Cursor and other agents can create and edit prototypes through Figma's MCP, then turn interactions into code.", issue: "issue-043", anchor: "pick-2", source: "https://www.figma.com/release-notes/" },
  { name: "GitHub Noodles technical preview", what: "Dec 15, by invitation: a shared workspace next to your repos. Local coding agents connect through a plugin with an MCP server so they can pick up tasks.", issue: "issue-046", anchor: "pick-3", source: "https://github.blog/changelog/2026-12-15-github-noodles-in-technical-preview/" },
  { name: "Runlayer raises $90M", what: "Dec 10: Runlayer, an MCP gateway and control layer for enterprise AI, raised a $90M Series B led by ICONIQ.", issue: "issue-044", anchor: "pick-4", source: "https://www.runlayer.com/blog/series-b" },
  { name: "Interoperable Context letter", what: "Dec 7: OpenAI, Microsoft, Nvidia and Notion said they will adopt and extend standards so context can move between agents, naming MCP, AGENTS.md, Agent Skills and Agent Plugins as the starting point.", issue: "issue-040", anchor: "pick-1", source: "https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect" },
];

const faq: [string, string][] = [
  ["What are the best MCP servers for coding agents in December 2026?", "Start with three: Context7 for current library docs, GitHub's official GitHub MCP Server for issues, PRs and CI, and Playwright MCP or Chrome DevTools MCP so the agent can check its own work in a real browser. Add Supabase MCP or DBHub for databases, Sentry MCP for production errors, Firecrawl for web research, ngrok MCP to expose and inspect a local app, Serena for symbol-level navigation in big codebases, and the Figma MCP server if you build from designs. Versions and install lines were checked Dec 21, 2026."],
  ["What changed for MCP in December 2026?", "Google open-sourced SpannerCG, a code-graph indexer and MCP tool (Dec 18). Sentry's MCP server jumped from 0.51.0 to the 4.x line on Dec 4 (4.9.0 on Dec 18). GitHub MCP Server reached v2.4.1 (Dec 17). Chrome DevTools MCP 1.17.0 lists BSD-3-Clause instead of Apache 2.0. Figma's MCP can now create and edit prototypes, and GitHub opened an invite-only Noodles preview that agents reach through an MCP plugin."],
  ["What changed for MCP in November 2026?", "Skills over MCP went to public beta and Tasks and Elicitation went GA in Claude (Nov 24), as part of the open MCP spec. MCP turned two. ngrok (Nov 16) and Canva (Nov 23) made their MCP servers generally available, Paper opened remote MCP in early access, and Vercel MCP can now manage AI Gateway budgets and routing. On this list, GitHub MCP Server and Chrome DevTools MCP now ship skills, and Sentry now recommends running its server through the Sentry CLI."],
  ["Which MCP servers should I stop using?", "The archived reference servers. @modelcontextprotocol/server-github and @modelcontextprotocol/server-postgres are archived, and npm marks them \"Archived and unmaintained; no security guarantees.\" Use GitHub's official GitHub MCP Server and DBHub (or your database vendor's server) instead. The Brave Search reference server is archived too; Brave publishes an official one."],
  ["Which MCP servers work with Claude Code, Grok Build (formerly Cursor) and Codex?", "All of the servers on this page use standard MCP transports (local stdio or remote HTTP), so any MCP client can connect. Several READMEs include a one-line Claude Code install, for example `claude mcp add playwright npx @playwright/mcp@latest`. Figma's docs list support for Claude Code, Codex, Cursor, Copilot CLI, VS Code, OpenCode and others."],
  ["How many MCP servers should I run at once?", "Fewer than you think. Every server adds tool definitions to the model's context. GitHub's server lets you enable only the toolsets you need for this reason, Firecrawl's full profile lists 34 tools while its keyless endpoint works with just 3, Skills over MCP lets servers keep playbooks out of context until they're needed, and Microsoft's Playwright README suggests coding agents may do better with its CLI + skills than with MCP because it uses fewer tokens. Turn servers on per project, not globally."],
  ["Are MCP servers safe to give my repo and database?", "Scope them like any API token. Use read-only modes where they exist (GitHub --read-only or /readonly URLs, Supabase read_only=true, the Filesystem server's --read-only, DBHub's read-only mode), connect to development data rather than production, and give tokens the fewest scopes possible. Also check where your client stores approvals; Short Stack covered Claude Code saving secrets in .claude/settings.local.json in Issue #19."],
  ["Are these MCP servers free and open source?", "Most are. GitHub MCP Server, Context7, DBHub and Firecrawl MCP are MIT. Playwright MCP and Supabase MCP are Apache 2.0. Chrome DevTools MCP is BSD-3-Clause as of 1.17.0 (it was Apache 2.0 through 1.16.0). Serena is GPL-3.0-or-later. Sentry's MCP server is FSL-1.1-ALv2, which is source-available rather than OSI open source. The Figma and ngrok MCP servers are hosted services; ngrok's works on its free plan. Several connect to paid products (Sentry, Supabase, Firecrawl, Figma, Context7's hosted API), so check each vendor's plans."],
  ["How was this list made?", "We checked every server on Dec 21, 2026 against its official GitHub repo (license, stars, latest release, archived or not), npm or PyPI (latest version and deprecation flags) and its own README or docs (install line and safety settings). Hosted servers (Figma, ngrok) were checked against the vendor's own docs or launch post. No prices are listed because we didn't verify them on vendor pricing pages. No affiliate links and no sponsored placements."],
];

export default function McpServers() {
  const items = [...servers.map(s => ({ name: s.name, url: s.repo })), ...alsoWorth.map(a => ({ name: a.name, url: a.source }))];
  return (<main className="page">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: TITLE, itemListElement: items.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.url })) }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: TITLE, datePublished: "2026-11-09", dateModified: "2026-12-21", image: [`${SITE}/best-mcp-servers/opengraph-image`], author: { "@type": "Person", name: "Jeremy Hernandez", url: "https://x.com/supjeremyyy" }, publisher: { "@type": "Organization", name: "Short Stack Daily", url: SITE }, mainEntityOfPage: `${SITE}/best-mcp-servers` }} />
    <p className="eyebrow mono">Evergreen guide · Dec 21, 2026 update</p>
    <h1>Best <i className="serif">MCP servers</i> for coding agents (Dec 21, 2026 update)</h1>
    <p className="sub">Twelve MCP servers that give Claude Code, Grok Build (formerly Cursor), Codex and other coding agents something they can&apos;t do on their own: GitHub, Context7, Playwright, Chrome DevTools, Supabase, DBHub, Sentry, Firecrawl, ngrok, Figma, Serena and the Filesystem/Git reference servers. Licenses, versions and install lines checked against official repos, npm/PyPI and docs on Dec 21, 2026, plus what changed for MCP in December. No affiliate links.</p>

    <section className="p-sec">
      <h2>Short answer</h2>
      <p className="dim">Checked Dec 21, 2026 against each server&apos;s repo, npm/PyPI and docs.</p>
      <div className="cmp-wrap">
        <table className="cmp">
          <thead><tr><th>If you need…</th><th>Use</th><th>Connect</th><th>Cost / license</th><th>Latest (Dec 21, 2026)</th></tr></thead>
          <tbody>
            {shortAnswer.map(r => (<tr key={r[0]}><td>{r[0]}</td><td><strong>{r[1]}</strong></td><td><code>{r[2]}</code></td><td>{r[3]}</td><td>{r[4]}</td></tr>))}
          </tbody>
        </table>
      </div>
    </section>

    <section className="issue-top-cta">
      <p>Get new MCP servers in your inbox every weekday, free.</p>
      <SignupForm compact placement="guide_mcp_servers_top" />
    </section>

    <section className="p-sec">
      <h2>Quick pick</h2>
      <ul className="tools">
        <li><p><strong>Start here (most projects):</strong> Context7 + GitHub MCP Server + Playwright MCP</p></li>
        <li><p><strong>Frontend performance and debugging:</strong> Chrome DevTools MCP</p></li>
        <li><p><strong>Database:</strong> Supabase MCP (on Supabase) · DBHub (Postgres, MySQL, SQL Server, SQLite and more)</p></li>
        <li><p><strong>Production errors:</strong> Sentry MCP · <strong>Web research:</strong> Firecrawl MCP</p></li>
        <li><p><strong>Large codebases:</strong> Serena · <strong>Building from designs:</strong> Figma MCP server</p></li>
        <li><p><strong>Webhooks and demos from localhost:</strong> ngrok MCP</p></li>
      </ul>
    </section>

    <section className="p-sec">
      <h2>MCP servers compared</h2>
      <p className="dim">Latest versions from GitHub releases, npm and PyPI; licenses from each repo or package, as of Dec 21, 2026.</p>
      <div className="cmp-wrap">
        <table className="cmp">
          <thead><tr><th>Server</th><th>What it adds</th><th>License</th><th>Latest version</th></tr></thead>
          <tbody>
            {servers.map(s => (<tr key={s.name}><td><strong>{s.name}</strong><br /><span className="dim">{s.maker}</span></td><td>{s.job}</td><td>{s.license}</td><td>{s.version}</td></tr>))}
          </tbody>
        </table>
      </div>
      <ul className="tools">
        {servers.map(s => (<li key={s.name}>
          <h3>{s.name} <span className="dim">({s.maker})</span></h3>
          <p><strong>What it adds:</strong> {s.job}</p>
          <p><strong>Install:</strong> <code>{s.install}</code></p>
          <p><strong>Scope it down:</strong> {s.scope}</p>
          <p className="dim">{s.notes} <span className="mono">License: {s.license}.</span></p>
          <p className="mono">
            <a className="ul" href={s.docs} target="_blank" rel="noreferrer">Docs ↗</a>
            {s.repo !== s.docs && <>{" · "}<a className="ul" href={s.repo} target="_blank" rel="noreferrer">GitHub ↗</a></>}
            {s.issue && <>{" · "}<a className="ul" href={`/archive/${s.issue.slug}${s.issue.anchor ? "#" + s.issue.anchor : ""}`}>In {s.issue.label}</a></>}
          </p>
        </li>))}
      </ul>
    </section>

    <section className="p-sec">
      <h2>New in December 2026</h2>
      <p className="dim">MCP news from Short Stack Daily issues #40–#49 (Dec 8–21, 2026), plus version changes checked Dec 21, 2026.</p>
      <ul className="tools">{decemberNew.map(a => (<li key={a.name}>
        <h3>{a.name}</h3><p>{a.what}</p>
        <p className="mono">{a.issue ? <><a className="ul" href={`/archive/${a.issue}${a.anchor ? "#" + a.anchor : ""}`}>Read it in Issue #{+a.issue.slice(-3)}</a>{" · "}</> : null}<a className="ul" href={a.source} target="_blank" rel="noreferrer">Source ↗</a></p>
      </li>))}</ul>
    </section>

    <section className="p-sec">
      <h2>New in November 2026</h2>
      <p className="dim">MCP news from Short Stack Daily issues #24–#34 (Nov 16–30, 2026).</p>
      <ul className="tools">{novemberNew.map(a => (<li key={a.name}>
        <h3>{a.name}</h3><p>{a.what}</p>
        <p className="mono"><a className="ul" href={`/archive/${a.issue}${a.anchor ? "#" + a.anchor : ""}`}>Read it in Issue #{+a.issue.slice(-3)}</a>{" · "}<a className="ul" href={a.source} target="_blank" rel="noreferrer">Source ↗</a></p>
      </li>))}</ul>
    </section>

    <section className="p-sec">
      <h2>Also worth knowing</h2>
      <ul className="tools">{alsoWorth.map(a => (<li key={a.name}>
        <h3>{a.name}</h3><p>{a.what}</p>
        <p className="mono"><a className="ul" href={`/archive/${a.issue}${a.anchor ? "#" + a.anchor : ""}`}>Read it in Issue #{+a.issue.slice(-3)}</a>{!a.source.startsWith(SITE) && <>{" · "}<a className="ul" href={a.source} target="_blank" rel="noreferrer">Source ↗</a></>}</p>
      </li>))}</ul>
    </section>

    <section className="p-sec"><h2>Quick answers</h2>
      <dl className="faq">{faq.map(([q, a]) => (<div key={q}><dt>{q}</dt><dd>{a}</dd></div>))}</dl></section>
    <p className="dim">Choosing the agent itself? See <a className="ul" href="/best-ai-coding-tools">Best AI coding tools</a>. Building your own agent? See <a className="ul" href="/best-ai-agent-frameworks">Best AI agent frameworks</a>.</p>
    <section className="cta"><h2>Get new MCP servers and agent tools every weekday.</h2><SignupForm compact placement="guide_mcp_servers" /></section>
  </main>);
}
