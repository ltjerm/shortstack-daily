import { ogImage, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE; export const contentType = "image/png"; export const alt = "Best AI coding tools (Dec 14, 2026 update) | Short Stack Daily";
export default function Image() { return ogImage({ kicker: "Dec 14, 2026 update", sub: "Evergreen guide", title: "Best AI coding tools", foot: "5 coding agents checked against official pricing and npm" }); }
