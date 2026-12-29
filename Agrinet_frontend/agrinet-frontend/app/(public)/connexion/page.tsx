import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";

/**
 * Pas de compte local (consignes Yowyob) : cette page ne fait que renvoyer vers OneID.
 * Le bouton pointera vers /api/auth/sso/start (route SSO du binôme A) une fois le client
 * confidentiel validé sur DevStarter.
 */
export default async function ConnexionPage() {
  const t = await getTranslations("Connexion");
  return (
    <section className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
      <p className="mt-4 text-muted-foreground">{t("description")}</p>
      <Button size="lg" className="mt-8 w-full" disabled>
        {t("bouton")}
      </Button>
      <p className="mt-3 text-sm text-muted-foreground">{t("indisponible")}</p>
      <p className="mt-6 text-sm text-muted-foreground">{t("inscription")}</p>
    </section>
  );
}
