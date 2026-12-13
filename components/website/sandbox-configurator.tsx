"use client";

import { useMemo, useState } from "react";
import { getAdminUrl } from "@/lib/app-urls";
import {
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  PhoneCodeInput,
  PrecisionInput,
  PrecisionTextarea,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { usePlatformConfig } from "@/lib/platform-config";

interface SandboxConfiguratorProps {
  locale: Locale;
  dict: Dictionary;
}

export function SandboxConfigurator({ locale, dict }: SandboxConfiguratorProps) {
  const { sandboxForm } = dict.website;

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("ecommerce");
  const [integration, setIntegration] = useState("salla");
  const [wabaStatus, setWabaStatus] = useState("new");
  const [monthlyVolume, setMonthlyVolume] = useState(25000);
  const [notes, setNotes] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [config] = usePlatformConfig();
  const isAr = locale === "ar";

  const recommendedPlan = useMemo(() => {
    const pick =
      monthlyVolume <= 5000
        ? config.plans[0]
        : monthlyVolume <= 35000
          ? config.plans[1] ?? config.plans[0]
          : config.plans[2] ?? config.plans[0];
    return {
      name: isAr ? pick.nameAr : pick.nameEn,
      annualPrice: `${pick.annualSar.toLocaleString("en-US")} ${isAr ? "ر.س" : "SAR"}`,
      quota: isAr ? pick.quotaAr : pick.quotaEn,
    };
  }, [monthlyVolume, config.plans, isAr]);

  const hoursSaved = Math.round(monthlyVolume * 0.0085);

  if (!config.website.showSandboxSection) {
    return null;
  }

  const industryOptions = sandboxForm.industries.map((item) => ({
    value: item.value,
    label: item.label,
    badge: item.badge,
    icon: <Building2 className="h-4 w-4" />,
  }));

  const integrationOptions = sandboxForm.integrations.map((item) => ({
    value: item.value,
    label: item.label,
    description: item.desc,
    icon: <Cpu className="h-4 w-4" />,
  }));

  const wabaOptions = sandboxForm.wabaOptions.map((item) => ({
    value: item.value,
    label: item.label,
    icon: <Layers className="h-4 w-4" />,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="sandbox" className="relative overflow-hidden py-20 sm:py-24 bg-dot-matrix">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
            <Sparkles className="h-3.5 w-3.5" />
            {sandboxForm.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {isAr ? config.website.sandboxTitleAr : config.website.sandboxTitleEn}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isAr ? config.website.sandboxSubtitleAr : config.website.sandboxSubtitleEn}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="min-w-0 rounded-[28px] border border-slate-200/90 bg-white/95 p-4 shadow-2xl shadow-emerald-950/5 backdrop-blur-xl sm:rounded-[32px] sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <PrecisionInput
                label={sandboxForm.fields.fullName}
                placeholder={sandboxForm.fields.fullNamePlaceholder}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                leadingIcon={<User className="h-4 w-4" />}
              />

              <PrecisionInput
                label={sandboxForm.fields.companyName}
                placeholder={sandboxForm.fields.companyPlaceholder}
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                leadingIcon={<Building2 className="h-4 w-4" />}
              />

              <PrecisionInput
                type="email"
                label={sandboxForm.fields.workEmail}
                placeholder={sandboxForm.fields.emailPlaceholder}
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                leadingIcon={<Mail className="h-4 w-4" />}
              />

              <PhoneCodeInput
                label={sandboxForm.fields.phone}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
                placeholder={sandboxForm.fields.phonePlaceholder}
              />

              <CustomSelect
                label={sandboxForm.fields.industry}
                value={industry}
                onChange={setIndustry}
                options={industryOptions}
                placeholder={sandboxForm.fields.industryPlaceholder}
                searchable
                searchPlaceholder={dict.common.actions.searchPlaceholder}
              />

              <CustomSelect
                label={sandboxForm.fields.integrationStack}
                value={integration}
                onChange={setIntegration}
                options={integrationOptions}
                placeholder={sandboxForm.fields.integrationPlaceholder}
              />
            </div>

            <div className="mt-5">
              <CustomSelect
                label={sandboxForm.fields.wabaStatus}
                value={wabaStatus}
                onChange={setWabaStatus}
                options={wabaOptions}
              />
            </div>

            {/* Volume Interactive Slider */}
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700">
                  {sandboxForm.fields.monthlyVolume}
                </label>
                <span className="rounded-xl bg-emerald-600 px-3 py-1 font-mono text-xs font-bold text-white shadow-xs">
                  {monthlyVolume.toLocaleString("en-US")}
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={150000}
                step={1000}
                value={monthlyVolume}
                onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-emerald-200 accent-emerald-600"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-slate-400">
                <span>1,000</span>
                <span>35,000</span>
                <span>75,000</span>
                <span>150,000</span>
              </div>
            </div>

            <div className="mt-5">
              <PrecisionTextarea
                rows={3}
                maxChars={240}
                label={sandboxForm.fields.notes}
                placeholder={sandboxForm.fields.notesPlaceholder}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4">
              <ToggleSwitch
                checked={agreeTerms}
                onChange={setAgreeTerms}
                label={sandboxForm.fields.agreeTerms}
              />
            </div>

            <button
              type="submit"
              disabled={!config.website.allowRegistrations}
              className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-bold text-white shadow-xl transition-all ${
                config.website.allowRegistrations
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-600/25 hover:brightness-110 cursor-pointer"
                  : "bg-slate-400 cursor-not-allowed"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>
                {config.website.allowRegistrations
                  ? sandboxForm.submitBtn
                  : isAr
                    ? "تم إيقاف استقبال طلبات التجربة مؤقتاً من الإدارة"
                    : "New trial requests temporarily paused"}
              </span>
            </button>

            {submitted && (
              <div className="mt-5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <h4 className="text-sm font-bold text-emerald-950">
                      {sandboxForm.successTitle}
                    </h4>
                    <p className="mt-1 text-xs text-emerald-800">
                      {sandboxForm.successBody}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={getAdminUrl(locale)}
                        className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        {sandboxForm.openWorkspaceCta}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </form>

          {/* Live Dynamic Recommendation Summary Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="sticky top-24 overflow-hidden rounded-[28px] border border-emerald-950/15 bg-[#071713] p-5 text-white shadow-2xl sm:rounded-[32px] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-emerald-400">
                    {sandboxForm.previewCardTitle}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-400">
                    {sandboxForm.previewCardSub}
                  </div>
                </div>
                <ShieldCheck className="h-6 w-6 text-emerald-400" />
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs font-medium text-slate-300">
                  {recommendedPlan.name}
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-extrabold text-white">
                    {recommendedPlan.annualPrice}
                  </span>
                  <span className="text-xs text-slate-400">
                    {dict.website.pricing.perMonth}
                  </span>
                </div>
                <div className="mt-2 text-xs font-medium text-emerald-300">
                  {recommendedPlan.quota}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-[11px] text-slate-400">
                    {sandboxForm.volumeSliderLabel}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-white">
                    {monthlyVolume.toLocaleString("en-US")}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-[11px] text-slate-400">
                    {sandboxForm.estimatedSavingsLabel}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-amber-300">
                    {hoursSaved} hrs
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{sandboxForm.fields.companyName}:</span>
                  <span className="font-semibold text-white">
                    {companyName || "Store Message Demo"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{sandboxForm.fields.industry}:</span>
                  <span className="font-semibold text-emerald-300">
                    {industryOptions.find((i) => i.value === industry)?.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">
                    {sandboxForm.fields.integrationStack}:
                  </span>
                  <span className="font-semibold text-white">
                    {integrationOptions.find((i) => i.value === integration)?.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{sandboxForm.fields.phone}:</span>
                  <span dir="ltr" className="font-mono text-white">
                    {countryCode} {phone || "55 842 9010"}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={getAdminUrl(locale)}
                  className="block w-full rounded-xl bg-emerald-500 px-4 py-3 text-center text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                >
                  {sandboxForm.openWorkspaceCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
