import { Routes, Route } from "react-router-dom";
import Header from "./sections/Header";
import Footer from "./sections/Footer";
import Accueil from "./pages/Accueil";
import QuiSuisJe from "./pages/QuiSuisJe";
import Creations from "./pages/Creations";
import Commander from "./pages/Commander";
import Evenements from "./pages/Evenements";
import Contact from "./pages/Contact";
import Boutiques from "./pages/Boutiques";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/qui-suis-je" element={<QuiSuisJe />} />
          <Route path="/creations" element={<Creations />} />
          <Route path="/creations/:categorie" element={<Creations />} />
          <Route path="/commander" element={<Commander />} />
          <Route path="/evenements" element={<Evenements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/boutiques" element={<Boutiques />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
