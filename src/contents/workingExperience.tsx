"use client";

import Image from "next/image";
import { useMemo } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/utils";
import { getLogoSrc } from "@/function";
import { LanguageText, LanguageBlurFadeText } from "@/language";
import { BlurFade } from "@/components/transition";
import { Typography } from "@/theme";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/base";
import type { ViewPagesProps } from "@/common/types";

export function WorkingExperience({ workings: propWorkings }: ViewPagesProps) {
    const isLoading = propWorkings === undefined;

    const workings = useMemo(() => {
        const rawWorkings = propWorkings ?? [];
        return [...rawWorkings].sort((a, b) => {
            const isAPresent = a.end_date?.toString().toLowerCase() === "present" || a.end_date?.toString().toLowerCase() === "sekarang";
            const isBPresent = b.end_date?.toString().toLowerCase() === "present" || b.end_date?.toString().toLowerCase() === "sekarang";
            if (isAPresent && !isBPresent) return -1;
            if (!isAPresent && isBPresent) return 1;
            return new Date(String(b.created_at || "")).getTime() - new Date(String(a.created_at || "")).getTime();
        });
    }, [propWorkings]);

    return (
        <BlurFade delay={0.1} inView inViewOnce>
            <div className="flex min-h-0 flex-col gap-y-8 mt-10 p-5 sm:p-6 rounded-2xl backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-all duration-300 overflow-hidden">
                <div className="flex flex-col gap-y-1">
                    <Typography.MonoText className="flex items-center gap-3 w-fit font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
                        <LanguageBlurFadeText enText="Career" idText="Karir" delay={0.2} className="w-auto" />
                        <BlurFade delay={0.3} inView inViewOnce className="shrink-0">
                            <span className="w-12 h-0.5 rounded-full bg-linear-to-r from-zinc-300 to-transparent dark:from-zinc-700 dark:to-transparent block" />
                        </BlurFade>
                    </Typography.MonoText>
                    <Typography.CardTitle className="text-xl font-bold">
                        <LanguageBlurFadeText enText="Work Experience" idText="Pengalaman Kerja" delay={0.3} />
                    </Typography.CardTitle>
                </div>
                {isLoading ? (
                    <div className="w-full grid gap-4">
                        {Array.from({ length: 3 }).map((_, idx) => (
                            <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl bg-black/5 dark:bg-white/5 animate-pulse">
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                    <div className="size-10 sm:size-11 rounded-full bg-zinc-300 dark:bg-zinc-800 shrink-0" />
                                    <div className="flex flex-col gap-2 flex-1 min-w-0">
                                        <div className="h-4 w-2/3 sm:w-1/3 bg-zinc-300 dark:bg-zinc-800 rounded-md" />
                                        <div className="h-3 w-1/2 sm:w-1/4 bg-zinc-300/60 dark:bg-zinc-800/60 rounded-md" />
                                    </div>
                                </div>
                                <div className="h-6 w-28 sm:w-20 ml-13 sm:ml-0 bg-zinc-300/60 dark:bg-zinc-800/60 rounded-lg" />
                            </div>
                        ))}
                    </div>
                ) : workings.length === 0 ? (
                    <Typography.MonoText className="p-8 text-center rounded-xl border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 text-muted-foreground text-sm">
                        <LanguageText 
                            enText="Work experience is currently unavailable." 
                            idText="Pengalaman kerja belum tersedia saat ini." 
                        />
                    </Typography.MonoText>
                ) : (
                    <Accordion type="single" collapsible className="w-full grid gap-6">
                        {workings.map((work, index) => {
                            const cardDelay = 0.15 + index * 0.12;
                            const endDateStr = String(work.end_date || "").toLowerCase();
                            const isPresent = endDateStr === "present" || endDateStr === "sekarang";
                            const hasHref = typeof work.href_url === "string" && work.href_url.trim() !== "";
                            const companyStr = String(work.company || "");

                            return (
                                <BlurFade key={String(work.id || `${companyStr}-${index}`)} delay={cardDelay} inView inViewOnce className="min-w-0">
                                    <AccordionItem
                                        value={companyStr}
                                        className="w-full border-b-0 grid gap-2 min-w-0">
                                        <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden w-full">
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-y-2 sm:gap-x-3 justify-between w-full text-left min-w-0">
                                                <div className="flex items-start sm:items-center gap-x-3 flex-1 min-w-0 w-full">
                                                    <a
                                                        href={hasHref && typeof work.href_url === "string" ? work.href_url : "#"}
                                                        target={hasHref ? "_blank" : "_self"}
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => {
                                                            if (hasHref) {
                                                                e.stopPropagation();
                                                            } else {
                                                                e.preventDefault();
                                                            }
                                                        }}
                                                        className={cn("inline-block shrink-0 rounded-full transition-opacity", hasHref && "hover:opacity-80")}>
                                                        <Image
                                                            src={getLogoSrc(typeof work.logo_url === "string" ? work.logo_url : null, "/company.png")}
                                                            alt={companyStr}
                                                            width={48}
                                                            height={48}
                                                            priority
                                                            className="size-10 sm:size-11 rounded-full overflow-hidden object-contain flex-none border border-black/5 dark:border-white/10"
                                                            onError={(e) => {
                                                                const target = e.currentTarget;
                                                                target.srcset = "/company.png";
                                                                target.src = "/company.png";
                                                            }}
                                                        />
                                                    </a>
                                                    <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                                                        <div className="font-semibold text-xs sm:text-base leading-snug flex items-start sm:items-center gap-1.5 min-w-0">
                                                            <Typography.Text className="text-xs sm:text-base leading-snug text-foreground wrap-break-word">
                                                                {companyStr}
                                                            </Typography.Text>
                                                            <span className="relative inline-flex items-center w-3.5 h-3.5 flex-none mt-0.5 sm:mt-0">
                                                                <ChevronRight
                                                                    className={cn(
                                                                        "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                                                                        "translate-x-0 opacity-0",
                                                                        "group-hover:translate-x-1 group-hover:opacity-100",
                                                                        "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                                                                    )}
                                                                />
                                                                <ChevronDown
                                                                    className={cn(
                                                                        "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                                                                        "opacity-0 rotate-0",
                                                                        "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                                                                    )}
                                                                />
                                                            </span>
                                                        </div>
                                                        <div className="font-sans text-xs sm:text-sm text-muted-foreground leading-snug">
                                                            <LanguageBlurFadeText 
                                                                enText={String(work.title_en || "")} 
                                                                idText={String(work.title_id || "")} 
                                                                delay={cardDelay + 0.15} 
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="w-fit max-w-full ml-13 sm:ml-0 flex items-center gap-1 text-[10px] sm:text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400 sm:text-right sm:flex-none px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 transition-colors">
                                                    <LanguageBlurFadeText 
                                                        enText={`${String(work.start_date || "")} - ${isPresent ? "Present" : String(work.end_date || "")}`}
                                                        idText={`${String(work.start_date || "")} - ${isPresent ? "Sekarang" : String(work.end_date || "")}`}
                                                        delay={cardDelay + 0.15} 
                                                    />
                                                </div>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="p-0 ml-13 sm:ml-14 text-xs sm:text-sm text-muted-foreground">
                                            <Typography.quote className="mt-2 text-xs sm:text-sm">
                                                <LanguageBlurFadeText 
                                                    enText={String(work.description_en || "")} 
                                                    idText={String(work.description_id || "")} 
                                                    delay={0.05} 
                                                />
                                            </Typography.quote>
                                        </AccordionContent>
                                    </AccordionItem>
                                </BlurFade>
                            );
                        })}
                    </Accordion>
                )}
            </div>
        </BlurFade>
    );
}