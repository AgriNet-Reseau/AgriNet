import Link from "next/link";
import s from "./m.module.css";

export const fcfa = (n: number) => n.toLocaleString("fr-FR") + " FCFA";

// En-tête et fond communs à tous les écrans
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <b>AgriNet</b>
        <Link href="/offres">Marketplace</Link>
        <Link href="/mes-offres">Mes offres</Link>
        <Link href="/messages/1">Messages</Link>
        <Link href="/transactions">Transactions</Link>
      </header>
      <main className={s.main}>{children}</main>
    </div>
  );
}
