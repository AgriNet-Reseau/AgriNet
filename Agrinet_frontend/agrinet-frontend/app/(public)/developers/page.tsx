import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";

/**
 * Portail développeurs AgriNet (obligatoire, binôme A). Page serveur sans JavaScript propre :
 * elle doit rester légère pour les connexions lentes (cible < 200 KB).
 */
const PREMIER_APPEL = `GET /api/agrinet/...
X-Client-Id: <votre clientId>
Authorization: Bearer <jeton OneID de la personne>`;

const SECTIONS = ["apis", "acces", "premierAppel", "contact"] as const;

export default async function DevelopersPage() {
  const t = await getTranslations("Developers");
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{t("eyebrow")}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">{t("title")}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t("intro")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button size="lg" disabled>{t("inscription")}</Button>
        <Button size="lg" variant="outline" disabled>{t("connexion")}</Button>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{t("indisponible")}</p>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {SECTIONS.map((key) => (
          <section key={key}>
            <h2 className="text-xl font-semibold">{t(`${key}.title`)}</h2>
            <p className="mt-2 text-muted-foreground">{t(`${key}.description`)}</p>
            {key === "premierAppel" && (
              <pre className="mt-3 overflow-x-auto rounded-md bg-muted p-4 text-sm">{PREMIER_APPEL}</pre>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
