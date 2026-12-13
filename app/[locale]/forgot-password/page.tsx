import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { ForgotPasswordClient } from "@/components/website/forgot-password-client";

export default async function ForgotPasswordPage({
  params,
}: PageProps<"/[locale]/forgot-password">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ForgotPasswordClient locale={locale} />;
}
