"use client";
import Link from "next/link";
import { useState } from "react";
import s from "./m.module.css";
import { offres } from "./mocks";
import { fcfa, Page } from "./ui";

export function Messages({ id }: { id: string }) {
  const o = offres.find((x) => x.id === id) ?? offres[0];
  const [texte, setTexte] = useState("");
  const [envoyes, setEnvoyes] = useState<string[]>([]);
  const envoyer = (t: string) => {
    if (t.trim()) setEnvoyes([...envoyes, t]);
    setTexte("");
  };
  return (
    <Page>
      <div className={s.cols}>
        <aside className={s.box}>
          <h2>Conversations</h2>
          {offres.slice(0, 4).map((x) => (
            <p key={x.id}><Link href={`/messages/${x.id}`}>{x.vendeur}</Link><br /><span className={s.tag}>{x.titre}</span></p>
          ))}
        </aside>
        <section className={s.large}>
          <div className={s.box}><h2>{o.vendeur}</h2>Négociation · {o.titre}</div>
          <div className={s.msg}>Bonjour, votre produit est-il disponible en gros ? Nous cherchons 10 unités.</div>
          <div className={s.moi}>Bonjour ! Oui, le stock est disponible.</div>
          <div className={s.box}>
            <span className={s.tag}>Proposition de prix</span>
            <h2>10 × {fcfa(o.prix - 700)} = {fcfa((o.prix - 700) * 10)}</h2>
            <Link className={s.btn} href={`/commandes/${o.id}/paiement?q=10`}>✓ Accepter l’offre</Link>
          </div>
          {envoyes.map((m, i) => <div key={i} className={s.moi}>{m}</div>)}
          <div className={s.row}>
            <input className={s.input} value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Écrire un message…" />
            <button className={s.gold} disabled={!Number(texte)} onClick={() => envoyer(`Je propose ${fcfa(Number(texte))}`)}>Proposer un prix</button>
            <button className={s.btn} onClick={() => envoyer(texte)}>Envoyer</button>
          </div>
        </section>
        <aside className={s.box}>
          <h2>Offre négociée</h2>
          <div className={s.photo} />
          <p>{o.titre}</p>
          <p>Prix initial : {fcfa(o.prix)}</p>
          <Link className={`${s.btn} ${s.full}`} href={`/commandes/${o.id}/paiement`}>Transformer en commande</Link>
        </aside>
      </div>
    </Page>
  );
}
