import Link from "next/link";
import type { Metadata } from "next";
import { getPersonalProfile } from "@/supabase";
import { Terminal, Heart, Coffee, ArrowUpRight } from "lucide-react";
import { DisplayBio } from "@/components/ui";
import { LanguageToggleSwitch } from "@/language";
import { ThemeToggleSwitch, Typography } from "@/theme";
import { AUTHOR_PROFILE_DATA } from "@/common/constants";

export const metadata: Metadata = {
    title: {
        absolute: "Albert Devada Official Profile | Instagram, TikTok & Other Links",
    },
    description: "Application Software Engineer, experimenting with AI and diving into the latest in technology.",
};

export default async function BioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const profile = await getPersonalProfile();
    const currentYear = new Date().getFullYear();
    const photoUrl = profile?.photo_url || AUTHOR_PROFILE_DATA.photo_url;

    return (
        <div className="relative z-10 min-h-dvh w-full flex flex-col items-center sm:pt-10 font-sans antialiased selection:bg-primary/20 selection:text-foreground">
            <div className="relative w-full max-w-145 mx-auto flex-1 grid grid-rows-[1fr_auto] min-h-dvh sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-t-3xl backdrop-blur-xl sm:border-x sm:border-t border-black/5 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)] bg-black/4 dark:bg-white/4 overflow-hidden">
                <div className="absolute -bottom-20 -right-20 size-56 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                <header className="fixed sm:absolute top-4 sm:top-5 left-0 right-0 z-50 pointer-events-none px-4 sm:px-6 flex items-center justify-between w-full">
                    <div className="pointer-events-auto">
                        <LanguageToggleSwitch className="relative" trigger={true} direction="down" />
                    </div>
                    <div className="pointer-events-auto">
                        <ThemeToggleSwitch className="relative" trigger={true} direction="down" />
                    </div>
                </header>
                <main className="relative z-10 w-full px-4 sm:px-8 pt-[calc(env(safe-area-inset-top)+4.75rem)] sm:pt-18 pb-6 flex flex-col items-center">
                    <DisplayBio avatars={photoUrl} name={AUTHOR_PROFILE_DATA.nickname} />
                    <div className="w-full mt-2 flex flex-col">
                        {children}
                    </div>
                </main>
                <footer className="relative z-10 w-full px-4 sm:px-8 pt-6 pb-[calc(env(safe-area-inset-bottom)+2rem)] sm:pb-10 flex flex-col items-center gap-4 text-center">
                    <Link
                        href={AUTHOR_PROFILE_DATA.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-black/8 dark:border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.35)] transition-all active:scale-95 group">
                        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <Typography.MonoText className="normal-case tracking-tight font-semibold text-foreground">
                            albertdevada<span className="font-normal text-muted-foreground">.me</span>
                        </Typography.MonoText>
                        <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                    <div className="w-full pt-3 flex flex-col items-center gap-1">
                        <Typography.Text className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] sm:text-[11px] font-medium text-muted-foreground">
                            <Terminal className="size-3 text-primary shrink-0" />
                            <span>Crafted with</span>
                            <Heart className="size-3 text-red-500 fill-red-500 shrink-0" />
                            <span>&amp;</span>
                            <Coffee className="size-3.5 text-amber-700 dark:text-amber-500 shrink-0" />
                            <span>by</span>
                            <Link
                                href={AUTHOR_PROFILE_DATA.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold tracking-tight text-foreground underline decoration-black/20 dark:decoration-white/25 underline-offset-4 hover:decoration-primary hover:text-primary transition-colors">
                                {AUTHOR_PROFILE_DATA.nickname}
                            </Link>
                        </Typography.Text>
                        <Typography.MonoText as="p" className="text-[10px] tabular-nums text-muted-foreground/60">
                            &copy; {currentYear} &bull; ALL RIGHTS RESERVED
                        </Typography.MonoText>
                    </div>
                </footer>
            </div>
        </div>
    );
}