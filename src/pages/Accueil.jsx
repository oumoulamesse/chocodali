import { Link } from "react-router-dom";
import Seal from "../components/Seal";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { saisonActive } from "../data/saison";

export default function Accueil() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <img
          src="https://images.pexels.com/photos/30181075/pexels-photo-30181075.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Création signature Chocod'Ali"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/35" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 text-white">
          <p className="tracking-label uppercase text-xs md:text-sm mb-5 text-choco-beige">
            Pâtisserie sénégalaise · Thiès
          </p>
          <h1 className="font-display font-normal text-5xl md:text-7xl leading-[1.05] max-w-3xl">
            Là où la tradition<br />
            <em className="italic font-light">sénégalaise</em> rencontre<br />
            la haute pâtisserie
          </h1>
          <div className="flex gap-4 mt-9">
            <Link
              to="/commander"
              className="bg-choco-beige text-choco-dark px-7 py-3 text-xs tracking-label uppercase font-semibold hover:bg-white transition"
            >
              Commander
            </Link>
            <Link
              to="/qui-suis-je"
              className="border border-white/70 px-7 py-3 text-xs tracking-label uppercase font-semibold hover:bg-white/10 transition"
            >
              Qui suis-je
            </Link>
          </div>
        </div>
      </section>

      {/* BANDEAU SAISONNIER — activable/désactivable selon la période */}
     {saisonActive.actif && (
  <section className="bg-choco-dark text-choco-beige py-4">
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs md:text-sm tracking-label uppercase font-medium px-6 text-center">
      <Seal size={24} className="text-[10px] shrink-0" />
      <span>
        {saisonActive.annonce}
        {saisonActive.jusquau ? ` — jusqu'au ${saisonActive.jusquau}` : ""}
      </span>
      <Link to={`/creations/${saisonActive.slug}`} className="underline underline-offset-4 decoration-choco-wood">Découvrir</Link>
      <Link to="/commander" className="underline underline-offset-4 decoration-choco-wood">Commander</Link>
    </div>
  </section>
)}

      {/* APERÇU CRÉATIONS */}
      <section className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <div>
            <p className="tracking-label uppercase text-xs text-choco-caramel mb-3">Le catalogue</p>
            <h2 className="font-display text-4xl md:text-5xl">Nos créations</h2>
          </div>
          <p className="max-w-sm text-sm text-choco-dark/70 leading-relaxed">
            Tartelettes, entremets, macarons, pound cakes — chaque pièce est composée au
            laboratoire de Mbour, entre technique française et saveurs sénégalaises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.slice(0, 3).map((p) => (
            <ProductCard key={p.id} nom={p.nom} description={p.description} image={p.image} />
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/creations"
            className="text-xs tracking-label uppercase font-semibold border-b border-choco-dark pb-1"
          >
            Voir tout le catalogue
          </Link>
        </div>
      </section>

      {/* TEASER QUI SUIS-JE */}
      <section className="bg-choco-beige px-6 md:px-12 py-24 md:py-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div className="aspect-3/4 order-2 md:order-1 overflow-hidden">
            <img
              src="https://images.pexels.com/photos/27410389/pexels-photo-27410389.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Laboratoire Chocod'Ali, Mbour"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="tracking-label uppercase text-xs text-choco-caramel mb-3">Qui suis-je</p>
            <h2 className="font-display text-4xl md:text-5xl mb-6 leading-tight">Cheffe Ali</h2>
            <p className="text-choco-dark/80 leading-relaxed mb-4">
              Des premiers cake pots à l'École Ducasse en France, Ali est revenue au Sénégal
              avec une vision : bâtir une pâtisserie moderne, élégante et généreuse, qui garde
              ses racines sénégalaises.
            </p>
            <Link
              to="/qui-suis-je"
              className="text-xs tracking-label uppercase font-semibold border-b border-choco-dark pb-1"
            >
              Découvrir mon histoire
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
