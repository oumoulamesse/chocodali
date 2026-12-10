import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { saisonActive } from "../data/saison";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `hover:opacity-70 transition ${isActive ? "opacity-100 underline underline-offset-4" : ""}`;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-30 transition-colors duration-300 ${
        scrolled ? "bg-choco-white/95 backdrop-blur text-choco-dark shadow-sm" : "text-white"
      }`}
    >
      {/* barre utilitaire */}
      <div
        className="hidden md:flex items-center justify-between px-12 overflow-hidden border-b border-white/20 text-[10px] tracking-label uppercase transition-all duration-300"
        style={
          scrolled
            ? { maxHeight: 0, opacity: 0, paddingTop: 0, paddingBottom: 0, borderBottomWidth: 0 }
            : { maxHeight: 40, opacity: 1, paddingTop: 8, paddingBottom: 8 }
        }
      >
        <div className="flex items-center gap-5">
          <span>Thiès, Sénégal</span>
          <span className="opacity-50">·</span>
          <a href="tel:+221" className="hover:opacity-70 transition">+221 472 75 14 / 76 341 73 40</a>
        </div>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:opacity-70 transition">Instagram</a>
          <span className="opacity-50">·</span>
          <button className="hover:opacity-70 transition">FR</button>
          <span className="opacity-30">/</span>
          <button className="opacity-60 hover:opacity-100 transition">WO</button>
        </div>
      </div>

      {/* nav principale */}
      <div className="relative flex items-center justify-between px-6 md:px-12 py-5">
        <button
          className="md:hidden flex flex-col gap-1.5 w-6"
          aria-label="Menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="block h-px bg-current" />
          <span className="block h-px bg-current" />
          <span className="block h-px bg-current" />
        </button>

        <nav className="hidden md:flex items-center gap-9 text-xs tracking-label uppercase font-medium flex-1">
          <div className="relative group py-2">
            <button className="hover:opacity-70 transition flex items-center gap-1.5">
              Nos créations
              <svg width="9" height="6" viewBox="0 0 9 6" fill="none" className="mt-px">
                <path d="M1 1L4.5 5L8 1" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200">
              <div className="bg-choco-white text-choco-dark shadow-xl w-64 py-5 px-6 flex flex-col gap-3 normal-case tracking-normal text-sm font-normal">
                <Link to="/creations/tartelettes" className="hover:text-choco-caramel transition">Tartelettes</Link>
                <Link to="/creations/entremets" className="hover:text-choco-caramel transition">Entremets</Link>
                <Link to="/creations/macarons" className="hover:text-choco-caramel transition">Macarons</Link>
                <Link to="/creations/pound-cakes" className="hover:text-choco-caramel transition">Pound cakes</Link>
                <Link to="/creations/tiramisus" className="hover:text-choco-caramel transition">Tiramisus</Link>
                <Link to="/creations/buches" className="hover:text-choco-caramel transition">Bûches de Noël</Link>
                {saisonActive.actif && (
                  <>
                    <div className="h-px bg-choco-beige my-1" />
                    <Link to={`/creations/${saisonActive.slug}`} className="text-choco-caramel font-medium">
                      {saisonActive.collection}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
          <NavLink to="/qui-suis-je" className={linkClass}>Qui suis-je</NavLink>
          <NavLink to="/evenements" className={linkClass}>Événements</NavLink>
        </nav>

        <Link to="/" aria-label="Accueil Chocod'Ali">
          <img
            src={scrolled ? "/logo-brun.png" : "/logo-beige.png"}
            alt="Chocod'Ali — Maison de pâtisserie"
            className="h-14 w-auto"
          />
        </Link>

        <div className="hidden md:flex items-center gap-9 text-xs tracking-label uppercase font-medium flex-1 justify-end">
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <Link
            to="/commander"
            className="flex items-center gap-2 border border-current px-4 py-2 hover:bg-current hover:text-choco-white transition"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M6 6H21L19 15H8L6 2H2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.4" fill="currentColor" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" />
            </svg>
            Commander
          </Link>
        </div>

        <Link to="/commander" className="md:hidden" aria-label="Commander">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 6H21L19 15H8L6 2H2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="9" cy="20" r="1.4" fill="currentColor" />
            <circle cx="18" cy="20" r="1.4" fill="currentColor" />
          </svg>
        </Link>
      </div>

      {/* menu mobile plein écran */}
      {menuOpen && (
        <div className="md:hidden bg-choco-white text-choco-dark px-6 py-8 flex flex-col gap-6 text-sm tracking-label uppercase">
          <Link to="/creations" onClick={() => setMenuOpen(false)}>Nos créations</Link>
          <Link to="/qui-suis-je" onClick={() => setMenuOpen(false)}>Qui suis-je</Link>
          <Link to="/evenements" onClick={() => setMenuOpen(false)}>Événements</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link to="/commander" onClick={() => setMenuOpen(false)} className="text-choco-caramel">Commander</Link>
        </div>
      )}
    </div>
  );
}