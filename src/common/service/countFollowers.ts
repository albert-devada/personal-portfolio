import { Config } from "@/common/config/config";
import { MEDIA_SOCIALS_PROFILE } from "@/common/constants";
import { formatCompactFollowers, formatYouTubeHandle, extractUsernameFromUrl, mapSocialUsernamesFromProfile } from "@/function";
import type { SocialFollowersSummary, InstagramScraperResponse, TikTokScraperResponse, YouTubeScraperResponse } from "@/common/types";

const INSTAGRAM_HOST = "instagram-scraper21.p.rapidapi.com";
const TIKTOK_HOST = "tiktok-api-fast-reliable-data-scraper.p.rapidapi.com";
const YOUTUBE_HOST = "youtube138.p.rapidapi.com";
const REVALIDATE_24_HOURS = 86400;

export async function fetchInstagramFollowers(usernameOrUrl: string): Promise<number> {
    if (!Config.RapidapiKey) {
        console.warn("[FOLLOWERS_SERVICE] Missing RAPIDAPI_KEY for Instagram.");
        return 0;
    }

    const username = extractUsernameFromUrl(usernameOrUrl);

    if (!username) {
        console.warn("[FOLLOWERS_SERVICE] Invalid or empty Instagram username/URL.");
        return 0;
    }

    const apiUrl = `https://${INSTAGRAM_HOST}/api/v1/info?id_or_username=${encodeURIComponent(username)}`;

    try {
        const response = await fetch(apiUrl, {
            method: "GET",
            headers: {
                Accept: "application/json",
                "x-rapidapi-key": Config.RapidapiKey,
                "x-rapidapi-host": INSTAGRAM_HOST,
            },
            next: { revalidate: REVALIDATE_24_HOURS },
        });

        if (!response.ok) {
            console.error(`[FOLLOWERS_SERVICE] Instagram API error: ${response.status}`);
            return 0;
        }

        const json: InstagramScraperResponse = await response.json();
        const count = json?.data?.user?.follower_count;

        return typeof count === "number" && Number.isFinite(count) ? count : 0;
    } catch (error) {
        console.error("[FOLLOWERS_SERVICE] Failed to fetch Instagram followers:", error);
        return 0;
    }
}

export async function fetchTikTokFollowers(usernameOrUrl: string): Promise<number> {
    if (!Config.RapidapiKey) {
        console.warn("[FOLLOWERS_SERVICE] Missing RAPIDAPI_KEY for TikTok.");
        return 0;
    }

    const cleanUsername = extractUsernameFromUrl(usernameOrUrl);

    if (!cleanUsername) {
        console.warn("[FOLLOWERS_SERVICE] Invalid or empty TikTok username/URL.");
        return 0;
    }

    const apiUrl = `https://${TIKTOK_HOST}/user/${encodeURIComponent(`@${cleanUsername}`)}`;

    try {
        const response = await fetch(apiUrl, {
            method: "GET",
            headers: {
                Accept: "application/json",
                "x-rapidapi-key": Config.RapidapiKey,
                "x-rapidapi-host": TIKTOK_HOST,
            },
            next: { revalidate: REVALIDATE_24_HOURS },
        });

        if (!response.ok) {
            console.error(`[FOLLOWERS_SERVICE] TikTok API error: ${response.status}`);
            return 0;
        }

        const json: TikTokScraperResponse = await response.json();
        const count = json?.data?.user?.follower_count;

        return typeof count === "number" && Number.isFinite(count) ? count : 0;
    } catch (error) {
        console.error("[FOLLOWERS_SERVICE] Failed to fetch TikTok followers:", error);
        return 0;
    }
}

export async function fetchYouTubeSubscribers(usernameOrUrl: string): Promise<number> {
    if (!Config.RapidapiKey) {
        console.warn("[FOLLOWERS_SERVICE] Missing RAPIDAPI_KEY for YouTube.");
        return 0;
    }

    const formattedHandle = formatYouTubeHandle(usernameOrUrl);

    if (!formattedHandle) {
        console.warn("[FOLLOWERS_SERVICE] Invalid or empty YouTube handle/URL.");
        return 0;
    }

    const apiUrl = `https://${YOUTUBE_HOST}/channel/details/?id=${encodeURIComponent(formattedHandle)}&hl=en&gl=US`;

    try {
        const response = await fetch(apiUrl, {
            method: "GET",
            headers: {
                Accept: "application/json",
                "x-rapidapi-key": Config.RapidapiKey,
                "x-rapidapi-host": YOUTUBE_HOST,
            },
            next: { revalidate: REVALIDATE_24_HOURS },
        });

        if (!response.ok) {
            console.error(`[FOLLOWERS_SERVICE] YouTube API error: ${response.status}`);
            return 0;
        }

        const json: YouTubeScraperResponse = await response.json();
        const count = json?.stats?.subscribers;

        return typeof count === "number" && Number.isFinite(count) ? count : 0;
    } catch (error) {
        console.error("[FOLLOWERS_SERVICE] Failed to fetch YouTube subscribers:", error);
        return 0;
    }
}

export async function fetchTotalFollowers(socials: ReadonlyArray<{ title: string; href?: string }> = MEDIA_SOCIALS_PROFILE, fallbackTotal: number = 0): Promise<SocialFollowersSummary> {
    
    const {
        instagram: instagramUsername,
        tiktok: tiktokUsername,
        youtube: youtubeHandle,
    } = mapSocialUsernamesFromProfile(socials);

    const [instagram, tiktok, youtube] = await Promise.all([
        instagramUsername ? fetchInstagramFollowers(instagramUsername) : Promise.resolve(0),
        tiktokUsername ? fetchTikTokFollowers(tiktokUsername) : Promise.resolve(0),
        youtubeHandle ? fetchYouTubeSubscribers(youtubeHandle) : Promise.resolve(0),
    ]);

    const rawTotal = instagram + tiktok + youtube;
    const total = rawTotal > 0 ? rawTotal : fallbackTotal;

    return {
        instagram,
        tiktok,
        youtube,
        total,
        formattedTotal: formatCompactFollowers(total),
    };
}