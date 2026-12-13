"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Quote } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { usePlatformConfig } from "@/lib/platform-config";
import { WebsiteFooter } from "@/components/website/footer";

interface PricingAndMoreProps {
  locale: Locale;
  dict: Dictionary;
}

export function PricingSection({ locale, dict }: PricingAndMoreProps) {
  const { pricing } = dict.website;
  const isAr = locale === "ar";
  const [annual, setAnnual] = useState(true);
  const [config] = usePlatformConfig();

  if (!config.website.showPricingSection) {
    return null;
  }

  const unit = isAr ? "ر.س" : "SAR";
  const activePlans = config.plans.filter((p) => p.active);

  return (
    <section id="pricing" className="overflow-hidden py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
            {pricing.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {isAr ? config.website.pricingTitleAr : config.website.pricingTitleEn}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isAr ? config.website.pricingSubtitleAr : config.website.pricingSubtitleEn}
          </p>

          <div className="mt-7 inline-flex flex-wrap items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 p-1.5">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                !annual ? "bg-white text-slate-950 shadow-sm" : "text-slate-600"
              }`}
            >
              {pricing.monthly}
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                annual ? "bg-slate-950 text-white shadow-sm" : "text-slate-600"
              }`}
            >
              <span>{pricing.annual}</span>
              <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] text-white">
                {pricing.saveBadge}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {activePlans.map((plan) => {
            const isFeatured = Boolean(plan.featured);
            const name = isAr ? plan.nameAr : plan.nameEn;
            const description = isAr ? plan.descAr : plan.descEn;
            const quota = isAr ? plan.quotaAr : plan.quotaEn;
            const features = isAr ? plan.featuresAr : plan.featuresEn;
            const priceNum = annual ? plan.annualSar : plan.monthlySar;
            const ctaText =
              dict.website.pricing.tiers.find((t) => t.id === plan.id)?.cta ??
              dict.common.actions.startTrial;

            return (
              <div
                key={plan.id}
                className={`relative flex min-w-0 flex-col justify-between rounded-[28px] p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${
                  isFeatured
                    ? "border-2 border-emerald-500 bg-[#071713] text-white shadow-2xl shadow-emerald-950/25"
                    : "border border-slate-200 bg-slate-50/60 text-slate-900"
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3.5 end-6 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 px-3.5 py-1 text-[11px] font-bold text-slate-950 shadow-md">
                    {pricing.popularBadge}
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-extrabold">{name}</h3>
                  <p
                    className={`mt-1.5 text-xs ${
                      isFeatured ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-extrabold">
                      {priceNum.toLocaleString("en-US")}
                    </span>
                    <span className="text-sm font-bold text-emerald-500">{unit}</span>
                    <span
                      className={`text-xs ${
                        isFeatured ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {pricing.perMonth}
                    </span>
                  </div>

                  <div
                    className={`mt-3 rounded-xl px-3 py-2 text-xs font-semibold ${
                      isFeatured
                        ? "bg-white/8 text-emerald-300"
                        : "bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {quota}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? "text-emerald-400" : "text-emerald-600"
                          }`}
                        />
                        <span className={isFeatured ? "text-slate-200" : "text-slate-700"}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/${locale}#sandbox`}
                  className={`mt-8 block rounded-2xl px-5 py-3.5 text-center text-xs font-bold transition-all ${
                    isFeatured
                      ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                      : "bg-slate-950 text-white hover:bg-slate-800"
                  }`}
                >
                  {ctaText}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsAndFaq({ dict, locale }: PricingAndMoreProps) {
  const isAr = locale === "ar";
  const { testimonials, faq } = dict.website;
  const [config] = usePlatformConfig();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {config.website.showTestimonialsSection && (
      <section className="overflow-hidden py-20 bg-[#f8faf9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
              {testimonials.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-950">
              {isAr ? config.website.testimonialsTitleAr : config.website.testimonialsTitleEn}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.items.map((item) => (
              <div
                key={item.author}
                className="flex min-w-0 flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Quote className="h-6 w-6 text-emerald-500/60" />
                    <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="text-sm font-bold text-slate-950">{item.author}</div>
                  <div className="text-xs text-slate-500">
                    {item.role} • {item.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {config.website.showFaqSection && (
      <section id="faq" className="overflow-hidden py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
              {faq.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-950">
              {isAr ? config.website.faqTitleAr : config.website.faqTitleEn}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-start text-sm font-bold text-slate-900 sm:gap-4 sm:px-5 cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-emerald-600 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200/60 bg-white px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      )}

      <WebsiteFooter locale={locale} dict={dict} />
    </>
  );
}
