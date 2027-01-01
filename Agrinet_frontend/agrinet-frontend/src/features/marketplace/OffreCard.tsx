import Link from "next/link";
import styles from "./Catalogue.module.css";
import type { Offre } from "./types";

export function OffreCard({ offre }: { offre: Offre }) {
  return (
    <article className={styles.carte}>
      <div className={styles.photo}>
        {offre.image && <img src={offre.image} alt={offre.titre} />}
        <span className={styles.distance}>{offre.distanceKm} km</span>
      </div>
      <div className={styles.corps}>
        <p className={styles.type}>{offre.categorie}</p>
        <h2><Link href={`/offres/${offre.id}`}>{offre.titre}</Link></h2>
        <p>★ {offre.note} · {offre.vendeur}</p>
        <p className={styles.prix}>{offre.prix.toLocaleString("fr-FR")} FCFA / {offre.unite}</p>
        <div className={styles.actions}>
          <Link href={`/messages/${offre.id}`}>Négocier</Link>
          <Link href={`/commandes/${offre.id}/paiement`}>Commander</Link>
        </div>
      </div>
    </article>
  );
}
