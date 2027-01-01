"use client";
import { useState } from "react";
import s from "./m.module.css";
import { offres } from "./mocks";
import { fcfa, Page } from "./ui";

export function MesOffres() {
  const [enLigne, setEnLigne] = useState<string[]>(["1", "2", "3", "6"]);
  const [filtre, setFiltre] = useState("Toutes");
  const liste = offres.filter((o) => filtre === "Toutes" || (filtre === "Publiées") === enLigne.includes(o.id));
  const basculer = (id: string) =>
    setEnLigne(enLigne.includes(id) ? enLigne.filter((x) => x !== id) : [...enLigne, id]);
  return (
    <Page>
      <h1>Mes offres sur la Marketplace</h1>
      <p>Modifiez vos annonces, surveillez vos stocks et suivez les négociations.</p>
      <div className={s.row} style={{ justifyContent: "flex-start" }}>
        {["Toutes", "Publiées", "Suspendues"].map((f) => (
          <button key={f} className={f === filtre ? s.btn : s.alt} onClick={() => setFiltre(f)}>{f}</button>
        ))}
      </div>
      <div className={s.grid}>
        {liste.map((o) => (
          <div key={o.id} className={s.box}>
            <div className={s.photo} />
            <h2>{o.titre}</h2>
            <div className={s.big}>{fcfa(o.prix)}</div>
            <progress value={40} max={60} style={{ width: "100%", accentColor: "#1f6b45" }} />
            <label className={s.row}>
              En ligne
              <input type="checkbox" checked={enLigne.includes(o.id)} onChange={() => basculer(o.id)} />
            </label>
          </div>
        ))}
      </div>
    </Page>
  );
}
