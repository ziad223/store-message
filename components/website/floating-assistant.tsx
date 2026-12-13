"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Cpu,
  CreditCard,
  Home,
  MessageSquare,
  MessageSquareText,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { usePlatformConfig } from "@/lib/platform-config";

interface ChatEntry {
  from: "bot" | "user";
  text: string;
  time: string;
}

export function FloatingAssistant({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [config] = usePlatformConfig();
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "chat">("home");
  const [input, setInput] = useState("");

  const initialMessage: ChatEntry = {
    from: "bot",
    text: isAr
      ? "أهلاً بك في Store Message! اسألني عن الباقات بالريال، الربط مع سلة وزد، أو توثيق Meta."
      : "Welcome to Store Message! Ask me about SAR plans, Salla/Zid sync, or Meta onboarding.",
    time: isAr ? "الآن" : "Now",
  };

  const [messages, setMessages] = useState<ChatEntry[]>([initialMessage]);

  if (!config.website.showFloatingAssistant) {
    return null;
  }

  const menuItems = isAr
    ? [
        {
          id: "pricing",
          icon: <CreditCard className="h-4 w-4 text-emerald-700" />,
          title: "أسعار الباقات بالريال السعودي",
          sub: "تبدأ من 149 ر.س شهرياً بدون عمولات خفية",
          reply:
            "تبدأ باقة انطلاقة المتاجر من 149 ر.س/شهر (بالاشتراك السنوي)، وباقة نمو الأعمال من 389 ر.س/شهر شاملة الشات بوت و API.",
        },
        {
          id: "integrations",
          icon: <Cpu className="h-4 w-4 text-sky-700" />,
          title: "الربط مع سلة وزد وشوبيفاي",
          sub: "تفعيل خلال 5 دقائق لتأكيد الطلبات والسلات",
          reply:
            "يدعم Store Message الربط المباشر مع سلة وزد وشوبيفاي وأرامكس وسمسا لإرسال تنبيهات الشحن واستعادة السلات المتروكة آلياً.",
        },
        {
          id: "meta",
          icon: <ShieldCheck className="h-4 w-4 text-amber-700" />,
          title: "الاحتفاظ برقم الواتساب الحالي",
          sub: "توثيق رسمي عبر Meta Embedded Signup",
          reply:
            "نعم، يمكنك ربط رقم متجرك الحالي أو رقم جديد عبر تدفق Meta الرسمي الآمن مع الحفاظ على اسم علامتك التجارية الموثق.",
        },
      ]
    : [
        {
          id: "pricing",
          icon: <CreditCard className="h-4 w-4 text-emerald-700" />,
          title: "Pricing Plans in SAR",
          sub: "Starting at 149 SAR/mo with zero hidden fees",
          reply:
            "Store Starter begins at 149 SAR/mo (billed annually), and Growth Engine is 389 SAR/mo including no-code chatbots & HMAC API.",
        },
        {
          id: "integrations",
          icon: <Cpu className="h-4 w-4 text-sky-700" />,
          title: "Salla, Zid & Shopify Connectors",
          sub: "5-minute setup for orders & cart recovery",
          reply:
            "Connect Salla, Zid, Shopify, Aramex & SMSA cleanly to automate order confirmations, tracking updates, and cart recovery.",
        },
        {
          id: "meta",
          icon: <ShieldCheck className="h-4 w-4 text-amber-700" />,
          title: "Keep Your Existing Number",
          sub: "Official Meta Embedded Signup onboarding",
          reply:
            "Yes! You can onboard your existing WhatsApp number or a fresh number through Meta's official Embedded Signup flow safely.",
        },
      ];

  const handleOpenTopic = (title: string, reply: string) => {
    setMessages((prev) => [
      ...prev,
      { from: "user", text: title, time: isAr ? "الآن" : "Now" },
      { from: "bot", text: reply, time: isAr ? "الآن" : "Now" },
    ]);
    setActiveTab("chat");
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    const reply = isAr
      ? `تم استلام استفسارك حول «${text}». يمكنك متابعة التفاصيل أو طلب التفعيل المباشر عبر حاسبة الباقات في الصفحة.`
      : `Got it! Regarding “${text}”, you can customize your stack right in our configurator or start a free trial.`;
    setMessages((prev) => [
      ...prev,
      { from: "user", text, time: isAr ? "الآن" : "Now" },
      { from: "bot", text: reply, time: isAr ? "الآن" : "Now" },
    ]);
    setInput("");
  };

  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div
      dir="ltr"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end"
    >
      {open && (
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="mb-3.5 flex w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-[0_28px_70px_-15px_rgba(6,40,31,0.34)]"
        >
          {/* Sleek Gradient Header */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#061813] via-[#0a2b22] to-[#062018] px-5 pt-5 pb-6 text-white">
            <div className="pointer-events-none absolute -top-12 -end-12 h-36 w-36 rounded-full bg-emerald-400/20 blur-2xl" />

            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2 rtl:space-x-reverse">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#08221b] bg-emerald-500 text-[10px] font-extrabold text-slate-950">
                    SM
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#08221b] bg-teal-600 text-[10px] font-extrabold text-white">
                    SA
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {isAr ? "متصل الآن" : "Online"}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {activeTab === "chat" && (
                  <button
                    type="button"
                    onClick={() => setMessages([initialMessage])}
                    title={isAr ? "إعادة المحادثة" : "Reset chat"}
                    className="rounded-xl p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="rounded-xl p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative mt-4">
              <div className="flex items-center gap-1.5 text-base font-extrabold">
                <span>
                  {isAr ? "مرحباً بك في Store Message" : "Welcome to Store Message"}
                </span>
                <BadgeCheck className="h-4 w-4 text-emerald-400" />
              </div>
              <p className="mt-1 text-xs text-emerald-100/80">
                {isAr
                  ? "فريقنا والمساعد الذكي جاهزان لخدمتك خلال ثوانٍ."
                  : "Our team and smart assistant typically reply in seconds."}
              </p>
            </div>
          </div>

          {/* Content Area: Home vs Chat */}
          {activeTab === "home" ? (
            <div className="space-y-3.5 bg-[#f7faf8] p-4">
              {/* Primary Action Card */}
              <button
                type="button"
                onClick={() => setActiveTab("chat")}
                className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-emerald-200/90 bg-white p-4 text-start shadow-xs transition hover:border-emerald-400 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="text-xs font-extrabold text-slate-950">
                    {isAr ? "ابدأ محادثة فورية" : "Send us a message"}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {isAr ? "متوسط وقت الرد أقل من دقيقة" : "Typical reply time: under 1 min"}
                  </div>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white transition group-hover:bg-emerald-700">
                  <Send className="h-4 w-4" />
                </span>
              </button>

              {/* Grouped Knowledge Menu */}
              <div className="overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-2xs divide-y divide-slate-100">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenTopic(item.title, item.reply)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition hover:bg-emerald-50/50 cursor-pointer"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-slate-900">
                          {item.title}
                        </div>
                        <div className="truncate text-[11px] text-slate-500">
                          {item.sub}
                        </div>
                      </div>
                    </div>
                    <ArrowIcon className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>

              {/* Quick Trial CTA */}
              <a
                href="#sandbox"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl bg-slate-950 px-4 py-3 text-xs font-bold text-white transition hover:bg-slate-800"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <span>{isAr ? "صمّم باقتك وابدأ مجاناً" : "Configure Your Plan"}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-emerald-400" />
              </a>
            </div>
          ) : (
            <>
              <div className="h-64 space-y-3 overflow-y-auto bg-[#f4f7f5] p-4 text-xs">
                {messages.map((m, i) => {
                  const isUser = m.from === "user";
                  return (
                    <div
                      key={i}
                      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed shadow-2xs ${
                          isUser
                            ? "rounded-te-sm bg-emerald-600 text-white"
                            : "rounded-ts-sm border border-slate-200/80 bg-white text-slate-800"
                        }`}
                      >
                        <p>{m.text}</p>
                        <div
                          className={`mt-1 text-[10px] ${
                            isUser ? "text-emerald-100" : "text-slate-400"
                          }`}
                        >
                          {m.time}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleSendText}
                className="flex items-center gap-2 border-t border-slate-100 bg-white p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isAr ? "اكتب رسالتك هنا..." : "Write a message..."}
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white transition hover:bg-emerald-700 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </>
          )}

          {/* Bottom Navigation Bar */}
          <div className="grid grid-cols-2 border-t border-slate-200/80 bg-white">
            <button
              type="button"
              onClick={() => setActiveTab("home")}
              className={`flex items-center justify-center gap-1.5 py-3 text-xs font-bold transition cursor-pointer ${
                activeTab === "home"
                  ? "text-emerald-700 bg-emerald-50/60"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Home className="h-3.5 w-3.5" />
              <span>{isAr ? "الرئيسية" : "Home"}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("chat")}
              className={`flex items-center justify-center gap-1.5 py-3 text-xs font-bold transition cursor-pointer ${
                activeTab === "chat"
                  ? "text-emerald-700 bg-emerald-50/60"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>{isAr ? "المحادثة" : "Chat"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Bottom-Right Floating Trigger */}
      <button
        type="button"
        dir={isAr ? "rtl" : "ltr"}
        onClick={() => setOpen((p) => !p)}
        aria-label="Toggle Store Message Assistant"
        className="group inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-[#071713] px-4 py-3 text-white shadow-2xl shadow-emerald-950/35 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a261f] cursor-pointer"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-950">
          {open ? <X className="h-4 w-4" /> : <MessageSquareText className="h-4 w-4" />}
          {!open && (
            <span className="absolute -top-0.5 -end-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#071713] bg-amber-400" />
          )}
        </span>
        {!open && (
          <span className="hidden text-xs font-bold tracking-wide text-emerald-50 sm:inline">
            {isAr ? "اسأل مساعد المنصة" : "Ask Store Message"}
          </span>
        )}
      </button>
    </div>
  );
}
