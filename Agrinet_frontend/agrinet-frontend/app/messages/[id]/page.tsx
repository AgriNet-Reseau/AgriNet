import { Messages } from "@/features/marketplace/Messages";

export default async function P({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Messages id={id} />;
}
