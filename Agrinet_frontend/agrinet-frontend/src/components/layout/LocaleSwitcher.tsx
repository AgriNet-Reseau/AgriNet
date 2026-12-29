import { getLocale, getTranslations } from "next-intl/server";
import { setLocale } from "@/i18n/actions";
import { locales } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * Sélecteur de langue rendu côté serveur : un formulaire par langue, qui appelle une action serveur.
 * Pas de JavaScript propre au navigateur, pour garder les pages sous la cible de 200 KB.
 */
export async function LocaleSwitcher() {
  const t = await getTranslations("Nav");
  const current = await getLocale();
  return (
    <div role="group" aria-label={t("langue")} className="flex items-center gap-1 text-sm">
      {locales.map((l) => (
        <form key={l} action={setLocale.bind(null, l)}>
          <button
            type="submit"
            aria-pressed={l === current}
            className={cn(
              "rounded px-2 py-1 uppercase",
              l === current ? "bg-secondary font-semibold" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {l}
          </button>
        </form>
      ))}
    </div>
  );
}
