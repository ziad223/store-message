"use client";

import Link from "next/link";
import { CheckCircle2, Mail, MapPin, ShieldCheck, Smartphone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { BrandLogo } from "@/components/ui/brand-logo";
import { usePlatformConfig } from "@/lib/platform-config";

export function WebsiteFooter({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();
  const { footer } = dict.website;

  const productLinks = [
    { label: isAr ? "صندوق الفريق الموحد" : "Shared Team Inbox", href: `/${locale}#features` },
    { label: isAr ? "معاينة مساحة العمل" : "Workspace Preview", href: `/${locale}#examples` },
    { label: isAr ? "خطوات التفعيل" : "How It Works", href: `/${locale}#how-it-works` },
    { label: isAr ? "الباقات والأسعار" : "Pricing Plans", href: `/${locale}#pricing` },
  ];

  const integrationLinks = [
    { label: isAr ? "ربط سلة وزد وشوبيفاي" : "Salla, Zid & Shopify", href: `/${locale}#integrations` },
    { label: isAr ? "حاسبة الباقات والتجربة" : "Interactive Configurator", href: `/${locale}#sandbox` },
    { label: isAr ? "تسجيل دخول العملاء" : "Customer Sign In", href: `/${locale}/login` },
    { label: isAr ? "الأسئلة الشائعة" : "FAQ", href: `/${locale}#faq` },
  ];

  const legalLinks = [
    { label: isAr ? "سياسة الخصوصية" : "Privacy Policy", href: `/${locale}/privacy` },
    { label: isAr ? "الشروط والأحكام" : "Terms & Conditions", href: `/${locale}/terms` },
  ];

  return (
    <footer className="overflow-hidden border-t border-emerald-950/20 bg-[#05120e] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        {/* Top App Launch & Trust Strip */}
        {config.website.showMobileAppsSection && (
        <div className="mb-12 grid grid-cols-1 items-center gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-950/80 via-slate-900/80 to-teal-950/70 p-4 sm:p-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/12 px-3 py-1 text-[11px] font-bold text-amber-300">
              <Smartphone className="h-3.5 w-3.5" />
              <span>
                {isAr ? "تطبيق الجوال قادم قريباً" : "Mobile Apps Launching Soon"}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">
              {isAr
                ? "أدر محادثات عملائك من جوالك أينما كنت"
                : "Manage Customer Chats Anywhere on iOS & Android"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {isAr
                ? "تطبيق Store Message الرسمي لنظامي iOS و Android قيد المراجعة النهائية للنشر على App Store و Google Play."
                : "The official Store Message companion app for iOS and Android is arriving soon on App Store and Google Play."}
            </p>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end">
            {/* App Store Coming Soon Badge */}
            <div className="group relative flex items-center gap-3 rounded-2xl border border-white/15 bg-white/6 px-4 py-3 backdrop-blur-md transition hover:border-emerald-400/40 hover:bg-white/10">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-white" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94.99-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1 2.96 1.07.08 2.16-.52 2.83-1.33" />
              </svg>
              <div className="text-start">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-slate-300">
                    {isAr ? "سينشر قريباً على" : "Coming soon on"}
                  </span>
                  <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[9px] font-extrabold text-amber-300 ring-1 ring-amber-400/30">
                    {isAr ? "قريباً" : "SOON"}
                  </span>
                </div>
                <div className="text-sm font-extrabold text-white">App Store</div>
              </div>
            </div>

            {/* Google Play Coming Soon Badge */}
            <div className="group relative flex items-center gap-3 rounded-2xl border border-white/15 bg-white/6 px-4 py-3 backdrop-blur-md transition hover:border-emerald-400/40 hover:bg-white/10">
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
                <path d="M3.6 2.3C3.2 2.7 3 3.3 3 4.1V19.9C3 20.7 3.2 21.3 3.6 21.7L3.8 21.8L12.7 12.9V12.7V12.5L3.8 3.6L3.6 2.3Z" fill="#34D399" />
                <path d="M15.7 15.9L12.7 12.9V12.7V12.5L15.7 9.5L15.9 9.6L19.4 11.6C20.4 12.2 20.4 13.1 19.4 13.7L15.9 15.7L15.7 15.9Z" fill="#FBBF24" />
                <path d="M15.9 15.7L12.7 12.5L3.6 21.6C4 22 4.6 22 5.3 21.6L15.9 15.7Z" fill="#FB7185" />
                <path d="M15.9 9.6L5.3 3.7C4.6 3.3 4 3.3 3.6 3.7L12.7 12.8L15.9 9.6Z" fill="#38BDF8" />
              </svg>
              <div className="text-start">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-slate-300">
                    {isAr ? "سينشر قريباً على" : "Coming soon on"}
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[9px] font-extrabold text-emerald-300 ring-1 ring-emerald-400/30">
                    {isAr ? "قريباً" : "SOON"}
                  </span>
                </div>
                <div className="text-sm font-extrabold text-white">Google Play</div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* Main 12-Col Links Grid */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-12">
          <div className="min-w-0 space-y-4 md:col-span-4">
            <BrandLogo locale={locale} subtitle={dict.meta.brandTagline} dark />
            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              {isAr ? config.website.footerDescriptionAr : config.website.footerDescriptionEn}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {footer.metaPartnerBadge}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {isAr ? "المنتج" : "Product"}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {isAr ? "الحلول والتكامل" : "Solutions & Access"}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {integrationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {isAr ? "القانونية والتواصل" : "Legal & Contact"}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="flex items-center gap-2 pt-1 text-xs text-slate-400">
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                <a
                  href={`mailto:${config.website.supportEmail || "support@storemessage.net"}`}
                  dir="ltr"
                  className="break-all font-mono transition-colors hover:text-emerald-400"
                >
                  {config.website.supportEmail || "support@storemessage.net"}
                </a>
              </li>
              <li className="flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                <span>
                  {isAr ? config.website.footerLocationAr : config.website.footerLocationEn}
                </span>
              </li>
              <li className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{isAr ? "حالة النظام: مستقر 99.98%" : "System Status: 99.98% Online"}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Locale Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <span>
            {isAr ? config.website.footerCopyrightAr : config.website.footerCopyrightEn}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={`/${locale}/privacy`} className="hover:text-emerald-400">
              {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
            </Link>
            <Link href={`/${locale}/terms`} className="hover:text-emerald-400">
              {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
            </Link>
            <span className="text-white/15">|</span>
            <Link href="/ar" className="hover:text-emerald-400">
              العربية
            </Link>
            <Link href="/en" className="hover:text-emerald-400">
              English
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
