"use client";

import { useState } from "react";
import styles from "./Catalogue.module.css";
import { offres } from "./mocks";
import { OffreCard } from "./OffreCard";
import { Page } from "./ui";
import { categories, type Categorie } from "./types";

export function Catalogue() {
  const [categorie, setCategorie] = useState<Categorie | null>(null);
  const [recherche, setRecherche] = useState("");

  const visibles = offres.filter(
    (o) =>
      (!categorie || o.categorie === categorie) &&
      o.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <Page>
     <div style={{ background: "#f4f7f5" }}>
      <div className={styles.contenu}>
        <h1>Marketplace</h1>
        <p>Achetez directement auprès de producteurs vérifiés.</p>
        <input
          type="search"
          className={styles.recherche}
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher un produit (cacao, maïs…)"
          aria-label="Rechercher un produit"
        />
        <div className={styles.categories}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategorie(categorie === c ? null : c)}
              aria-pressed={categorie === c}
              className={categorie === c ? styles.active : styles.categorie}
            >
              {c}
            </button>
          ))}
        </div>
        <p>{visibles.length} offre(s) trouvée(s)</p>
        {visibles.length === 0 ? (
          <p>Aucune offre. Essayez un autre mot ou une autre catégorie.</p>
        ) : (
          <div className={styles.grille}>
            {visibles.map((o) => (
              <OffreCard key={o.id} offre={o} />
            ))}
          </div>
        )}
      </div>
     </div>
    </Page>
  );
}
