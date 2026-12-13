"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { PhoneCodeInput, PrecisionInput } from "@/components/ui/custom-fields";

export function ForgotPasswordClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const [step, setStep] = useState<"request" | "verify" | "done">("request");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRequestCode = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("verify");
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("done");
  };

  return (
    <div className="min-h-screen bg-[#f4f7f5] bg-grid-emerald flex flex-col justify-between p-4 sm:p-6">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 py-2">
        <BrandLogo locale={locale} />
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={isAr ? "English" : "العربية"} />
          <Link
            href={`/${locale}/login`}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 sm:px-3.5"
          >
            {isAr ? "تسجيل الدخول" : "Sign In"}
          </Link>
        </div>
      </header>

      <main className="mx-auto my-4 w-full max-w-md rounded-[28px] border border-slate-200/90 bg-white/95 p-4 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl sm:my-8 sm:rounded-[32px] sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-600/20">
          <ShieldCheck className="h-3.5 w-3.5" />
          {isAr ? "استعادة حساب لوحة التاجر" : "Merchant Account Recovery"}
        </span>

        <h1 className="mt-4 text-2xl font-extrabold text-slate-950">
          {isAr ? "هل نسيت كلمة المرور؟" : "Forgot Your Password?"}
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
          {isAr
            ? "أدخل بريدك الإلكتروني أو رقم الواتساب المسجل لإرسال رمز التحقق وتعيين كلمة مرور جديدة."
            : "Enter your registered work email or WhatsApp number to verify your identity and reset your password."}
        </p>

        {step === "request" && (
          <form onSubmit={handleRequestCode} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setChannel("email")}
                className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                  channel === "email" ? "bg-white text-slate-950 shadow-xs" : "text-slate-600"
                }`}
              >
                {isAr ? "البريد الإلكتروني" : "Work Email"}
              </button>
              <button
                type="button"
                onClick={() => setChannel("whatsapp")}
                className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                  channel === "whatsapp" ? "bg-white text-slate-950 shadow-xs" : "text-slate-600"
                }`}
              >
                {isAr ? "واتساب OTP" : "WhatsApp OTP"}
              </button>
            </div>

            {channel === "email" ? (
              <PrecisionInput
                required
                type="email"
                label={isAr ? "البريد الإلكتروني" : "Work Email"}
                placeholder="sarah@nukhba.sa"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leadingIcon={<Mail className="h-4 w-4" />}
              />
            ) : (
              <PhoneCodeInput
                label={isAr ? "رقم الواتساب المسجل" : "Registered WhatsApp Number"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
              />
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              <KeyRound className="h-4 w-4 text-emerald-400" />
              <span>{isAr ? "إرسال رمز التحقق" : "Send Verification Code"}</span>
            </button>
          </form>
        )}

        {step === "verify" && (
          <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[11px] font-bold text-emerald-900">
              {isAr
                ? "تم إرسال رمز تحقق مكوّن من 6 أرقام إلى وسيلة التواصل المختارة."
                : "A 6-digit verification code has been dispatched."}
            </div>

            <PrecisionInput
              required
              mono
              label={isAr ? "رمز التحقق (6 أرقام)" : "Verification Code (6 Digits)"}
              placeholder="849201"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <PrecisionInput
              required
              type="password"
              label={isAr ? "كلمة المرور الجديدة" : "New Password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              leadingIcon={<Lock className="h-4 w-4" />}
            />
            <PrecisionInput
              required
              type="password"
              label={isAr ? "تأكيد كلمة المرور" : "Confirm New Password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              leadingIcon={<Lock className="h-4 w-4" />}
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <span>{isAr ? "تعيين كلمة المرور الجديدة" : "Reset Password"}</span>
            </button>
          </form>
        )}

        {step === "done" && (
          <div className="mt-6 space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <div className="text-sm font-extrabold text-emerald-950">
              {isAr ? "تم تحديث كلمة المرور بنجاح!" : "Password Updated Successfully!"}
            </div>
            <p className="text-xs text-emerald-800">
              {isAr
                ? "يمكنك الآن تسجيل الدخول إلى لوحة التاجر بكلمة المرور الجديدة."
                : "You can now sign in to your workspace using your new password."}
            </p>
            <Link
              href={`/${locale}/login`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold text-white hover:bg-slate-800"
            >
              <span>{isAr ? "الانتقال لتسجيل الدخول" : "Go to Sign In"}</span>
            </Link>
          </div>
        )}

        <div className="mt-5 text-center">
          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{isAr ? "العودة لتسجيل الدخول" : "Back to Sign In"}</span>
          </Link>
        </div>
      </main>

      <footer className="text-center text-xs text-slate-400">
        © 2026 Store Message • Official WhatsApp Business API
      </footer>
    </div>
  );
}
