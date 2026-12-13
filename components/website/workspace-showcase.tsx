"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CheckCheck,
  Inbox,
  Lock,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

export function WorkspaceShowcaseSection({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [view, setView] = useState<"inbox" | "campaigns" | "flows">("inbox");

  const tabs = [
    {
      id: "inbox" as const,
      label: isAr ? "صندوق الفريق الموحد" : "Shared Team Inbox",
      icon: <Inbox className="h-4 w-4" />,
    },
    {
      id: "campaigns" as const,
      label: isAr ? "تحليلات الحملات" : "Campaign Analytics",
      icon: <Megaphone className="h-4 w-4" />,
    },
    {
      id: "flows" as const,
      label: isAr ? "تدفقات الشات بوت" : "No-Code Bot Flows",
      icon: <Bot className="h-4 w-4" />,
    },
  ];

  return (
    <section className="overflow-hidden py-20 sm:py-24 bg-[#f4f7f5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
            <Sparkles className="h-3.5 w-3.5" />
            {isAr ? "نظرة من داخل المنصة" : "Inside Your Workspace"}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {isAr
              ? "واجهة تحكم مصممة لسرعة فريقك اليومية"
              : "A Command Center Built for High-Velocity Teams"}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isAr
              ? "استعرض شكل مساحة العمل التي يدير من خلالها فريقك المحادثات، الحملات، والأتمتة بسلاسة تامة."
              : "Preview the clean workspace your sales, support, and marketing teams use every day."}
          </p>
        </div>

        {/* Browser Window Mockup */}
        <div className="mt-10 overflow-hidden rounded-[32px] border border-slate-200/90 bg-white shadow-2xl shadow-emerald-950/10">
          {/* Top Mac-style Window Bar + View Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 bg-slate-50/90 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ms-3 hidden rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] text-slate-500 sm:inline-block">
                app.storemessage.net
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {tabs.map((t) => {
                const active = view === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setView(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                      active
                        ? "bg-slate-950 text-white shadow-sm"
                        : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-emerald-50 hover:text-emerald-800"
                    }`}
                  >
                    <span className={active ? "text-emerald-400" : "text-emerald-600"}>
                      {t.icon}
                    </span>
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Preview Content */}
          <div className="p-6 sm:p-8">
            {view === "inbox" && (
              <div className="grid gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-2.5 lg:col-span-4">
                  {[
                    {
                      name: isAr ? "خالد العتيبي" : "Khaled Al-Otaibi",
                      msg: isAr ? "تأكيد الشحنة #SM-8492" : "Shipment #SM-8492 confirmed",
                      tag: "VIP",
                      active: true,
                    },
                    {
                      name: isAr ? "سارة الحربي" : "Sarah Al-Harbi",
                      msg: isAr ? "استفسار عن باقة العود" : "Question on Royal Oud bundle",
                      tag: isAr ? "سلة" : "Salla",
                      active: false,
                    },
                    {
                      name: isAr ? "شركة أفق" : "Ofoq Trading",
                      msg: isAr ? "طلب عرض سعر جملة" : "Wholesale quote request",
                      tag: "B2B",
                      active: false,
                    },
                  ].map((c) => (
                    <div
                      key={c.name}
                      className={`rounded-2xl border p-3.5 ${
                        c.active
                          ? "border-emerald-300 bg-emerald-50/70"
                          : "border-slate-200/80 bg-slate-50/60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900">
                          {c.name}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                          {c.tag}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[11px] text-slate-500">{c.msg}</p>
                    </div>
                  ))}
                </div>

                <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8faf9] p-5 lg:col-span-5">
                  <div className="space-y-3">
                    <div className="max-w-[85%] rounded-2xl bg-white p-3 text-xs text-slate-700 shadow-2xs ring-1 ring-slate-200/60">
                      {isAr
                        ? "مرحباً، أود تعديل عنوان التوصيل لطلبي #SM-8492"
                        : "Hi, I would like to update delivery address for #SM-8492"}
                    </div>
                    <div className="mx-auto max-w-xs rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-900">
                      {isAr
                        ? "ملاحظة فريق داخلية: عميل VIP — تم تفعيل الشحن السريع مجاناً"
                        : "Internal Note: VIP customer — free express reroute approved"}
                    </div>
                    <div className="ms-auto max-w-[85%] rounded-2xl bg-emerald-700 p-3 text-xs text-white">
                      {isAr
                        ? "أهلاً أستاذ خالد! تم تحديث العنوان وإبلاغ المندوب بنجاح."
                        : "Done Khaled! Your address is updated with the courier."}
                      <div className="mt-1 flex justify-end">
                        <CheckCheck className="h-3.5 w-3.5 text-sky-300" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="min-w-0 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-3">
                  <div className="text-xs font-extrabold text-slate-900">
                    {isAr ? "ملف العميل (CRM)" : "Customer Profile"}
                  </div>
                  <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/80">
                    <div className="text-[11px] text-slate-400">
                      {isAr ? "إجمالي المشتريات" : "Lifetime Value"}
                    </div>
                    <div className="mt-0.5 font-mono text-lg font-extrabold text-emerald-700">
                      {isAr ? "12,825 ر.س" : "12,825 SAR"}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/80">
                    <div className="text-[11px] text-slate-400">
                      {isAr ? "الموظف المسؤول" : "Assigned Agent"}
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-slate-900">
                      {isAr ? "سارة المنصور" : "Sarah Al-Mansoor"}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {view === "campaigns" && (
              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  {
                    title: isAr ? "إطلاق مجموعة العود" : "Royal Oud Launch",
                    delivered: "3,402 / 3,420",
                    read: "88.4%",
                    roi: isAr ? "69,000 ر.س" : "69,000 SAR",
                  },
                  {
                    title: isAr ? "استعادة السلات المتروكة" : "Abandoned Cart Recovery",
                    delivered: "884 / 890",
                    read: "91.2%",
                    roi: isAr ? "25,950 ر.س" : "25,950 SAR",
                  },
                  {
                    title: isAr ? "تذكير عروض VIP" : "VIP Flash Sale",
                    delivered: "5,120 / 5,150",
                    read: "86.1%",
                    roi: isAr ? "90,560 ر.س" : "90,560 SAR",
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
                  >
                    <div className="text-sm font-extrabold text-slate-950">{c.title}</div>
                    <div className="mt-4 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">
                          {isAr ? "التسليم" : "Delivered"}
                        </span>
                        <span className="font-mono font-bold text-slate-900">
                          {c.delivered}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">
                          {isAr ? "نسبة القراءة" : "Read Rate"}
                        </span>
                        <span className="font-mono font-bold text-emerald-700">
                          {c.read}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-slate-200 pt-2">
                        <span className="text-slate-500">
                          {isAr ? "المبيعات المحققة" : "Attributed Sales"}
                        </span>
                        <span className="font-mono font-extrabold text-slate-950">
                          {c.roi}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {view === "flows" && (
              <div className="grid items-center gap-4 sm:grid-cols-4">
                {[
                  {
                    step: "01",
                    title: isAr ? "رسالة عميل واردة" : "Incoming Keyword",
                    desc: isAr ? "«طلب / تتبع / سعر»" : "“order / price / track”",
                  },
                  {
                    step: "02",
                    title: isAr ? "جلب الطلب من المتجر" : "Fetch Store Order",
                    desc: "Salla / Zid / Shopify",
                  },
                  {
                    step: "03",
                    title: isAr ? "قائمة أزرار تفاعلية" : "Interactive Buttons",
                    desc: isAr ? "تتبع • دعم • كتالوج" : "Track • Support • Catalog",
                  },
                  {
                    step: "04",
                    title: isAr ? "إسناد ذكي للموظف" : "Smart Agent Handoff",
                    desc: isAr ? "تحويل لقسم المبيعات" : "Route to Sales Queue",
                  },
                ].map((node) => (
                  <div
                    key={node.step}
                    className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4"
                  >
                    <span className="font-mono text-xs font-extrabold text-emerald-700">
                      STEP {node.step}
                    </span>
                    <div className="mt-1.5 text-sm font-extrabold text-slate-950">
                      {node.title}
                    </div>
                    <div className="mt-1 text-xs text-slate-600">{node.desc}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SecurityAndFinalCta({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <section className="py-16 sm:py-20 bg-[#f8faf9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#071713] via-[#09221b] to-[#05120e] p-8 text-white shadow-2xl sm:p-14">
          <div className="pointer-events-none absolute -top-24 end-0 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>
                  {isAr
                    ? "أمان مؤسسي • توافق كامل مع سياسات Meta"
                    : "Enterprise Security • 100% Meta Compliant"}
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {isAr
                  ? "جاهز لتحويل واتساب إلى أقوى قناة مبيعات لمتجرك؟"
                  : "Ready to Turn WhatsApp Into Your #1 Revenue Engine?"}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {isAr
                  ? "ابدأ خلال دقائق بنفس رقمك الحالي مع صندوق فريق موحد، حملات تسويقية معتمدة، وربط مباشر بمتجرك."
                  : "Go live in minutes with your existing number, shared team inbox, Meta-approved broadcasts, and storefront sync."}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  HMAC-SHA256
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5">
                  <Zap className="h-3.5 w-3.5 text-amber-300" />
                  99.98% Uptime SLA
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  TLS 1.3 Encryption
                </span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-3 lg:col-span-4 lg:items-end">
              <a
                href="#sandbox"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-7 py-4 text-sm font-extrabold text-slate-950 shadow-xl shadow-emerald-500/25 transition hover:bg-emerald-400 lg:w-auto"
              >
                <span>{isAr ? "ابدأ تجربتك المجانية الآن" : "Start Your Free Trial"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <span className="text-center text-[11px] text-slate-400 lg:text-end">
                {isAr
                  ? "بدون بطاقة ائتمان • تفعيل فوري خلال دقائق"
                  : "No credit card required • Live in minutes"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
