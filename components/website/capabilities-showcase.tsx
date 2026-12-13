"use client";

import { useState } from "react";
import Image from "next/image";
import { Bot, CheckCircle2, Inbox, Megaphone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { usePlatformConfig } from "@/lib/platform-config";

interface CapabilitiesShowcaseProps {
  locale: Locale;
  dict: Dictionary;
}

export function CapabilitiesShowcase({ locale, dict }: CapabilitiesShowcaseProps) {
  const { bento } = dict.website;
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();
  const [activeId, setActiveId] = useState(bento.tabs[0].id);

  if (!config.website.showCapabilitiesSection) {
    return null;
  }

  const current = bento.tabs.find((t) => t.id === activeId) ?? bento.tabs[0];
  const imageMap: Record<string, string> = {
    inbox: config.website.inboxImage || current.image,
    campaigns: config.website.campaignsImage || current.image,
    automation: config.website.automationImage || current.image,
  };
  const resolvedImage = imageMap[current.id] ?? current.image;

  const tabIcons: Record<string, React.ReactNode> = {
    inbox: <Inbox className="h-4 w-4" />,
    campaigns: <Megaphone className="h-4 w-4" />,
    automation: <Bot className="h-4 w-4" />,
  };

  return (
    <section id="features" className="overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
            {bento.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {isAr ? config.website.capabilitiesTitleAr : config.website.capabilitiesTitleEn}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isAr
              ? config.website.capabilitiesSubtitleAr
              : config.website.capabilitiesSubtitleEn}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {bento.tabs.map((tab) => {
            const active = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-slate-950 text-white shadow-lg shadow-slate-950/15"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40"
                }`}
              >
                <span className={active ? "text-emerald-400" : "text-emerald-600"}>
                  {tabIcons[tab.id]}
                </span>
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-center gap-8 rounded-[28px] border border-slate-200/80 bg-white p-4 shadow-xl shadow-slate-200/40 sm:rounded-[32px] sm:p-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700">
              {current.badge}
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {current.description}
            </p>

            <ul className="mt-6 space-y-3">
              {current.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span className="text-sm font-medium text-slate-700">{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50 to-teal-50/60 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
              <div className="font-mono text-2xl font-extrabold text-emerald-700 sm:text-3xl">
                {current.statValue}
              </div>
              <div className="text-xs font-semibold text-slate-600">
                {current.statLabel}
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50 p-3 shadow-inner">
              <Image
                src={resolvedImage}
                alt={current.title}
                width={960}
                height={720}
                className="h-72 w-full rounded-2xl object-cover transition-all duration-300 sm:h-96"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
