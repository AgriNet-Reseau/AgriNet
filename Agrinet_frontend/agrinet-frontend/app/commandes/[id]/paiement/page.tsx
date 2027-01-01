import { Paiement } from "@/features/marketplace/Paiement";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ q?: string }> };

export default async function P({ params, searchParams }: Props) {
  const { id } = await params;
  const { q } = await searchParams;
  return <Paiement id={id} quantite={Number(q) || 5} />;
}
