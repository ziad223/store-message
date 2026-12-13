"use client";

import { useState } from "react";
import Link from "next/link";
import { LogIn, Menu, Sparkles, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { usePlatformConfig } from "@/lib/platform-config";

interface WebsiteNavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function WebsiteNavbar({ locale, dict }: WebsiteNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [config] = usePlatformConfig();
  const isAr = locale === "ar";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      {config.website.announcementEnabled && (
        <div className="bg-gradient-to-r from-[#071713] via-emerald-950 to-[#071713] px-4 py-2 text-center text-[11px] font-semibold text-emerald-200">
          {isAr ? config.website.announcementAr : config.website.announcementEn}
        </div>
      )}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
        <BrandLogo locale={locale} subtitle={dict.meta.brandTagline} />

        <nav className="hidden items-center gap-6 xl:gap-7 lg:flex">
          <a
            href="#features"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-700"
          >
            {dict.website.nav.features}
          </a>
          <a
            href="#examples"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-700"
          >
            {dict.website.nav.examples}
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-700"
          >
            {dict.website.nav.howItWorks}
          </a>
          <a
            href="#integrations"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-700"
          >
            {dict.website.nav.integrations}
          </a>
          <a
            href="#pricing"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-700"
          >
            {dict.website.nav.pricing}
          </a>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <LanguageSwitcher locale={locale} label={dict.common.langSwitchLabel} />

          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-2xs transition-all hover:border-emerald-300 hover:text-emerald-700"
          >
            <LogIn className="h-3.5 w-3.5 text-emerald-600" />
            <span>{dict.website.nav.signIn}</span>
          </Link>

          <a
            href="#sandbox"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition-all hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{dict.website.nav.startFree}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher locale={locale} label={dict.common.targetLocaleName} />
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            <a
              href="#features"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50"
            >
              {dict.website.nav.features}
            </a>
            <a
              href="#examples"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50"
            >
              {dict.website.nav.examples}
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50"
            >
              {dict.website.nav.howItWorks}
            </a>
            <a
              href="#integrations"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50"
            >
              {dict.website.nav.integrations}
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50"
            >
              {dict.website.nav.pricing}
            </a>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                href={`/${locale}/login`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800"
              >
                <LogIn className="h-3.5 w-3.5 text-emerald-600" />
                {dict.website.nav.signIn}
              </Link>
              <a
                href="#sandbox"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {dict.website.nav.startFree}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
