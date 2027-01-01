"use client";
import { useState } from "react";
import s from "./m.module.css";
import { fcfa, Page } from "./ui";

const data = [
  ["CMD-2026-0842", "15 déc.", "Achat", "Coopérative Mbalmayo", "Maïs · 5 sacs", 82500, "En cours"],
  ["CMD-2026-0819", "10 déc.", "Vente", "Éts Agro-Distribution Douala", "Cacao · 80 kg", 152000, "Clôturée"],
  ["CMD-2026-0796", "02 déc.", "Achat", "Ferme du Mefou", "Manioc · 4 lots", 32000, "Clôturée"],
  ["CMD-2026-0751", "23 nov.", "Vente", "Les Jardins de Nkol", "Plantain · 10 régimes", 45000, "Clôturée"],
  ["CMD-2026-0730", "16 nov.", "Achat", "GIC Vallée du Nyong", "Riz · 4 sacs", 57000, "Annulée"],
] as const;

export function Transactions() {
  const [type, setType] = useState("Tous");
  const [mot, setMot] = useState("");
  const lignes = data.filter((l) => (type === "Tous" || l[2] === type) && l.join(" ").toLowerCase().includes(mot.toLowerCase()));
  const exporter = () => {
    const csv = [["Réf", "Date", "Type", "Contrepartie", "Produit", "Montant", "Statut"], ...lignes].map((l) => l.join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    a.download = "transactions.csv";
    a.click();
  };
  return (
    <Page>
      <h1>Historique des transactions</h1>
      <div className={s.grid}>
        {[["Volume total (2026)", "1 420 000 FCFA"], ["Commandes clôturées", "18"], ["En cours / Séquestre", "82 500 FCFA"]].map(([t, v]) => (
          <div key={t} className={s.box}>{t}<div className={s.big}>{v}</div></div>
        ))}
      </div>
      <div className={s.row}>
        <input className={s.input} placeholder="N° commande, produit, contrepartie" value={mot} onChange={(e) => setMot(e.target.value)} />
        {["Tous", "Achat", "Vente"].map((t) => <button key={t} className={t === type ? s.btn : s.alt} onClick={() => setType(t)}>{t}</button>)}
        <button className={s.alt} onClick={exporter}>↓ Exporter CSV</button>
      </div>
      <div className={`${s.box} ${s.scroll}`}>
        <table className={s.table}>
          <thead><tr>{["Réf.", "Date", "Type", "Contrepartie", "Produit & Qté", "Montant", "Statut"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{lignes.map((l) => <tr key={l[0]}>{l.map((c, i) => <td key={i}>{typeof c === "number" ? fcfa(c) : c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </Page>
  );
}
