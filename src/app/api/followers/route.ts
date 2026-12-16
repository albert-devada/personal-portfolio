import { NextResponse } from "next/server";
import { API_CONFIG } from "@/common/config";
import { ValidateSession, fetchTotalFollowers } from "@/common/service";

export const dynamic = "force-dynamic";
const getMeta = () => ({ ...API_CONFIG });

export async function GET() {
    try {
        const clientSession = await ValidateSession();

        if (!clientSession) {
            return NextResponse.json(
                { success: false, meta: getMeta(), error: "Your request is invalid, Please try again.", timestamp: new Date().toISOString() },
                { status: 401 }
            );
        }

        const followersData = await fetchTotalFollowers();

        if (!followersData || (followersData.total ?? 0) <= 0) {
            return NextResponse.json(
                { success: false, meta: getMeta(), error: "Request is temporarily unavailable. Try again later.", timestamp: new Date().toISOString() },
                { status: 503 }
            );
        }
        return NextResponse.json(
            { success: true, meta: getMeta(), data: followersData, timestamp: new Date().toISOString() },
            { status: 200 }
        );
    } catch (error) {
        console.error("[FOLLOWERS_API_ERROR]:", error);
        return NextResponse.json(
            { success: false, meta: getMeta(), error: "An internal system error occurred. Try again later.", timestamp: new Date().toISOString() },
            { status: 500 }
        );
    }
}