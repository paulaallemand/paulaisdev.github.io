import HomeExperience from "@/app/home/HomeExperience";
import { locales } from "@/config/i18n";
import type { HomeLocale } from "@/app/home/copy";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const safe: HomeLocale = locale === "en" ? "en" : "pt-BR";
  return <HomeExperience locale={safe} />;
}
