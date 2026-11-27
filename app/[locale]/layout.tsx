import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";

import "../globals.css";
import { PageShell } from "@/src/1-app";
import { routing } from "@/src/i18n/routing";
import { SITE_NAME, SITE_URL } from "@/src/6-shared/config";

const geist = Geist({ variable: "--font-geist", subsets: ["latin", "latin-ext"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin", "latin-ext"] });

const OPEN_GRAPH_LOCALES: Record<string, string> = { sr: "sr_RS", en: "en_US" };

type LocaleParams = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: `%s | ${SITE_NAME}` },
    description: t("description"),
    applicationName: SITE_NAME,
    keywords: t.raw("keywords") as string[],
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(routing.locales.map((code) => [code, `/${code}`])),
    },
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
    openGraph: {
      title: t("title"),
      description: t("description"),
      siteName: SITE_NAME,
      locale: OPEN_GRAPH_LOCALES[locale] ?? OPEN_GRAPH_LOCALES.sr,
      url: `/${locale}`,
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

type LocaleLayoutProps = Readonly<LocaleParams & { children: React.ReactNode }>;

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={[geist.variable, fraunces.variable, "h-full"].join(" ")}>
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider messages={messages}>
          <PageShell>{children}</PageShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
