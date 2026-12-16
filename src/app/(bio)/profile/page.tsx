"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Bot, Compass } from "lucide-react";
import { Typography } from "@/theme";
import { getApiUrl } from "@/function";
import { LanguageBlurFadeText } from "@/language";
import { BlurFade } from "@/components/transition";
import { AUTHOR_PROFILE_DATA, MEDIA_SOCIALS_PROFILE } from "@/common/constants";
import type { BioLinkItem, SocialFollowersSummary } from "@/common/types";

const BIO_LINKS: BioLinkItem[] = [
    {
        id: "ai-assistant",
        title: {
            en: "Chat with My Assistant",
            id: "Ngobrol dengan Asisten",
        },
        href: `${AUTHOR_PROFILE_DATA.website}/chat`,
        icon: Bot,
        badge: "AI",
        featured: true,
    },
    {
        id: "tech-insights",
        title: {
            en: "Tech Insights & Articles",
            id: "Wawasan Teknologi & Artikel",
        },
        href: `${AUTHOR_PROFILE_DATA.website}/blog`,
        icon: Compass,
        badge: null,
        featured: false,
    },
];

const EXCLUDED_SOCIALS = new Set(["LinkedIn", "GitHub", "HackerOne"]);
const BIO_SOCIALS = MEDIA_SOCIALS_PROFILE.filter((social) => !EXCLUDED_SOCIALS.has(social.title));

