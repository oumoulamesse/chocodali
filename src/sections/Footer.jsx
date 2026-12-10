import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-choco-dark text-choco-beige px-6 md:px-12 pt-16 pb-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
        <div>
          <img src="/logo-beige.png" alt="Chocod'Ali — Maison de pâtisserie" className="h-28 w-auto mb-5 -ml-1" />
          <p className="text-sm text-choco-wood leading-relaxed">
            Pâtisserie sénégalaise haut de gamme, composée au laboratoire de Mbour.
          </p>
        </div>
        <div>
          <p className="tracking-label uppercase text-xs mb-4 text-choco-wood">Navigation</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link to="/creations" className="hover:opacity-70 transition">Nos créations</Link></li>
            <li><Link to="/qui-suis-je" className="hover:opacity-70 transition">Qui suis-je</Link></li>
            <li><Link to="/evenements" className="hover:opacity-70 transition">Événements & Prestations</Link></li>
            <li><Link to="/boutiques" className="hover:opacity-70 transition">Boutiques</Link></li>
          </ul>
        </div>
        <div>
          <p className="tracking-label uppercase text-xs mb-4 text-choco-wood">Commander</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link to="/commander" className="hover:opacity-70 transition">Retrait boutique</Link></li>
            <li><Link to="/evenements" className="hover:opacity-70 transition">Demande événement</Link></li>
            <li><Link to="/contact" className="hover:opacity-70 transition">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="tracking-label uppercase text-xs mb-4 text-choco-wood">Suivez-nous</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li><a href="#" className="hover:opacity-70 transition">Instagram</a></li>
            <li>
  <a
    href="https://wa.me/2214727514"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:opacity-70 transition"
  >
    WhatsApp
  </a>
</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-[11px] tracking-label uppercase text-choco-wood/70">
        <p>Chocod'Ali — Thiès, Sénégal</p>
        <p>© {new Date().getFullYear()} Tous droits réservés</p>
      </div>
    </footer>
  );
}
