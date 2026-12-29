import { ExternalLink, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

/** Les écrans de sécurité du compte existent déjà sur Mon compte Yowyob : on y renvoie, sans les refaire. */
const MON_COMPTE_URL = "https://auth.yowyob.com/compte";

export default async function EspacePage() {
  const t = await getTranslations("Espace");
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
      <p className="mt-2 text-muted-foreground">{t("description")}</p>
      <Card className="mt-8 max-w-xl">
        <CardHeader>
          <ShieldCheck className="size-6 text-primary" aria-hidden />
          <CardTitle className="mt-2">{t("securite")}</CardTitle>
          <CardDescription>{t("securiteAide")}</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button asChild variant="outline">
            <a href={MON_COMPTE_URL} target="_blank" rel="noopener noreferrer">
              {t("securite")}
              <ExternalLink aria-hidden />
            </a>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
