import { useState } from "react";
import { buildWhatsAppLink } from "../utils/whatsapp";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [nom, setNom] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const texte = [
      "Bonjour Chocod'Ali,",
      "",
      message || "-",
      "",
      `Nom : ${nom || "-"}`,
      `Contact : ${contact || "-"}`,
    ].join("\n");
    window.open(buildWhatsAppLink(texte), "_blank");
  };

  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto">
      <Reveal>
      <div className="text-center mb-16">
        <p className="tracking-label uppercase text-xs text-choco-caramel mb-3">Contact</p>
        <h1 className="font-display text-4xl md:text-6xl">Restons en contact</h1>
      </div>
      </Reveal>

      <Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="font-display text-2xl mb-6">Coordonnées</h2>
          <ul className="flex flex-col gap-4 text-choco-dark/80 mb-10">
            <li>Téléphone : +221 472 75 14 / 76 341 73 40</li>
            <li>Email : chocodali26@gmail.com</li>
            <li>Instagram : @chocodali</li>
            <li>TikTok : @chocodali</li>
          </ul>

          <h2 className="font-display text-2xl mb-6">Points de retrait</h2>
          <p className="text-choco-dark/80">Boutique de la sœur — localisation à préciser.</p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <input
            placeholder="Nom complet"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className="border border-choco-beige px-4 py-3"
          />
          <input
            placeholder="Email ou téléphone"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="border border-choco-beige px-4 py-3"
          />
          <textarea
            placeholder="Votre message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="border border-choco-beige px-4 py-3"
          />
          <button
            type="submit"
            className="bg-choco-dark text-white px-8 py-4 text-xs tracking-label uppercase font-semibold hover:bg-choco-caramel transition self-start"
          >
            Envoyer le message
          </button>
        </form>
      </div>
      </Reveal>
    </main>
  );
}