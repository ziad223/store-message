import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cairo, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { getDirection, isLocale, LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const fontArabic = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-ar",
  display: "swap",
});

const fontEnglish = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-en",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#059669",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://storemessage.net";

  return {
    metadataBase: new URL(siteUrl),
    applicationName: "Store Message",
    title: {
      default: dict.meta.siteTitle,
      template: "%s | Store Message",
    },
    description: dict.meta.siteDescription,
    keywords:
      locale === "ar"
        ? [
            "WhatsApp Business API",
            "واتساب أعمال API",
            "Store Message",
            "ستور مسج",
            "شات بوت واتساب",
            "صندوق وارد مشترك",
            "ربط سلة وزد بالواتساب",
            "حملات واتساب التسويقية",
          ]
        : [
            "WhatsApp Business API",
            "Store Message",
            "Meta Cloud API",
            "Shared Team Inbox",
            "WhatsApp Chatbot Builder",
            "WhatsApp Broadcast Campaigns",
            "Salla Zid Shopify WhatsApp Integration",
          ],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: "/ar",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      url: `/${locale}`,
      siteName: "Store Message",
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      images: [
        {
          url: "/images/hero-platform.jpg",
          width: 1280,
          height: 720,
          alt: dict.meta.siteTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      images: ["/images/hero-platform.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const dir = getDirection(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fontArabic.variable} ${fontEnglish.variable} ${fontMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col overflow-x-clip font-sans selection:bg-emerald-500/20 selection:text-emerald-900"
      >
        {children}
      </body>
    </html>
  );
}
