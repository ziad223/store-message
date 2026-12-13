import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { LoginClient } from "@/components/website/login-client";

export default async function LoginPage({ params }: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LoginClient locale={locale} />;
}
