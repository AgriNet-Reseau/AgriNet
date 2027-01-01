"use client";
import Link from "next/link";
import { useState } from "react";
import s from "./m.module.css";
import { offres } from "./mocks";
import { fcfa, Page } from "./ui";

export function Detail({ id }: { id: string }) {
  const o = offres.find((x) => x.id === id) ?? offres[0];
  const [q, setQ] = useState(5);
  return (
    <Page>
      <div className={s.cols}>
        <div className={s.large}><div className={s.photo} style={{ height: 380 }} /></div>
        <div className={s.box}>
          <p>Marketplace › {o.categorie}</p>
          <span className={s.tag}>En stock (40 disponibles)</span>
          <h1>{o.titre}</h1>
          <p>{o.vendeur} · ★ {o.note} (24 avis)</p>
          <div className={s.big}>{fcfa(o.prix)} / {o.unite}</div>
          <div className={s.row} style={{ justifyContent: "flex-start" }}>
            Quantité
            <button className={s.alt} onClick={() => setQ(Math.max(1, q - 1))}>−</button>
            <b>{q}</b>
            <button className={s.alt} onClick={() => setQ(Math.min(40, q + 1))}>+</button>
          </div>
          <div className={s.row}>
            <Link className={s.btn} href={`/commandes/${o.id}/paiement?q=${q}`}>Commander maintenant</Link>
            <Link className={s.gold} href={`/messages/${o.id}`}>Négocier le prix</Link>
          </div>
          <p className={s.tag}>Paiement protégé par séquestre jusqu’à la confirmation du retrait.</p>
        </div>
      </div>
      <h2>Offres similaires</h2>
      <div className={s.grid}>
        {offres.filter((x) => x.id !== o.id).slice(0, 4).map((x) => (
          <Link key={x.id} className={s.box} href={`/offres/${x.id}`}>{x.titre}<br /><b>{fcfa(x.prix)}</b></Link>
        ))}
      </div>
    </Page>
  );
}
