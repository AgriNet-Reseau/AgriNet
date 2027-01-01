"use client";
import Link from "next/link";
import { useState } from "react";
import s from "./Paiement.module.css";
import c from "./Suivi.module.css";

const etapes = [
  ["Commande validée", "15 déc. · 14:04"],
  ["Paiement sécurisé", "15 déc. · 14:06"],
  ["Prête au retrait", "Étape actuelle"],
  ["Retrait confirmé", "À venir"],
  ["Fonds libérés", "À venir"],
];

export function Suivi() {
  const [confirme, setConfirme] = useState(false);
  const [litige, setLitige] = useState(false);
  const fait = confirme ? 5 : 2;

  return (
    <div className={s.ecran}>
      <header className={s.nav}>
        <span className={s.logo}>🍃 AgriNet</span>
        <b>Mes commandes</b>
        <Link className={s.annuler} href="/transactions">🛒 Mon compte</Link>
      </header>
      <main className={s.contenu}>
        <div className={s.gauche}>
          <p>Mes commandes › Suivi de commande</p>
          <section className={s.carte}>
            <p className={s.sur}>SUIVI DE COMMANDE</p>
            <h1>#CMD-2026-0842</h1>
            <div className={c.entete}>
              <span>Date<br /><b>15 Déc. 2026</b></span>
              <span>Contrepartie<br /><b>Coopérative Agricole de Mbalmayo</b></span>
              <span>Total<br /><b>82 500 FCFA (Séquestre {confirme ? "libéré" : "actif"})</b></span>
            </div>
          </section>
          <section className={s.carte}>
            <h2>Avancement de la commande</h2>
            <div className={c.etapes}>
              {etapes.map(([nom, date], i) => (
                <div key={nom}>
                  <span className={i <= fait ? c.ok : c.rond}>{i < fait ? "✓" : i + 1}</span>
                  <b>{nom}</b>
                  <p>{confirme && i > 1 ? "Terminé" : date}</p>
                </div>
              ))}
            </div>
          </section>
          <div className={s.colonnes}>
            <section className={`${s.carte} ${s.gauche}`}>
              <h2>Action requise & détails</h2>
              <div className={c.zone}>
                <b>{litige ? "Litige signalé" : confirme ? "Retrait confirmé" : "Votre lot est prêt au point de retrait"}</b>
                <p>Votre lot est prêt au point de retrait (Magasin Coopérative Mbalmayo). Vérifiez la marchandise avant de confirmer.</p>
                {!confirme && !litige && (
                  <div className={c.boutons}>
                    <button className={c.plein} onClick={() => setConfirme(true)}>✓ Confirmer le retrait et libérer le paiement</button>
                    <button className={c.contour} onClick={() => setLitige(true)}>Signaler un litige</button>
                  </div>
                )}
              </div>
              <h2>Articles commandés</h2>
              <div className={c.defile}>
                <table>
                  <thead><tr><th>Produit</th><th>Quantité</th><th>Prix unitaire</th><th>Montant</th></tr></thead>
                  <tbody><tr><td><b>Maïs jaune séché — Sac 50 kg</b></td><td>5 sacs</td><td>16 500 FCFA</td><td>82 500 FCFA</td></tr></tbody>
                </table>
              </div>
              <hr className={s.trait} />
              <div className={`${s.ligne} ${s.total}`}>Total payé sous séquestre <b>82 500 FCFA</b></div>
            </section>
            <aside className={`${s.carte} ${s.droite}`}>
              <h2>Fil d’échanges lié à la commande</h2>
              <b>Coopérative Agricole de Mbalmayo</b>
              <p>Votre lot est disponible au magasin de la coopérative. Le retrait est possible de 8 h à 16 h. Présentez le code ci-dessous.</p>
              <div className={`${c.zone} ${s.ligne}`}>Code de retrait à usage unique <h2>4829</h2></div>
              <Link className={c.contour} href="/messages/1">Écrire un message</Link>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
