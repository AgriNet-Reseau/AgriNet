export const categories = ["Céréales", "Tubercules", "Fruits", "Légumes", "Cultures de rente", "Élevage"] as const;
export type Categorie = (typeof categories)[number];

export type Offre = {
  id: string;
  titre: string;
  categorie: Categorie;
  vendeur: string;
  note: number;
  prix: number; // en FCFA
  unite: string;
  distanceKm: number;
  image?: string; // ex. "/offres/mais.jpg", fichier placé dans public/offres/
};
