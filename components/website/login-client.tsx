"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, KeyRound, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { getAdminUrl } from "@/lib/app-urls";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import {
  PhoneCodeInput,
  PrecisionInput,
  ToggleSwitch,
} from "@/components/ui/custom-fields";

export function LoginClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [authMode, setAuthMode] = useState<"password" | "otp">("password");
  const [email, setEmail] = useState("sarah@nukhba.sa");
  const [password, setPassword] = useState("••••••••••••");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("55 842 9010");
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.assign(getAdminUrl(locale));
  };

  return (
    <div className="min-h-screen bg-[#f4f7f5] bg-grid-emerald flex flex-col justify-between p-4 sm:p-6">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 py-2">
        <BrandLogo locale={locale} />
        <div className="flex items-center gap-2">
          <LanguageSwitcher
            locale={locale}
            label={isAr ? "English" : "العربية"}
          />
          <Link
            href={`/${locale}`}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 sm:px-3.5"
          >
            {isAr ? "العودة للموقع" : "Back to Website"}
          </Link>
        </div>
      </header>

      <main className="mx-auto my-4 grid w-full max-w-5xl items-center gap-8 rounded-[28px] border border-slate-200/90 bg-white/95 p-4 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl sm:my-8 sm:rounded-[36px] sm:p-10 lg:grid-cols-12">
        {/* Left Auth Form */}
        <div className="min-w-0 lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-600/20">
            <ShieldCheck className="h-3.5 w-3.5" />
            {isAr ? "دخول آمن لمساحة عمل متجرك" : "Secure Workspace Sign In"}
          </span>

          <h1 className="mt-4 text-2xl font-extrabold text-slate-950 sm:text-3xl">
            {isAr ? "مرحباً بعودتك إلى Store Message" : "Welcome back to Store Message"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {isAr
              ? "سجّل دخولك لإدارة صندوق المحادثات، الحملات، وقوالب Meta المعتمدة."
              : "Sign in to manage your shared inbox, broadcasts, and Meta templates."}
          </p>

          {/* Mode Toggle */}
          <div className="mt-6 grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setAuthMode("password")}
              className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                authMode === "password"
                  ? "bg-white text-slate-950 shadow-xs"
                  : "text-slate-600"
              }`}
            >
              {isAr ? "البريد وكلمة المرور" : "Email & Password"}
            </button>
            <button
              type="button"
              onClick={() => setAuthMode("otp")}
              className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                authMode === "otp"
                  ? "bg-white text-slate-950 shadow-xs"
                  : "text-slate-600"
              }`}
            >
              {isAr ? "دخول برمز واتساب OTP" : "WhatsApp OTP Login"}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {authMode === "password" ? (
              <>
                <PrecisionInput
                  type="email"
                  label={isAr ? "البريد الإلكتروني" : "Work Email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leadingIcon={<Mail className="h-4 w-4" />}
                />
                <PrecisionInput
                  type="password"
                  label={isAr ? "كلمة المرور" : "Password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  leadingIcon={<Lock className="h-4 w-4" />}
                />
              </>
            ) : (
              <PhoneCodeInput
                label={isAr ? "رقم الواتساب المسجل" : "Registered WhatsApp Phone"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
              />
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-3">
              <ToggleSwitch
                checked={remember}
                onChange={setRemember}
                label={isAr ? "إبقاء الجلسة نشطة على هذا الجهاز" : "Keep me signed in on this device"}
              />
              <Link
                href={`/${locale}/forgot-password`}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                {isAr ? "هل نسيت كلمة المرور؟" : "Forgot password?"}
              </Link>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-600/20 hover:brightness-110 cursor-pointer"
            >
              <KeyRound className="h-4 w-4" />
              <span>
                {authMode === "password"
                  ? isAr
                    ? "دخول إلى لوحة التحكم"
                    : "Sign In to Workspace"
                  : isAr
                    ? "إرسال رمز التحقق والدخول"
                    : "Verify OTP & Enter"}
              </span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            {isAr ? "ليس لديك حساب بعد؟" : "New to Store Message?"}{" "}
            <Link
              href={`/${locale}#sandbox`}
              className="font-bold text-emerald-700 hover:underline"
            >
              {isAr ? "أنشئ حساب تجربة مجاني" : "Provision a Free Trial"}
            </Link>
          </p>
        </div>

        {/* Right Editorial Feature Panel */}
        <div className="hidden rounded-3xl bg-[#071713] p-8 text-white lg:col-span-6 lg:block">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
            <Sparkles className="h-3.5 w-3.5" />
            Store Message Cloud API
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-snug">
            {isAr
              ? "إدارة مركزية لرقم متجرك الرسمي عبر Meta"
              : "Unified Command for Your Verified Meta Number"}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            {isAr
              ? "صندوق فريق مشترك، حملات بث، قوالب تفاعلية، وأتمتة سلة وزد وشوبيفاي في مكان واحد."
              : "Shared team inbox, segmented broadcasts, interactive templates, and instant Salla/Zid/Shopify sync."}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="font-mono text-2xl font-extrabold text-emerald-400">
                99.4%
              </div>
              <div className="mt-1 text-[11px] text-slate-300">
                {isAr ? "معدل تسليم الرسائل" : "Delivery Rate"}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="font-mono text-2xl font-extrabold text-amber-300">
                38ms
              </div>
              <div className="mt-1 text-[11px] text-slate-300">
                {isAr ? "سرعة Webhooks" : "Webhook Latency"}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="flex flex-wrap items-center justify-center gap-3 text-center text-xs text-slate-400">
        <span>© 2026 Store Message • Official WhatsApp Business API</span>
        <span>•</span>
        <Link href={`/${locale}/privacy`} className="hover:text-emerald-700">
          {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
        </Link>
        <span>•</span>
        <Link href={`/${locale}/terms`} className="hover:text-emerald-700">
          {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
        </Link>
      </footer>
    </div>
  );
}
