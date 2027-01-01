import type { Offre } from "./types";

// Fausses données reprises de la maquette, à remplacer plus tard par l'API
export const offres: Offre[] = [
  { id: "1", titre: "Maïs jaune séché — Sac 50 kg", categorie: "Céréales", vendeur: "Coopérative Mbalmayo", note: 4.8, prix: 16500, unite: "sac", distanceKm: 12 },
  { id: "2", titre: "Cacao marchand fermenté", categorie: "Cultures de rente", vendeur: "Union des Cacaoculteurs", note: 4.8, prix: 1900, unite: "kg", distanceKm: 18 },
  { id: "3", titre: "Manioc frais — Lot 20 kg", categorie: "Tubercules", vendeur: "Ferme du Mefou", note: 4.8, prix: 8000, unite: "lot", distanceKm: 23 },
  { id: "4", titre: "Banane plantain — Régime", categorie: "Fruits", vendeur: "GIC Vallée du Nyong", note: 4.8, prix: 4500, unite: "régime", distanceKm: 32 },
  { id: "5", titre: "Tomates Roma — Caisse 10 kg", categorie: "Légumes", vendeur: "Les Jardins de Nkol", note: 4.8, prix: 6500, unite: "caisse", distanceKm: 29 },
  { id: "6", titre: "Œufs frais — Plateau de 30", categorie: "Élevage", vendeur: "Ferme Avicole de Lekié", note: 4.8, prix: 3200, unite: "plateau", distanceKm: 44 },
];
