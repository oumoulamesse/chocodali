// Structure produit : { id, nom, categorie, description, image, saison }
// categorie: "tartelettes" | "entremets" | "macarons" | "pound-cakes" | "tiramisus"
// saison: null | "saint-valentin" | "noel" | "paques"

export const categories = [
  { slug: "tartelettes", label: "Tartelettes" },
  { slug: "entremets", label: "Entremets" },
  { slug: "macarons", label: "Macarons" },
  { slug: "pound-cakes", label: "Pound cakes" },
  { slug: "tiramisus", label: "Tiramisus" },
  { slug: "buches", label: "Bûches de Noël" },
];

export const products = [
  {
    id: "dome-mangue",
    nom: "Dôme Mangue",
    categorie: "entremets",
    description: "Dôme glacé mangue, chantilly vanille, dés de mangue, feuille d'or et pétales de bleuet.",
    image: "/creations/dome-mangue.jpg",
    saison: null,
  },
  {
    id: "tiramisu-cafe",
    nom: "Tiramisu Café",
    categorie: "tiramisus",
    description: "Biscuit imbibé de café, crème mascarpone, cacao et grain de café.",
    image: "/creations/tiramisu-cafe.jpg",
    saison: null,
  },
  {
    id: "tiramisu-boudoirs",
    nom: "Tiramisu Boudoirs",
    categorie: "tiramisus",
    description: "Boudoirs, crème mascarpone dressée, cacao et volute de chocolat.",
    image: "/creations/tiramisu-boudoirs.jpg",
    saison: null,
  },
  {
    id: "tartelette-bissap",
    nom: "Tartelette Bissap",
    categorie: "tartelettes",
    description: "Sablé cacao, crémeux hibiscus, éclats de gingembre confit.",
    image: "https://images.pexels.com/photos/32733935/pexels-photo-32733935.jpeg?auto=compress&cs=tinysrgb&w=800",
    saison: null,
  },
  {
    id: "entremets-baobab",
    nom: "Entremets Baobab",
    categorie: "entremets",
    description: "Mousse chocolat au lait, cœur pain de singe, biscuit noisette.",
    image: "https://images.pexels.com/photos/6378950/pexels-photo-6378950.jpeg?auto=compress&cs=tinysrgb&w=800",
    saison: null,
  },
  {
    id: "coffret-macarons",
    nom: "Coffret Macarons",
    categorie: "macarons",
    description: "Assortiment café touba, caramel, dibi épicé.",
    image: "https://images.pexels.com/photos/32609373/pexels-photo-32609373.jpeg?auto=compress&cs=tinysrgb&w=800",
    saison: null,
  },
];

export function productsByCategory(slug) {
  return products.filter((p) => p.categorie === slug);
}

export function seasonalProducts(saison) {
  return products.filter((p) => p.saison === saison);
}
