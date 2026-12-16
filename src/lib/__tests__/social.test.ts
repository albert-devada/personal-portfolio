import { extractUsernameFromUrl, formatYouTubeHandle, mapSocialUsernamesFromProfile, formatCompactFollowers } from "@/function";
import { fetchTotalFollowers } from "@/common/service/countFollowers";

jest.mock("@/common/config/config", () => ({
    Config: {
        RapidapiKey: "test-rapidapi-key",
    },
}));

describe("Social Media & Followers Library", () => {
    const originalFetch = global.fetch;

    afterEach(() => {
        global.fetch = originalFetch;
        jest.restoreAllMocks();
    });

    describe("extractUsernameFromUrl & formatYouTubeHandle", () => {
        it("should extract Instagram and TikTok usernames correctly", () => {
            expect(extractUsernameFromUrl("https://instagram.com/albert_devada")).toBe("albert_devada");
            expect(extractUsernameFromUrl("https://instagram.com/reel/xyz123")).toBe("");
            expect(extractUsernameFromUrl("https://tiktok.com/@albert_devada")).toBe("albert_devada");
        });

        it("should format YouTube handles and channel IDs consistently", () => {
            expect(formatYouTubeHandle("https://www.youtube.com/@albert_devada")).toBe("@albert_devada");
            expect(formatYouTubeHandle("albert_devada")).toBe("@albert_devada");
            expect(formatYouTubeHandle("UC1234567890")).toBe("UC1234567890");
        });
    });

    describe("mapSocialUsernamesFromProfile", () => {
        it("should map supported platforms from profile list", () => {
            const mapped = mapSocialUsernamesFromProfile([
                { title: "Instagram", href: "https://instagram.com/albert_devada" },
                { title: "TikTok", href: "https://tiktok.com/@albert_devada" },
                { title: "YouTube", href: "https://www.youtube.com/@albert_devada" },
                { title: "GitHub", href: "https://github.com/albert-devada" },
            ]);

            expect(mapped).toEqual({
                instagram: "albert_devada",
                tiktok: "albert_devada",
                youtube: "@albert_devada",
            });
        });
    });

    describe("formatCompactFollowers", () => {
        it("should format follower counts into compact notation", () => {
            expect(formatCompactFollowers(14457)).toBe("14.5K");
            expect(formatCompactFollowers(948)).toBe("948");
        });
    });

    describe("fetchTotalFollowers", () => {
        it("should aggregate counts and fallback to 0 if an API fails", async () => {
            const consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

            global.fetch = jest.fn(async (input: RequestInfo | URL) => {
                const url = String(input);

                if (url.includes("instagram-scraper21")) {
                    return {
                        ok: true,
                        json: async () => ({ data: { user: { follower_count: 13342 } } }),
                    } as Response;
                }

                if (url.includes("tiktok-api-fast-reliable-data-scraper")) {
                    return { ok: false, status: 500 } as Response;
                }

                if (url.includes("youtube138")) {
                    return {
                        ok: true,
                        json: async () => ({ stats: { subscribers: 167 } }),
                    } as Response;
                }

                return { ok: false, status: 404 } as Response;
            }) as jest.Mock;

            const result = await fetchTotalFollowers([
                { title: "Instagram", href: "https://instagram.com/albert_devada" },
                { title: "TikTok", href: "https://tiktok.com/@albert_devada" },
                { title: "YouTube", href: "https://www.youtube.com/@albert_devada" },
            ]);

            expect(result).toEqual({
                instagram: 13342,
                tiktok: 0,
                youtube: 167,
                total: 13509,
                formattedTotal: "13.5K",
            });
            expect(consoleErrorSpy).toHaveBeenCalledWith("[FOLLOWERS_SERVICE] TikTok API error: 500");
        });
    });
});