import { ogImage, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE; export const contentType = "image/png"; export const alt = "Best AI agent frameworks (Dec 28, 2026 update) | Short Stack Daily";
export default function Image() { return ogImage({ kicker: "Dec 28, 2026 update", sub: "Evergreen guide", title: "Best AI agent frameworks", foot: "12 frameworks checked against official repos and docs" }); }
