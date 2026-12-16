import type { ParsedSocialUsernames } from "@/common/types";

export function formatCompactFollowers(total: number): string {
    return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(total);
}

export function formatYouTubeHandle(rawUrlOrHandle?: string): string {
    if (!rawUrlOrHandle) return "";
    const raw = rawUrlOrHandle.trim();
    if (!raw) return "";

    try {
        if (raw.includes("/") || raw.includes(".")) {
            const normalizedUrl = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
            const { pathname } = new URL(normalizedUrl);
            const segments = pathname.split("/").filter(Boolean);
            if (segments.length === 0) return "";
            const handleSegment = segments.find((seg) => seg.startsWith("@"));
            if (handleSegment) return `@${handleSegment.replace(/^@+/, "").trim()}`;
            if (segments[0].toLowerCase() === "channel" && segments[1]) return segments[1].trim();
            if (["c", "user"].includes(segments[0].toLowerCase()) && segments[1]) return `@${segments[1].replace(/^@+/, "").trim()}`;
            const cleanSegment = segments[0].replace(/^@+/, "").trim();
            return cleanSegment.startsWith("UC") ? cleanSegment : `@${cleanSegment}`;
        }
    } catch {
        // Fallback
    }

    const clean = raw.replace(/^@+/, "").trim();
    if (!clean) return "";
    return clean.startsWith("UC") ? clean : `@${clean}`;
}

export function extractUsernameFromUrl(rawUrl?: string): string {
    if (!rawUrl) return "";
    const raw = rawUrl.trim();
    if (!raw) return "";
    if (!raw.includes("/") && !raw.includes(".")) return raw.replace(/^@+/, "").trim();

    try {
        const normalizedUrl = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
        const { hostname, pathname } = new URL(normalizedUrl);
        const host = hostname.replace(/^www\./i, "").toLowerCase();
        const segments = pathname.split("/").filter(Boolean);

        if (segments.length === 0) return "";

        if (host.includes("instagram.com") || host.includes("instagr.am")) {
            const firstSegment = segments[0];
            if (["p", "reel", "reels", "stories", "explore", "accounts"].includes(firstSegment.toLowerCase())) return "";
            return firstSegment.replace(/^@+/, "").trim();
        }

        if (host.includes("tiktok.com")) {
            const handleSegment = segments.find((seg) => seg.startsWith("@")) || segments[0];
            return handleSegment.replace(/^@+/, "").trim();
        }

        if (host.includes("youtube.com") || host.includes("youtu.be")) return formatYouTubeHandle(normalizedUrl);
        return segments[0].replace(/^@+/, "").trim();
    } catch {
        return raw.replace(/^@+/, "").trim();
    }
}

export function mapSocialUsernamesFromProfile(socials: ReadonlyArray<{ title: string; href?: string }>): ParsedSocialUsernames {
    const mapped: ParsedSocialUsernames = {
        instagram: "",
        tiktok: "",
        youtube: "",
    };

    for (const item of socials) {
        const platform = item.title?.trim().toLowerCase();
        if (!item.href) continue;

        if (platform === "instagram") {
            mapped.instagram = extractUsernameFromUrl(item.href);
        } else if (platform === "tiktok") {
            mapped.tiktok = extractUsernameFromUrl(item.href);
        } else if (platform === "youtube") {
            mapped.youtube = formatYouTubeHandle(item.href);
        }
    }

    return mapped;
}