export default function BioPage({ initialFollowers }: { initialFollowers?: string }) {
    const [followersCount, setFollowersCount] = useState<string | null>(initialFollowers ?? null);

    useEffect(() => {
        if (initialFollowers) return;

        let isMounted = true;

        async function loadFollowers() {
            try {
                const response = await fetch(getApiUrl("/api/followers"), {
                    method: "GET",
                    credentials: "include",
                    headers: { Accept: "application/json" },
                });

                if (!response.ok) return;

                const result: { success?: boolean; data?: SocialFollowersSummary } = await response.json();
                if (isMounted && result.success && result.data?.formattedTotal) {
                    setFollowersCount(result.data.formattedTotal);
                }
            } catch {
                //
            }
        }

        loadFollowers();

        return () => {
            isMounted = false;
        };
    }, [initialFollowers]);

    return (
        <div className="w-full flex flex-col items-center">
            <div className="w-full flex flex-col items-center text-center px-0 sm:px-2 space-y-2.5">
                <Typography.Text className="w-full max-w-full sm:max-w-125 mx-auto text-[13px] min-[400px]:text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-300 leading-relaxed text-balance">
                    <LanguageBlurFadeText
                        delay={0.45}
                        enText="Application Software Engineer, experimenting with AI and diving into the latest in technology."
                        idText="Application Software Engineer, bereksperimen dengan AI dan mendalami perkembangan teknologi terkini."
                    />
                </Typography.Text>
                {followersCount && (
                    <BlurFade delay={0.55} offset={10} duration={0.85} direction="down">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/5 dark:bg-white/6 border border-black/5 dark:border-white/10">
                            <Typography.MonoText className="normal-case text-xs font-semibold tabular-nums tracking-tight text-foreground">
                                {followersCount} <span className="font-normal text-muted-foreground">Followers</span>
                            </Typography.MonoText>
                        </div>
                    </BlurFade>
                )}
            </div>
            <div className="w-full mt-5 flex flex-col gap-3">
                {BIO_LINKS.map((item, idx) => {
                    const Icon = item.icon;
                    const isMailto = item.href.startsWith("mailto:");

                    return (
                        <BlurFade
                            key={item.id}
                            delay={0.6 + idx * 0.07}
                            offset={12}
                            duration={0.85}
                            direction="up"
                            className="w-full min-w-0">
                            <Link
                                href={item.href}
                                target={isMailto ? undefined : "_blank"}
                                rel={isMailto ? undefined : "noopener noreferrer"}
                                className={
                                    item.featured
                                        ? "relative w-full min-w-0 flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl border border-violet-500/25 dark:border-violet-400/35 shadow-[0_6px_22px_rgba(76,29,149,0.16)] dark:shadow-[0_6px_24px_rgba(124,58,237,0.16)] hover:-translate-y-0.5 active:scale-[0.99] transition-transform duration-300 group overflow-hidden"
                                        : "relative w-full min-w-0 flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl backdrop-blur-md bg-white/60 dark:bg-white/5 hover:bg-white/90 dark:hover:bg-white/10 border border-black/6 dark:border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300 group overflow-hidden"
                                }>
                                {item.featured && (
                                    <motion.div
                                        aria-hidden="true"
                                        animate={{
                                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                                        }}
                                        transition={{
                                            duration: 5.5,
                                            ease: "easeInOut",
                                            repeat: Infinity,
                                        }}
                                        className="absolute inset-0 bg-linear-to-r from-zinc-950 via-violet-950 to-slate-950 dark:from-zinc-100 dark:via-violet-200/80 dark:to-indigo-200/80 bg-size-[220%_220%] pointer-events-none"
                                    />
                                )}
                                <div
                                    className={
                                        item.featured
                                            ? "relative z-10 size-11 sm:size-12 rounded-xl flex items-center justify-center shrink-0 bg-violet-400/15 text-violet-200 border border-violet-400/20 dark:bg-violet-950/8 dark:text-violet-900 dark:border-violet-950/15 group-hover:scale-105 transition-transform duration-300"
                                            : "size-11 sm:size-12 rounded-xl flex items-center justify-center shrink-0 bg-black/5 dark:bg-white/8 text-zinc-700 dark:text-zinc-300 border border-black/5 dark:border-white/10 group-hover:text-foreground group-hover:scale-105 transition-all duration-300"
                                    }>
                                    <Icon className="size-5" />
                                </div>
                                <div className="relative z-10 flex-1 min-w-0 overflow-hidden text-left">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                        <Typography.CardTitle
                                            as="span"
                                            className={
                                                item.featured
                                                    ? "text-sm sm:text-[15px] leading-snug text-zinc-100 dark:text-zinc-900 wrap-break-word"
                                                    : "text-sm sm:text-[15px] leading-snug text-foreground wrap-break-word"
                                            }>
                                            <LanguageBlurFadeText
                                                delay={0}
                                                enText={item.title.en}
                                                idText={item.title.id}
                                            />
                                        </Typography.CardTitle>
                                        {item.badge && (
                                            <Typography.MonoText
                                                className={
                                                    item.featured
                                                        ? "shrink-0 px-1.5 py-0.5 rounded-md text-[9px] font-semibold bg-violet-400/18 text-violet-200 border border-violet-400/25 dark:bg-violet-950/10 dark:text-violet-900 dark:border-violet-950/20"
                                                        : "shrink-0 px-1.5 py-0.5 rounded-md text-[9px] font-semibold bg-primary/15 text-primary border border-primary/20"
                                                }>
                                                {item.badge}
                                            </Typography.MonoText>
                                        )}
                                    </div>
                                </div>
                                <div
                                    className={
                                        item.featured
                                            ? "relative z-10 size-8 rounded-xl flex items-center justify-center shrink-0 text-violet-300/75 group-hover:text-white group-hover:bg-violet-400/15 dark:text-zinc-700 dark:group-hover:text-zinc-950 dark:group-hover:bg-violet-950/8 transition-colors"
                                            : "size-8 rounded-xl flex items-center justify-center shrink-0 text-muted-foreground group-hover:text-foreground group-hover:bg-black/5 dark:group-hover:bg-white/10 transition-colors"
                                    }>
                                    <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                                </div>
                            </Link>
                        </BlurFade>
                    );
                })}
            </div>
            <BlurFade delay={0.95} offset={10} duration={0.85} direction="up" className="w-full mt-6">
                <div className="flex flex-wrap items-center justify-center gap-3.5">
                    {BIO_SOCIALS.map((social) => (
                        <Link
                            key={social.title}
                            href={social.href || "#"}
                            target="_blank"
                            rel="me noopener noreferrer"
                            aria-label={social.title}
                            title={social.title}
                            className="flex items-center justify-center p-3.5 rounded-2xl backdrop-blur-md bg-white/60 dark:bg-white/5 hover:bg-white dark:hover:bg-white/12 border border-black/6 dark:border-white/10 shadow-[0_4px_14px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:-translate-y-1 active:scale-95 transition-all duration-300 group">
                            <social.icon className="size-5.5 sm:size-6 text-zinc-600 dark:text-zinc-400 group-hover:text-foreground group-hover:scale-110 transition-all duration-300" />
                        </Link>
                    ))}
                </div>
            </BlurFade>
        </div>
    );
}