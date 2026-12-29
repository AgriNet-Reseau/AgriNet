import { getTranslations } from "next-intl/server";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export default async function Page() {
  const t = await getTranslations("Nav");
  return <PagePlaceholder title={t("seFormer")} binome="Binôme E — contenus, formations, forum" />;
}
