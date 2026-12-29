import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import "../src/theme/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return { title: t("title"), description: t("description") };
}

/**
 * Les traductions sont rendues côté serveur (getTranslations). Un composant client qui en aurait
 * besoin s'entoure de NextIntlClientProvider avec ses seuls messages, pour garder les pages légères.
 */
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
