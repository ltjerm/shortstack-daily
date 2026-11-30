import { ogImage, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE; export const contentType = "image/png"; export const alt = "Best MCP servers for coding agents (Nov 30, 2026 update) | Short Stack Daily";
export default function Image() { return ogImage({ kicker: "Nov 30, 2026 update", sub: "Evergreen guide", title: "Best MCP servers for coding agents", foot: "12 servers checked against their official repos and docs" }); }
