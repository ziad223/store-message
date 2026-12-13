import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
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
    title: locale === "ar" ? "سياسة الخصوصية | Store Message" : "Privacy Policy | Store Message",
    description:
      locale === "ar"
        ? "سياسة الخصوصية وحماية البيانات لمنصة Store Message لخدمات WhatsApp Business API."
        : "Privacy Policy and Meta Cloud API data protection commitments for Store Message.",
  };
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const isAr = locale === "ar";

  const sections = isAr
    ? [
        {
          title: "1. البيانات التي نجمعها ونعالجها",
          body: "تقوم منصة Store Message بمعالجة بيانات حساب التاجر (الاسم، البريد الإلكتروني، بيانات المتجر، ومعرّفات حساب Meta Business API) بالإضافة إلى سجلات المحادثات وقوالب الرسائل التي يرسلها أو يستقبلها المتجر عبر قنواته الرسمية فقط بغرض تقديم الخدمة.",
        },
        {
          title: "2. التوافق مع نظام حماية البيانات الشخصية (PDPL) و Meta",
          body: "نلتزم التزاماً كاملاً بنظام حماية البيانات الشخصية في المملكة العربية السعودية ومعايير الخصوصية المعتمدة من شركة Meta لمنصة WhatsApp Business Cloud API. لا يتم بيع أو مشاركة أرقام عملائك أو محتوى محادثاتهم مع أي أطراف تسويقية خارجية.",
        },
        {
          title: "3. التشفير وأمن المعلومات",
          body: "جميع الاتصالات بين متجرك وخوادم Store Message وبوابات Meta مشفّرة ببروتوكول TLS 1.3، كما تُوقّع جميع أحداث Webhooks برأس أمان HMAC-SHA256، وتُحفظ مفاتيح الربط والبيانات الحساسة بتشفير AES-256.",
        },
        {
          title: "4. الاحتفاظ بالبيانات وحقوق المستخدم",
          body: "يحتفظ التاجر بالملكية الكاملة لبيانات عملائه وقوائم جهات الاتصال، ويمكنه تصديرها بصيغة CSV أو طلب حذف مساحة العمل وسجلاتها نهائياً في أي وقت عبر التواصل مع فريق الدعم على support@storemessage.net.",
        },
      ]
    : [
        {
          title: "1. Information We Collect & Process",
          body: "Store Message processes merchant account information (name, work email, storefront identifiers, and Meta Business API credentials) as well as message logs and templates dispatched or received strictly to operate your WhatsApp Business workspace.",
        },
        {
          title: "2. PDPL, GDPR & Meta Cloud API Compliance",
          body: "We adhere strictly to the Saudi Personal Data Protection Law (PDPL), GDPR principles, and Meta's WhatsApp Business Data Processing Terms. We never sell, rent, or share your customer phone numbers or message content with third-party advertisers.",
        },
        {
          title: "3. Encryption & Webhook Security",
          body: "All traffic between your storefront, Store Message cloud clusters, and Meta Cloud API is encrypted via TLS 1.3. Outbound webhooks are signed with HMAC-SHA256 signatures, and API credentials are stored using AES-256 encryption at rest.",
        },
        {
          title: "4. Data Retention & Your Rights",
          body: "Merchants retain full ownership of their customer CRM lists and conversation logs. You may export contacts via CSV at any time or request complete workspace deletion by emailing support@storemessage.net.",
        },
      ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#f8faf9] text-slate-950">
      <WebsiteNavbar locale={locale} dict={dict} />

      <main className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{isAr ? "آخر تحديث: ديسمبر 2026" : "Last Updated: December 2026"}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold text-slate-950 sm:text-4xl">
              {isAr ? "سياسة الخصوصية وحماية البيانات" : "Privacy Policy & Data Protection"}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {isAr
                ? "نحرص في Store Message على حماية خصوصية المتاجر والشركات وعملائها وفق أعلى المعايير الأمنية والقانونية."
                : "At Store Message, protecting merchant and end-customer privacy is foundational to our WhatsApp Business API infrastructure."}
            </p>

            <div className="mt-8 space-y-6 border-t border-slate-100 pt-8">
              {sections.map((sec) => (
                <section key={sec.title} className="space-y-2">
                  <h2 className="text-lg font-extrabold text-slate-950">{sec.title}</h2>
                  <p className="text-sm leading-relaxed text-slate-600">{sec.body}</p>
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
