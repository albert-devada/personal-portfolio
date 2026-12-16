export interface InstagramScraperResponse {
    status?: string;
    data?: {
        user?: {
            username?: string;
            follower_count?: number;
        };
    };
}

export interface TikTokScraperResponse {
    status?: string;
    data?: {
        status_code?: number;
        user?: {
            unique_id?: string;
            follower_count?: number;
        };
    };
}

export interface YouTubeScraperResponse {
    channelId?: string;
    username?: string;
    stats?: {
        subscribers?: number | null;
        subscribersText?: string | null;
    };
}

export interface SocialFollowersSummary {
    instagram: number;
    tiktok: number;
    youtube: number;
    total: number;
    formattedTotal: string;
}

export interface ParsedSocialUsernames {
    instagram?: string;
    tiktok?: string;
    youtube?: string;
}