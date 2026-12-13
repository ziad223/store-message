"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCheck,
  Clock,
  Code2,
  Cpu,
  Layers,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  X,
  Zap,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { usePlatformConfig } from "@/lib/platform-config";

interface SimMessage {
  from: "customer" | "bot";
  text: string;
  time: string;
  cardTitle?: string;
  cardMeta?: string;
  buttons?: string[];
}

export function LiveExamplesSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const { examples } = dict.website;
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();
  const [activeId, setActiveId] = useState(examples.scenarios[0].id);
  const [extraByScenario, setExtraByScenario] = useState<Record<string, SimMessage[]>>({});
  const [draftMsg, setDraftMsg] = useState("");

  if (!config.website.showExamplesSection) {
    return null;
  }

  const current =
    examples.scenarios.find((s) => s.id === activeId) ?? examples.scenarios[0];

  const scenarioIcons: Record<string, React.ReactNode> = {
    ecommerce: <ShoppingBag className="h-4 w-4" />,
    healthcare: <Stethoscope className="h-4 w-4" />,
    realestate: <Building2 className="h-4 w-4" />,
    fintech: <ShieldCheck className="h-4 w-4" />,
  };

  const pipelineSteps: Record<string, [string, string, string]> = {
    ecommerce: isAr
      ? ["ترك سلة في المتجر", "إرسال قالب + كود خصم", "إتمام الطلب آلياً"]
      : ["Cart Abandoned Hook", "Template + Promo Sent", "Order Recovered"],
    healthcare: isAr
      ? ["موعد خلال 24 ساعة", "تذكير بأزرار تأكيد", "تثبيت الموعد تلقائياً"]
      : ["24h Before Visit", "Confirm / Reschedule Card", "Slot Locked In"],
    realestate: isAr
      ? ["استفسار إعلان جديد", "جمع الميزانية + PDF", "تحويل للمستشار المختص"]
      : ["Ad Lead Arrives", "Budget + PDF Brochure", "Assigned to Advisor"],
    fintech: isAr
      ? ["طلب تسجيل دخول", "قالب Authentication", "نسخ OTP خلال 0.4 ث"]
      : ["Login Triggered", "Meta Auth Template", "0.4s OTP Verified"],
  };

  const allMessages: SimMessage[] = [
    ...current.messages,
    ...(extraByScenario[current.id] ?? []),
  ];

  const triggerInteractiveReply = (userText: string) => {
    const botAutoReply = isAr
      ? `تم استلام اختيارك «${userText}» عبر Store Message Cloud API خلال 34ms وتحديث سجل العميل تلقائياً.`
      : `Received “${userText}” via Store Message Cloud API in 34ms — CRM & workflow updated automatically.`;

    setExtraByScenario((prev) => ({
      ...prev,
      [current.id]: [
        ...(prev[current.id] ?? []),
        { from: "customer", text: userText, time: "Now" },
        { from: "bot", text: botAutoReply, time: "Now" },
      ],
    }));
  };

  const handleSendDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftMsg.trim()) return;
    triggerInteractiveReply(draftMsg.trim());
    setDraftMsg("");
  };

  const resetChat = () => {
    setExtraByScenario((prev) => ({ ...prev, [current.id]: [] }));
  };

  const flow = pipelineSteps[current.id] ?? pipelineSteps.ecommerce;

  return (
    <section
      id="examples"
      className="relative overflow-hidden bg-[#061511] py-20 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-75" />
      <div className="pointer-events-none absolute -bottom-32 start-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/12 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            {examples.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {isAr ? config.website.examplesTitleAr : config.website.examplesTitleEn}
          </h2>
          <p className="mt-3 text-base text-slate-300">
            {isAr ? config.website.examplesSubtitleAr : config.website.examplesSubtitleEn}
          </p>
        </div>

        {/* Rich Industry Selector Cards */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {examples.scenarios.map((sc) => {
            const active = sc.id === current.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveId(sc.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-4 text-start transition-all duration-200 cursor-pointer ${
                  active
                    ? "border-emerald-400/70 bg-gradient-to-br from-emerald-500/20 to-teal-950/60 shadow-xl shadow-emerald-950/50"
                    : "border-white/10 bg-white/4 hover:border-white/25 hover:bg-white/8"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      active
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-white/10 text-emerald-400"
                    }`}
                  >
                    {scenarioIcons[sc.id]}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                      active
                        ? "bg-emerald-400/20 text-emerald-300"
                        : "bg-white/8 text-slate-300"
                    }`}
                  >
                    {sc.impactStat}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="text-sm font-extrabold text-white">{sc.tabLabel}</div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    {sc.industryTag}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Showcase */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-[28px] border border-white/12 bg-slate-900/75 p-4 backdrop-blur-xl sm:rounded-[32px] sm:p-10 lg:grid-cols-12">
          {/* Left Narrative, Automation Pipeline & Studio Visual */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-300 ring-1 ring-amber-400/30">
                  {current.industryTag}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-bold text-emerald-300">
                  <Zap className="h-3 w-3" />
                  {current.impactStat} {current.impactLabel}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                {current.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {current.summary}
              </p>
            </div>

            {/* 3-Step Micro-Pipeline Breakdown */}
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <div className="mb-3 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                {isAr ? "كيف يعمل المسار آلياً:" : "Automated Journey Pipeline:"}
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {flow.map((stepText, idx) => (
                  <div
                    key={stepText}
                    className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/4 px-3 py-2.5"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 font-mono text-[10px] font-bold text-emerald-300">
                      {idx + 1}
                    </span>
                    <span className="text-[11px] font-semibold leading-snug text-slate-200">
                      {stepText}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Studio Generated Visual */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-2">
              <Image
                src={current.id === "ecommerce" ? config.website.examplesImage : current.image}
                alt={current.tabLabel}
                width={800}
                height={600}
                className="h-52 w-full rounded-xl object-cover sm:h-60"
              />
              <div className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/85 px-3 py-1.5 text-[11px] font-bold text-emerald-300 backdrop-blur-md">
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                <span>
                  {isAr
                    ? "جرّب الضغط على الأزرار داخل شاشة الجوال"
                    : "Click buttons inside the phone screen to test"}
                </span>
              </div>
            </div>
          </div>

          {/* Right Realistic Interactive iPhone Mockup */}
          <div className="flex min-w-0 justify-center lg:col-span-6">
            <div className="w-full max-w-[390px] overflow-hidden rounded-[38px] border-[6px] border-slate-800 bg-[#efeae2] shadow-[0_25px_70px_-15px_rgba(16,185,129,0.3)] sm:rounded-[42px]">
              {/* Top Smartphone Notch Bar */}
              <div className="flex items-center justify-between bg-[#054c44] px-6 pt-2.5 pb-1.5 text-[10px] font-semibold text-emerald-100">
                <span className="font-mono">9:41</span>
                <span className="h-3.5 w-20 rounded-full bg-black/60" />
                <span className="font-mono">5G • 100%</span>
              </div>

              {/* WhatsApp Verified Business Header */}
              <div className="flex items-center justify-between bg-[#075e54] px-4 py-3 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-xs font-extrabold text-slate-950 shadow-sm">
                    SM
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-xs font-bold">
                      <span>{current.chatTitle}</span>
                      <BadgeCheck className="h-3.5 w-3.5 text-emerald-300" />
                    </div>
                    <div className="text-[10px] text-emerald-200">
                      {current.chatSubtitle}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetChat}
                  title={isAr ? "إعادة المحادثة" : "Replay conversation"}
                  className="rounded-lg bg-white/12 p-1.5 text-emerald-100 transition hover:bg-white/25 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Scrollable Interactive Chat Thread */}
              <div className="max-h-[370px] min-h-[320px] space-y-3 overflow-y-auto p-4 text-slate-900">
                {allMessages.map((msg, idx) => {
                  const isBot = msg.from === "bot";
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col ${isBot ? "items-start" : "items-end"}`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl p-3 text-xs leading-relaxed shadow-xs ${
                          isBot
                            ? "rounded-ts-sm bg-white text-slate-800"
                            : "rounded-te-sm bg-[#d9fdd3] text-slate-900"
                        }`}
                      >
                        <p>{msg.text}</p>

                        {msg.cardTitle && (
                          <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                            <div className="font-bold text-slate-900">
                              {msg.cardTitle}
                            </div>
                            <div className="mt-0.5 text-[10px] text-slate-500">
                              {msg.cardMeta}
                            </div>
                          </div>
                        )}

                        {msg.buttons && (
                          <div className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2">
                            {msg.buttons.map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => triggerInteractiveReply(b)}
                                className="w-full rounded-lg bg-emerald-50 py-1.5 text-center text-[11px] font-bold text-[#008069] transition hover:bg-emerald-100 active:scale-[0.98] cursor-pointer"
                              >
                                {b}
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="mt-1.5 flex items-center justify-end gap-1 font-mono text-[10px] text-slate-400">
                          <span>{msg.time}</span>
                          {!isBot && <CheckCheck className="h-3.5 w-3.5 text-sky-500" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Input Bar */}
              <form
                onSubmit={handleSendDraft}
                className="flex items-center gap-2 border-t border-slate-300/60 bg-[#f0f2f5] px-3 py-2.5"
              >
                <input
                  type="text"
                  value={draftMsg}
                  onChange={(e) => setDraftMsg(e.target.value)}
                  placeholder={
                    isAr ? "اكتب رسالة لتجربة الرد الفوري..." : "Type a message to test reply..."
                  }
                  className="min-w-0 flex-1 rounded-full bg-white px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
                <button
                  type="submit"
                  aria-label="Send test message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#008069] text-white transition hover:bg-[#016956] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const { howItWorks } = dict.website;
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();

  if (!config.website.showHowItWorksSection) {
    return null;
  }

  return (
    <section id="how-it-works" className="overflow-hidden py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
              {howItWorks.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {isAr ? config.website.howItWorksTitleAr : config.website.howItWorksTitleEn}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {isAr ? config.website.howItWorksSubtitleAr : config.website.howItWorksSubtitleEn}
            </p>

            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50 p-3 shadow-sm">
              <Image
                src={config.website.howItWorksImage || howItWorks.image}
                alt={howItWorks.title}
                width={800}
                height={600}
                className="h-64 w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-7">
            {howItWorks.steps.map((step) => (
              <div
                key={step.number}
                className="group flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-6 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-lg sm:flex-row sm:items-start"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-950 font-mono text-lg font-extrabold text-emerald-400 shadow-md transition-transform group-hover:scale-105">
                  {step.number}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-slate-950">
                      {step.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-600/20">
                      <Clock className="h-3 w-3" />
                      {step.duration}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function IntegrationsSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const { integrations } = dict.website;
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();

  if (!config.website.showIntegrationsSection) {
    return null;
  }

  const sampleWebhook = `{
  "event": "order.created",
  "store": "Salla / Nukhba Oud",
  "customer": { "name": "Khaled", "phone": "+966558429010" },
  "whatsapp_action": {
    "template": "order_confirmed_v2",
    "variables": ["Khaled", "#SM-9120", "Aramex"],
    "signature": "X-StoreMessage-Signature: sha256=9a81f4..."
  }
}`;

  return (
    <section id="integrations" className="overflow-hidden py-20 sm:py-24 bg-[#f8faf9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
            <Layers className="h-3.5 w-3.5" />
            {integrations.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {isAr ? config.website.integrationsTitleAr : config.website.integrationsTitleEn}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isAr ? config.website.integrationsSubtitleAr : config.website.integrationsSubtitleEn}
          </p>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-emerald-950/15 bg-[#071713] p-3 shadow-xl">
              <Image
                src={config.website.integrationsImage || integrations.image}
                alt={integrations.title}
                width={1280}
                height={720}
                className="h-60 w-full rounded-2xl object-cover sm:h-72"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {integrations.connectors.map((c) => (
                <div
                  key={c.name}
                  className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs transition hover:border-emerald-300 sm:p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <Cpu className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      {c.badge}
                    </span>
                  </div>
                  <div className="mt-2.5 truncate text-xs font-extrabold text-slate-950 sm:text-sm">
                    {c.name}
                  </div>
                  <div className="truncate text-[11px] text-slate-500">{c.category}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 rounded-[28px] border border-slate-800 bg-[#071310] p-5 text-white shadow-2xl sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2 text-emerald-400">
              <Code2 className="h-5 w-5 shrink-0" />
              <h3 className="text-sm font-extrabold text-white sm:text-base">
                {integrations.payloadTitle}
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-400">{integrations.payloadSubtitle}</p>

            <pre
              dir="ltr"
              className="mt-5 w-full max-w-full overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/85 p-4 font-mono text-[11px] leading-relaxed text-emerald-300 sm:p-5 sm:text-xs"
            >
              {sampleWebhook}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ComparisonSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const { comparison } = dict.website;
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();

  if (!config.website.showComparisonSection) {
    return null;
  }

  return (
    <section className="overflow-hidden py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
            {comparison.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {isAr ? config.website.comparisonTitleAr : config.website.comparisonTitleEn}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isAr ? config.website.comparisonSubtitleAr : config.website.comparisonSubtitleEn}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="min-w-0 rounded-[28px] border border-rose-200/80 bg-rose-50/40 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-slate-900">
                {comparison.legacyTitle}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-[11px] font-bold text-rose-700">
                <ShieldAlert className="h-3.5 w-3.5" />
                {comparison.legacyBadge}
              </span>
            </div>
            <ul className="mt-6 space-y-3.5">
              {comparison.legacyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-[28px] border-2 border-emerald-500 bg-[#071713] p-5 text-white shadow-xl sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-white">
                {comparison.modernTitle}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                <ShieldCheck className="h-3.5 w-3.5" />
                {comparison.modernBadge}
              </span>
            </div>
            <ul className="mt-6 space-y-3.5">
              {comparison.modernPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
