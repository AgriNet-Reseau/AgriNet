"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import s from "./Paiement.module.css";
import { offres } from "./mocks";
import { fcfa } from "./ui";

// Paiement SIMULÉ : aucune demande réelle, aucun débit
export function Paiement({ id, quantite }: { id: string; quantite: number }) {
  const o = offres.find((x) => x.id === id) ?? offres[0];
  const [etape, setEtape] = useState<"choix" | "telephone" | "verification">("choix");
  const [mode, setMode] = useState("Orange Money");
  const [numero, setNumero] = useState("");
  const [livraison, setLivraison] = useState(false);
  const [q, setQ] = useState(quantite);
  const [temps, setTemps] = useState(30);
  const total = o.prix * q + (livraison ? 5000 : 0);
  const mobile = mode !== "Virement / Espèces au retrait";

  useEffect(() => {
    if (etape !== "telephone" || temps === 0) return;
    const t = setTimeout(() => setTemps(temps - 1), 1000);
    return () => clearTimeout(t);
  }, [etape, temps]);

  const titre = etape === "choix" ? "Paiement & retrait" : etape === "telephone" ? "Validez sur votre téléphone" : "Paiement en cours de vérification";
  const option = (actif: boolean, choisir: () => void, texte: string, badge?: React.ReactNode) => (
    <label key={texte} className={actif ? s.choisie : s.option}>
      <input type="radio" checked={actif} onChange={choisir} /> {badge} {texte}
    </label>
  );

  return (
    <div className={s.ecran}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" precedence="default" />
      <header className={s.nav}>
        <span className={s.logo}>🍃 AgriNet</span>
        <div className={s.groupe}>
          <span className={s.fait}>✓ 1. Récapitulatif offre</span>
          <span className={s.actif}>2. Paiement & Retrait</span>
          <span className={s.pas}>3. Confirmation</span>
        </div>
        <div className={s.groupe}>
          <span className={s.puce}>FR | EN</span>
          <span className={s.role}>Rôle actif : Acheteur ⌄</span>
          <span>🛡 Paiement sécurisé</span>
        </div>
      </header>
      <main className={s.contenu}>
        <p className={s.sur}>COMMANDE SÉCURISÉE</p>
        <h1>{titre}</h1>
        <p className={s.sous}>{etape === "choix" ? "Vérifiez votre récapitulatif avant de confirmer la commande." : "Démonstration : aucune demande réelle et aucun débit."}</p>
        <div className={s.colonnes}>
          <div className={s.gauche}>
            {etape === "choix" && (
              <>
                <section className={s.carte}>
                  <h2>1. Mode de paiement</h2>
                  {option(mode === "Orange Money", () => setMode("Orange Money"), "Orange Money", <span className={s.om}>OM</span>)}
                  {mobile && (
                    <label className={s.champ}>
                      Numéro {mode}
                      <input inputMode="tel" placeholder="+237 6 9X XX XX XX" value={numero} onChange={(e) => setNumero(e.target.value)} />
                    </label>
                  )}
                  {option(mode === "MTN Mobile Money", () => setMode("MTN Mobile Money"), "MTN Mobile Money", <span className={s.mtn}>MTN</span>)}
                  {option(!mobile, () => setMode("Virement / Espèces au retrait"), "Virement bancaire / Espèces au retrait")}
                </section>
                <section className={s.carte}>
                  <h2>2. Modalité de retrait</h2>
                  {option(!livraison, () => setLivraison(false), "Retrait bord champ / point relais (Gratuit)")}
                  {option(livraison, () => setLivraison(true), "Livraison transporteur partenaire (+5 000 FCFA)")}
                </section>
                <section className={s.carte}>
                  <h2>3. Validation</h2>
                  <button className={s.bouton} disabled={mobile && numero.replace(/\D/g, "").length < 9} onClick={() => setEtape(mobile ? "telephone" : "verification")}>
                    Confirmer et payer {fcfa(total)}
                  </button>
                  <Link className={s.annuler} href={`/offres/${o.id}`}>Annuler la commande</Link>
                </section>
              </>
            )}
            {etape === "telephone" && (
              <section className={s.carte}>
                <b>Notification USSD · Temps restant 00:{String(temps).padStart(2, "0")}</b>
                <p>La demande {mode} a été envoyée au {numero}.</p>
                <ol>
                  <li>Ouvrez la demande affichée sur votre téléphone.</li>
                  <li>Vérifiez le montant, puis entrez votre code secret dans la fenêtre de l’opérateur.</li>
                  <li>Revenez ici sans repayer.</li>
                </ol>
                <button className={s.bouton} onClick={() => setEtape("verification")}>J’ai validé sur mon téléphone</button>
                <p>Ne communiquez jamais votre code secret à AgriNet.</p>
              </section>
            )}
            {etape === "verification" && (
              <section className={s.carte}>
                <h2>Ne payez pas de nouveau</h2>
                <p>Même si le réseau coupe, cette demande reste associée à votre commande.</p>
                <Link className={s.bouton} href={`/commandes/${o.id}`}>Simuler la confirmation et voir le suivi</Link>
              </section>
            )}
          </div>
          <aside className={s.droite}>
            <section className={s.carte}>
              <h2>Récapitulatif de commande</h2>
              <div className={s.article}>
                <div className={s.photo} />
                <div><b>{o.titre}</b><p>{o.vendeur}</p></div>
              </div>
              <div className={s.ligne}>
                Quantité
                <span className={s.compteur}>
                  <button disabled={etape !== "choix"} onClick={() => setQ(Math.max(1, q - 1))}>−</button>
                  <b>{q}</b>
                  <button disabled={etape !== "choix"} onClick={() => setQ(q + 1)}>+</button>
                </span>
              </div>
              <hr className={s.trait} />
              <div className={s.ligne}>Prix unitaire <b>{fcfa(o.prix)}</b></div>
              <div className={s.ligne}>Sous-total <b>{fcfa(o.prix * q)}</b></div>
              {livraison && <div className={s.ligne}>Livraison <b>{fcfa(5000)}</b></div>}
              <div className={s.ligne}>Service de séquestre <b>0 FCFA</b></div>
              <hr className={s.trait} />
              <div className={`${s.ligne} ${s.total}`}>Total <b>{fcfa(total)}</b></div>
            </section>
            <section className={s.protege}>
              <b>🛡 Paiement protégé</b>
              <p>Les fonds sont bloqués sur compte séquestre et versés au producteur uniquement après confirmation de votre retrait.</p>
              <p>Validez sur votre téléphone. Si la confirmation tarde, vérifiez le statut sans payer de nouveau.</p>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
