"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  CheckCheck,
  PackageCheck,
  PlayCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { usePlatformConfig } from "@/lib/platform-config";

interface WebsiteHeroProps {
  locale: Locale;
  dict: Dictionary;
}

export function WebsiteHero({ locale, dict }: WebsiteHeroProps) {
  const { hero } = dict.website;
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();
  const w = config.website;

  const [previewMode, setPreviewMode] = useState<"order" | "cart" | "otp">("order");
  const [clickedAction, setClickedAction] = useState<string | null>(null);

  const modes = {
    order: {
      pill: isAr ? "تتبع شحنة" : "Order Dispatch",
      incoming: hero.livePreview.incomingMsg,
      reply: hero.livePreview.botReply,
      cardTitle: hero.livePreview.orderCardTitle,
      cardMeta: hero.livePreview.orderCardMeta,
      btn1: hero.livePreview.actionBtn1,
      btn2: hero.livePreview.actionBtn2,
      res1: isAr
        ? "رابط التتبع المباشر: الشحنة الآن في مستودع الرياض الرئيسي — ستصلك رسالة قبل وصول المندوب بـ 30 دقيقة."
        : "Live courier link: Shipment is at Riyadh Central Hub — alert arrives 30 mins prior to drop-off.",
      res2: isAr
        ? "تم تحويل المحادثة إلى موظف خدمة العملاء وسيتم الرد خلال ثوانٍ."
        : "Chat assigned to a support specialist — reply incoming within seconds.",
      latency: "38ms • 200 OK",
    },
    cart: {
      pill: isAr ? "سلة متروكة" : "Cart Recovery",
      incoming: isAr
        ? "كنت أرغب بشراء عطر العود الملكي لكن توقفت عند الدفع"
        : "I was checking out Royal Oud Elixir earlier",
      reply: isAr
        ? "سلتكِ ما زالت محفوظة! استخدمي كود SM15 للحصول على خصم 15% وتوصيل مجاني اليوم."
        : "Your bag is still reserved! Apply code SM15 for 15% off plus free express shipping today.",
      cardTitle: isAr ? "سلة #CART-772 • خصم 15%" : "Bag #CART-772 • 15% OFF",
      cardMeta: isAr ? "متبقي ساعتان على صلاحية العرض" : "Offer expires in 2 hours",
      btn1: isAr ? "إتمام الشراء الآن" : "Complete Purchase",
      btn2: isAr ? "تعديل السلة" : "Edit Bag",
      res1: isAr
        ? "تم تطبيق الخصم وتجهيز رابط الدفع السريع عبر Apple Pay ومدى!"
        : "Discount applied! Your instant Apple Pay & card checkout link is ready.",
      res2: isAr
        ? "يمكنك تعديل المنتجات أو الكمية مباشرة من رابط السلة المرسل."
        : "You can update items or quantities directly from your cart link.",
      latency: "41ms • +38% ROI",
    },
    otp: {
      pill: isAr ? "تحقق فوري OTP" : "Instant OTP",
      incoming: isAr ? "طلب رمز تحقق للدخول إلى المتجر" : "Login verification requested",
      reply: isAr
        ? "رمز التحقق الخاص بك هو 849201. صالح لمدة 5 دقائق لتأمين حسابك."
        : "Your Store Message verification code is 849201. Valid for 5 minutes.",
      cardTitle: isAr ? "توثيق Meta Authentication" : "Meta Authentication API",
      cardMeta: isAr ? "رمز تحقق آمن للاستخدام مرة واحدة" : "Verified one-time passcode",
      btn1: isAr ? "نسخ الرمز 849201" : "Copy Code 849201",
      btn2: isAr ? "لم أطلب الرمز" : "Not Me",
      res1: isAr
        ? "تم نسخ رمز التحقق 849201 إلى الحافظة."
        : "Verification code 849201 copied to clipboard.",
      res2: isAr
        ? "تم تأمين الحساب وإيقاف طلب تسجيل الدخول غير المصرح به."
        : "Account secured and unauthorized sign-in request blocked.",
      latency: "19ms • 99.8% SLA",
    },
  };

  const active = modes[previewMode];

  const handleBtn1 = async () => {
    if (previewMode === "otp") {
      try {
        await navigator.clipboard.writeText("849201");
      } catch {
        // clipboard unavailable in restricted context
      }
    }
    setClickedAction(active.res1);
  };

  return (
    <section className="relative overflow-hidden bg-grid-emerald pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      {/* Subtle top ambient radial glow */}
      <div className="pointer-events-none absolute -top-28 start-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-400/14 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Column */}
          <div className="min-w-0 text-center lg:col-span-6 lg:text-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-bold text-emerald-800 shadow-2xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <span>{isAr ? w.heroBadgeAr : w.heroBadgeEn}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.25] tracking-tight text-slate-950 sm:text-4xl lg:text-[46px] lg:leading-[1.2]">
              {isAr ? w.heroTitleAr : w.heroTitleEn}{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                {isAr ? w.heroHighlightAr : w.heroHighlightEn}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0 lg:text-[17px]">
              {isAr ? w.heroSubtitleAr : w.heroSubtitleEn}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#sandbox"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
              >
                <Sparkles className="h-4 w-4 text-amber-200" />
                <span>{isAr ? w.heroPrimaryCtaAr : w.heroPrimaryCtaEn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#examples"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/50 sm:w-auto"
              >
                <PlayCircle className="h-4 w-4 text-emerald-600" />
                <span>{isAr ? w.heroSecondaryCtaAr : w.heroSecondaryCtaEn}</span>
              </a>
            </div>

            {/* Clean KPI Metrics Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {hero.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-slate-200/85 bg-white/95 p-3.5 text-start shadow-2xs transition hover:border-emerald-300"
                >
                  <div className="font-mono text-lg font-extrabold text-slate-950 sm:text-xl">
                    {m.value}
                  </div>
                  <div className="mt-1 text-[11px] font-medium leading-snug text-slate-500">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Stage Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-[28px] border border-emerald-950/15 bg-[#071713] p-4 shadow-2xl shadow-emerald-950/20 sm:p-5">
              {/* Top Interactive Scenario Pills + Status */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {(["order", "cart", "otp"] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setPreviewMode(key);
                        setClickedAction(null);
                      }}
                      className={`rounded-xl px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                        previewMode === key
                          ? "bg-emerald-500 text-slate-950 shadow-sm"
                          : "bg-white/8 text-slate-300 hover:bg-white/14"
                      }`}
                    >
                      {modes[key].pill}
                    </button>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-300">
                  <Zap className="h-3 w-3 text-amber-300" />
                  <span>{active.latency}</span>
                </span>
              </div>

              {/* Clean Studio Visual Banner */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={w.heroImage || "/images/hero-platform.jpg"}
                  alt="Store Message WhatsApp Business API Architecture"
                  width={1280}
                  height={720}
                  priority
                  className="h-36 w-full object-cover sm:h-44"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071713]/70 via-transparent to-transparent" />
              </div>

              {/* Interactive WhatsApp Simulation Card */}
              <div className="mt-3.5 rounded-2xl border border-white/12 bg-slate-900/95 p-4 text-white">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-xs font-extrabold text-white">
                      SM
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 truncate text-xs font-bold text-white">
                        <span className="truncate">{hero.livePreview.headerTitle}</span>
                        <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span>{hero.livePreview.headerStatus}</span>
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-white/8 px-2 py-1 font-mono text-[10px] text-slate-300">
                    Cloud API
                  </span>
                </div>

                <div className="mt-3.5 space-y-3">
                  <div className="max-w-[86%] rounded-2xl rounded-ts-sm bg-white/10 px-3.5 py-2.5 text-xs leading-relaxed text-slate-100">
                    {active.incoming}
                  </div>

                  <div className="ms-auto max-w-[92%] rounded-2xl rounded-te-sm border border-emerald-500/35 bg-gradient-to-br from-emerald-600/30 to-teal-950/80 p-3.5">
                    <p className="text-xs leading-relaxed text-emerald-50">
                      {active.reply}
                    </p>

                    <div className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-slate-950/65 p-2.5 ring-1 ring-white/10">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                        {previewMode === "cart" ? (
                          <ShoppingBag className="h-4 w-4" />
                        ) : previewMode === "otp" ? (
                          <ShieldCheck className="h-4 w-4" />
                        ) : (
                          <PackageCheck className="h-4 w-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-white">
                          {active.cardTitle}
                        </div>
                        <div className="truncate text-[10px] text-slate-300">
                          {active.cardMeta}
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleBtn1}
                        className="rounded-lg bg-emerald-500/25 px-2.5 py-1.5 text-center text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500/40 cursor-pointer"
                      >
                        {active.btn1}
                      </button>
                      <button
                        type="button"
                        onClick={() => setClickedAction(active.res2)}
                        className="rounded-lg bg-white/10 px-2.5 py-1.5 text-center text-[11px] font-semibold text-slate-200 transition hover:bg-white/20 cursor-pointer"
                      >
                        {active.btn2}
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-emerald-300">
                      <span className="font-mono">14:22</span>
                      <CheckCheck className="h-3.5 w-3.5 text-sky-400" />
                    </div>
                  </div>

                  {clickedAction && (
                    <div className="rounded-xl border border-amber-400/30 bg-amber-500/15 px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-100">
                      {clickedAction}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Trust Partner Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/80 px-5 py-3.5 backdrop-blur-sm">
          <span className="text-xs font-semibold text-slate-500">
            {isAr ? w.trustLabelAr : w.trustLabelEn}
          </span>
          <div dir="ltr" className="flex flex-wrap items-center gap-2">
            {["Meta Cloud API", "Salla", "Zid", "Shopify", "Aramex"].map((brand) => (
              <span
                key={brand}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
