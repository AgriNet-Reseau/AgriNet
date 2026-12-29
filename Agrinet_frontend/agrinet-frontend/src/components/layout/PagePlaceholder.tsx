import { getTranslations } from "next-intl/server";

/** Page d'attente d'une route réservée : le binôme responsable la remplace par sa fonctionnalité. */
export async function PagePlaceholder({ title, binome }: { title: string; binome: string }) {
  const t = await getTranslations("Placeholder");
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-4 text-muted-foreground">{t("enConstruction")}</p>
      <p className="mt-1 text-sm text-muted-foreground">{t("responsable", { binome })}</p>
    </section>
  );
}
