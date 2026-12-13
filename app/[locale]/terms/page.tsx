import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FileCheck2 } from "lucide-react";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { WebsiteNavbar } from "@/components/website/navbar";
import { WebsiteFooter } from "@/components/website/footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title:
      locale === "ar"
        ? "الشروط والأحكام | Store Message"
        : "Terms & Conditions | Store Message",
    description:
      locale === "ar"
        ? "الشروط والأحكام المنظمة لاستخدام منصة Store Message وخدمات WhatsApp Business API."
        : "Terms of Service governing the use of Store Message WhatsApp Business API platform.",
  };
}

export default async function TermsPage({
  params,
}: PageProps<"/[locale]/terms">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const isAr = locale === "ar";

  const clauses = isAr
    ? [
        {
          title: "1. نطاق الخدمة والالتزام بسياسات Meta",
          body: "توفر منصة Store Message أدوات إدارة المحادثات، الحملات التسويقية، والشات بوت عبر WhatsApp Business Cloud API الرسمي. يلتزم المشترك بالامتثال الكامل لسياسات التجارة والمراسلة المعتمدة من شركة Meta.",
        },
        {
          title: "2. الموافقة المسبقة للعملاء (Opt-in) ومنع الإزعاج",
          body: "يتحمل المتجر مسؤولية الحصول على موافقة صريحة من عملائه قبل إرسال الرسائل التسويقية أو حملات البث عبر القوالب المعتمدة، ويُحظر استخدام المنصة في إرسال رسائل عشوائية (Spam) أو محتوى مخالف للأنظمة.",
        },
        {
          title: "3. الاشتراكات، التسعير بالريال السعودي، وضريبة القيمة المضافة",
          body: "تُحتسب جميع باقات الاشتراك الشهرية والسنوية ورصيد محادثات Meta بالريال السعودي (SAR)، وتخضع لضريبة القيمة المضافة المعمول بها في المملكة العربية السعودية (15%) وتُصدر بها فواتير ضريبية إلكترونية.",
        },
        {
          title: "4. مستوى الخدمة (SLA) والدعم الفني",
          body: "تسعى Store Message لضمان جاهزية تشغيلية بنسبة 99.98% لبوابات الإرسال و Webhooks، مع توفير دعم فني مستمر للمشتركين عبر التذاكر والواتساب على مدار الأسبوع.",
        },
      ]
    : [
        {
          title: "1. Scope of Service & Meta Policy Compliance",
          body: "Store Message provides shared team inbox, broadcast campaign, chatbot automation, and API tools powered by the official WhatsApp Business Cloud API. Subscribers agree to comply with all Meta WhatsApp Business and Commerce Policies.",
        },
        {
          title: "2. Customer Opt-In & Anti-Spam Policy",
          body: "Merchants are solely responsible for obtaining clear customer opt-in consent prior to sending marketing broadcasts. Unsolicited bulk messaging (spam) or unlawful content is strictly prohibited and may result in account suspension.",
        },
        {
          title: "3. Subscriptions, SAR Billing & Taxes",
          body: "All subscription tiers and Meta conversation wallet top-ups are billed in Saudi Riyal (SAR) and are subject to applicable Saudi VAT (15%) with automated electronic tax invoices.",
        },
        {
          title: "4. Service Level Agreement (SLA)",
          body: "Store Message targets 99.98% uptime across our regional Cloud API proxies and webhook workers, backed by priority technical support for active merchant workspaces.",
        },
      ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#f8faf9] text-slate-950">
      <WebsiteNavbar locale={locale} dict={dict} />

      <main className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>{isAr ? "اتفاقية الاستخدام — 2026" : "Terms of Service — 2026"}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold text-slate-950 sm:text-4xl">
              {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {isAr
                ? "تحكم هذه الشروط استخدامك لمنصة Store Message وجميع خدمات الربط والرسائل المرتبطة بها."
                : "These Terms & Conditions govern your access to and use of Store Message and its WhatsApp Business API services."}
            </p>

            <div className="mt-8 space-y-6 border-t border-slate-100 pt-8">
              {clauses.map((cl) => (
                <section key={cl.title} className="space-y-2">
                  <h2 className="text-lg font-extrabold text-slate-950">{cl.title}</h2>
                  <p className="text-sm leading-relaxed text-slate-600">{cl.body}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>

      <WebsiteFooter locale={locale} dict={dict} />
    </div>
  );
}
