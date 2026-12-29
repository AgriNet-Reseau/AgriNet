import Link from "next/link";
import { BookOpen, ShoppingBasket, Sprout } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const PARCOURS = [
  { key: "seFormer", href: "/se-former", Icon: BookOpen },
  { key: "acheter", href: "/acheter", Icon: ShoppingBasket },
  { key: "cultiver", href: "/cultiver", Icon: Sprout }
] as const;

export default async function HomePage() {
  const t = await getTranslations("Home");
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">{t("eyebrow")}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t("subtitle")}</p>
      </section>
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {PARCOURS.map(({ key, href, Icon }) => (
          <Card key={key}>
            <CardHeader>
              <Icon className="size-8 text-primary" aria-hidden />
              <CardTitle className="mt-2 text-xl">{t(`parcours.${key}.title`)}</CardTitle>
              <CardDescription>{t(`parcours.${key}.description`)}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1" />
            <CardFooter>
              <Button asChild variant="outline">
                <Link href={href}>{t("decouvrir")}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </section>
    </div>
  );
}
