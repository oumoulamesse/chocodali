import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const galerie = [
  "https://images.pexels.com/photos/16140003/pexels-photo-16140003.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/33393555/pexels-photo-33393555.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/31657840/pexels-photo-31657840.jpeg?auto=compress&cs=tinysrgb&w=600",
];

export default function Evenements() {
  return (
    <main className="pt-32 pb-24">
      <Reveal>
        <section className="px-6 md:px-12 max-w-4xl mx-auto text-center mb-20">
          <p className="tracking-label uppercase text-xs text-choco-caramel mb-3">Prestations</p>
          <h1 className="font-display text-4xl md:text-6xl mb-6 leading-tight">
            Événements & Prestations
          </h1>
          <p className="text-choco-dark/80 leading-relaxed text-lg">
            Chocod'Ali intervient pour vos événements — mariages, baptêmes, séminaires — avec des
            créations sur-mesure. Vente principalement à Thiès, déplacement possible en région
            selon l'événement.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 md:px-12 max-w-6xl mx-auto mb-20">
          <h2 className="font-display text-2xl mb-6 text-center">Prestations passées</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {galerie.map((src, i) => (
              <img key={i} src={src} alt={`Prestation ${i + 1}`} className="aspect-square object-cover" />
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="text-center">
          <Link
            to="/commander"
            className="inline-block bg-choco-dark text-white px-8 py-4 text-xs tracking-label uppercase font-semibold hover:bg-choco-caramel transition"
          >
            Faire une demande pour mon événement
          </Link>
        </section>
      </Reveal>
    </main>
  );
}