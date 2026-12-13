"use client";

import { useState } from "react";
import { ArrowUpRight, Megaphone, Sparkles, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { usePlatformConfig } from "@/lib/platform-config";

export function PromoBanner({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();
  const w = config.website;

  // Key dismissal by title+tag so if Super Admin updates the occasion/offer, it shows again
  const bannerKey = `${w.promoBannerMode}:${w.promoBannerTagAr}:${w.promoBannerTitleAr}`;
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);

  if (!w.promoBannerEnabled || dismissedKey === bannerKey) {
    return null;
  }

  const tag = isAr ? w.promoBannerTagAr : w.promoBannerTagEn;
  const title = isAr ? w.promoBannerTitleAr : w.promoBannerTitleEn;
  const body = isAr ? w.promoBannerBodyAr : w.promoBannerBodyEn;
  const cta = isAr ? w.promoBannerCtaAr : w.promoBannerCtaEn;
  const href = w.promoBannerCtaHref || "#sandbox";

  if (w.promoBannerMode === "modal") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
        <div className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-emerald-400/30 bg-[#071713] text-white shadow-2xl">
          <button
            type="button"
            onClick={() => setDismissedKey(bannerKey)}
            aria-label={isAr ? "إغلاق الإعلان" : "Close promotional banner"}
            className="absolute top-3.5 end-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white ring-1 ring-white/20 transition hover:bg-white hover:text-slate-950 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {w.promoBannerImage && (
            <div className="relative h-44 w-full overflow-hidden border-b border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={w.promoBannerImage}
                alt={title}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071713] via-transparent to-transparent" />
            </div>
          )}

          <div className="space-y-3 p-4 sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-bold text-amber-300 ring-1 ring-amber-400/30">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{tag}</span>
            </span>

            <h3 className="text-xl font-extrabold leading-snug text-white">
              {title}
            </h3>

            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {body}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={href}
                onClick={() => setDismissedKey(bannerKey)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400"
              >
                <span>{cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setDismissedKey(bannerKey)}
                className="rounded-xl border border-white/15 px-4 py-3 text-xs font-semibold text-slate-300 transition hover:bg-white/10 cursor-pointer"
              >
                {isAr ? "إغلاق" : "Dismiss"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border-b border-emerald-950/15 bg-gradient-to-r from-[#071713] via-[#0b271f] to-[#071713] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:flex-nowrap sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
          {w.promoBannerImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={w.promoBannerImage}
              alt={title}
              className="hidden h-11 w-16 shrink-0 rounded-xl border border-white/15 object-cover sm:block"
            />
          ) : (
            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 sm:flex">
              <Megaphone className="h-4 w-4" />
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-300 ring-1 ring-amber-400/30">
                {tag}
              </span>
              <span className="truncate text-xs font-extrabold text-white sm:text-sm">
                {title}
              </span>
            </div>
            <p className="mt-0.5 truncate text-[11px] text-slate-300">
              {body}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={href}
            className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-3 py-1.5 text-[11px] font-extrabold text-slate-950 transition hover:bg-emerald-400 sm:px-3.5 sm:py-2 whitespace-nowrap"
          >
            <span>{cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setDismissedKey(bannerKey)}
            aria-label={isAr ? "إغلاق الإعلان" : "Close banner"}
            title={isAr ? "إغلاق الإعلان" : "Close banner"}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-slate-300 transition hover:bg-white/20 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
