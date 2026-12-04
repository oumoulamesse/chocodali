import Seal from "../components/Seal";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

export default function Boutiques() {
  return (
    <main className="pt-32 pb-32 px-6 md:px-12 flex flex-col items-center justify-center text-center min-h-[70vh]">
      <Reveal>
      <Seal size={64} className="mb-8" />
      <p className="tracking-label uppercase text-xs text-choco-caramel mb-3">Boutiques</p>
      <h1 className="font-display text-4xl md:text-6xl mb-6">Bientôt disponible</h1>
      <p className="text-choco-dark/70 max-w-md mb-10">
        Nos futures boutiques physiques seront bientôt listées ici. En attendant, retrouvez nos
        créations via le retrait en point relais.
      </p>
      <Link
        to="/commander"
        className="text-xs tracking-label uppercase font-semibold border-b border-choco-dark pb-1"
      >
        Commander en attendant
      </Link>
      </Reveal>
    </main>
  );
}