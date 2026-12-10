import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { categories, products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { saisonActive } from "../data/saison";

export default function Creations() {
  const { categorie } = useParams();
 const valid =
  categories.some((c) => c.slug === categorie) ||
  (saisonActive.actif && categorie === saisonActive.slug);
  const [active, setActive] = useState(valid ? categorie : "tous");

  useEffect(() => {
    setActive(valid ? categorie : "tous");
  }, [categorie, valid]);

  const filtered =
  active === "tous"
    ? products
    : products.filter((p) => p.categorie === active || p.saison === active);

  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <Reveal>
      <div className="text-center mb-14">
        <p className="tracking-label uppercase text-xs text-choco-caramel mb-3">Le catalogue</p>
        <h1 className="font-display text-4xl md:text-6xl">Nos créations</h1>
      </div>
      </Reveal>

      <div className="flex flex-wrap justify-center gap-3 mb-16 text-xs tracking-label uppercase">
        <button
          onClick={() => setActive("tous")}
          className={`px-5 py-2 border transition ${
            active === "tous" ? "bg-choco-dark text-white border-choco-dark" : "border-choco-dark/30"
          }`}
        >
          Tous
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setActive(c.slug)}
            className={`px-5 py-2 border transition ${
              active === c.slug ? "bg-choco-dark text-white border-choco-dark" : "border-choco-dark/30"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {saisonActive.actif && (
  <div className="bg-choco-beige px-8 py-6 mb-16 flex flex-col md:flex-row items-center justify-between gap-4">
    <div>
      <p className="tracking-label uppercase text-xs text-choco-caramel mb-1">Collection en cours</p>
      <p className="font-display text-2xl">{saisonActive.collection}</p>
    </div>
    <button
      onClick={() => setActive(saisonActive.slug)}
      className="text-xs tracking-label uppercase font-semibold border-b border-choco-dark pb-1"
    >
      Voir la collection
    </button>
  </div>
)}

      <Reveal>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filtered.map((p) => (
          <ProductCard key={p.id} nom={p.nom} description={p.description} image={p.image} />
        ))}
      </div>
      </Reveal>
    </main>
  );
}