import Link from "next/link";
import { Sprout } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { LocaleSwitcher } from "./LocaleSwitcher";

/**
 * Barre du haut commune.
 *
 * Emplacement du lanceur d'applications Yowyob (@yowyob/app-launcher) : il s'installe depuis git,
 * ce que l'image Docker générée (node:26-alpine, sans git) ne sait pas faire. À brancher ici, avec
 * kernelBaseUrl="/api/kernel" (le navigateur passe par le BFF), une fois ce point réglé.
 */
export async function TopBar() {
  const t = await getTranslations("Nav");
  return (
    <header className="border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-primary">
          <Sprout className="size-5" aria-hidden />
          AgriNet
        </Link>
        <nav className="hidden gap-4 text-sm md:flex">
          <Link href="/se-former" className="hover:text-primary">{t("seFormer")}</Link>
          <Link href="/acheter" className="hover:text-primary">{t("acheter")}</Link>
          <Link href="/cultiver" className="hover:text-primary">{t("cultiver")}</Link>
          <Link href="/developers" className="hover:text-primary">{t("developers")}</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <LocaleSwitcher />
          <Button asChild size="sm">
            <Link href="/connexion">{t("connexion")}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
