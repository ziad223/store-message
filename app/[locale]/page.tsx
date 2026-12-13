import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { WebsiteNavbar } from "@/components/website/navbar";
import { WebsiteHero } from "@/components/website/hero";
import { CapabilitiesShowcase } from "@/components/website/capabilities-showcase";
import {
  ComparisonSection,
  HowItWorksSection,
  IntegrationsSection,
  LiveExamplesSection,
} from "@/components/website/sections-extra";
import { SandboxConfigurator } from "@/components/website/sandbox-configurator";
import {
  PricingSection,
  TestimonialsAndFaq,
} from "@/components/website/pricing-testimonials-faq";
import {
  SecurityAndFinalCta,
  WorkspaceShowcaseSection,
} from "@/components/website/workspace-showcase";
import { FloatingAssistant } from "@/components/website/floating-assistant";
import { PromoBanner } from "@/components/website/promo-banner";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Store Message",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: locale,
    description: dict.meta.siteDescription,
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "149",
      highPrice: "1299",
      priceCurrency: "SAR",
    },
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f8faf9] text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WebsiteNavbar locale={locale} dict={dict} />
      <PromoBanner locale={locale} />
      <main>
        <WebsiteHero locale={locale} dict={dict} />
        <CapabilitiesShowcase locale={locale} dict={dict} />
        <WorkspaceShowcaseSection locale={locale} />
        <LiveExamplesSection locale={locale} dict={dict} />
        <HowItWorksSection locale={locale} dict={dict} />
        <IntegrationsSection locale={locale} dict={dict} />
        <ComparisonSection locale={locale} dict={dict} />
        <SandboxConfigurator locale={locale} dict={dict} />
        <PricingSection locale={locale} dict={dict} />
        <SecurityAndFinalCta locale={locale} />
        <TestimonialsAndFaq locale={locale} dict={dict} />
      </main>
      <FloatingAssistant locale={locale} />
    </div>
  );
}
