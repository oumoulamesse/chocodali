import { useState } from "react";
import { products } from "../data/products";
import { buildWhatsAppLink } from "../utils/whatsapp";

const pointsRetrait = [
  { id: "boutique-soeur", label: "Agromood" },
];

export default function Commander() {
  const [parcours, setParcours] = useState("retrait");

  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
      <div className="text-center mb-14">
        <p className="tracking-label uppercase text-xs text-choco-caramel mb-3">Commander</p>
        <h1 className="font-display text-4xl md:text-6xl">Passer commande</h1>
      </div>

      <div className="flex justify-center gap-3 mb-14 text-xs tracking-label uppercase">
        <button
          onClick={() => setParcours("retrait")}
          className={`px-6 py-3 border transition ${
            parcours === "retrait" ? "bg-choco-dark text-white border-choco-dark" : "border-choco-dark/30"
          }`}
        >
          Commande simple (retrait)
        </button>
        <button
          onClick={() => setParcours("evenement")}
          className={`px-6 py-3 border transition ${
            parcours === "evenement" ? "bg-choco-dark text-white border-choco-dark" : "border-choco-dark/30"
          }`}
        >
          Demande pour événement
        </button>
      </div>

      {parcours === "retrait" ? <RetraitForm /> : <EvenementForm />}
    </main>
  );
}

function RetraitForm() {
  const [quantites, setQuantites] = useState({});
  const [point, setPoint] = useState(pointsRetrait[0].id);
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");

  const toggleProduit = (id) => {
    setQuantites((q) => {
      const next = { ...q };
      if (next[id] !== undefined) delete next[id];
      else next[id] = 1;
      return next;
    });
  };

  const setQte = (id, val) => {
    setQuantites((q) => ({ ...q, [id]: Math.max(1, Number(val) || 1) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const items = Object.entries(quantites)
      .map(([id, qte]) => {
        const p = products.find((pr) => pr.id === id);
        return p ? `- ${p.nom} x${qte}` : null;
      })
      .filter(Boolean);

    if (items.length === 0) {
      alert("Sélectionne au moins un produit avant d'envoyer la commande.");
      return;
    }

    const pointLabel = pointsRetrait.find((pt) => pt.id === point)?.label;
    const message = [
      "Bonjour Chocod'Ali, je souhaite passer commande :",
      "",
      ...items,
      "",
      `Point de retrait : ${pointLabel}`,
      `Nom : ${nom || "-"}`,
      `Téléphone : ${tel || "-"}`,
    ].join("\n");

    window.open(buildWhatsAppLink(message), "_blank");
  };

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
      <div>
        <h2 className="font-display text-2xl mb-4">1. Sélection des produits</h2>
        <div className="flex flex-col gap-3">
          {products.map((p) => (
            <label
              key={p.id}
              className="flex items-center justify-between gap-4 border border-choco-beige px-5 py-4 cursor-pointer hover:border-choco-caramel transition"
            >
              <span className="flex items-center gap-4 min-w-0">
                <input
                  type="checkbox"
                  checked={quantites[p.id] !== undefined}
                  onChange={() => toggleProduit(p.id)}
                  className="accent-choco-caramel shrink-0"
                />
                <img
                  src={p.image}
                  alt={p.nom}
                  loading="lazy"
                  className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-sm shrink-0 bg-choco-beige"
                />
                <span className="flex flex-col min-w-0">
                  <span>{p.nom}</span>
                  {p.description && (
                    <span className="text-xs text-choco-dark/60 mt-1 line-clamp-2">
                      {p.description}
                    </span>
                  )}
                </span>
              </span>
              <input
                type="number"
                min="1"
                disabled={quantites[p.id] === undefined}
                value={quantites[p.id] ?? 1}
                onChange={(e) => setQte(p.id, e.target.value)}
                className="w-16 border border-choco-beige px-2 py-1 text-center disabled:opacity-40 shrink-0"
              />
            </label>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl mb-4">2. Point de retrait</h2>
        <select
          value={point}
          onChange={(e) => setPoint(e.target.value)}
          className="w-full border border-choco-beige px-4 py-3 bg-white"
        >
          {pointsRetrait.map((pt) => (
            <option key={pt.id} value={pt.id}>{pt.label}</option>
          ))}
        </select>
        <p className="text-xs text-choco-dark/50 mt-2">
          — un 2ᵉ point de retrait pourra être ajouté ici plus tard —
        </p>
      </div>

      <div>
        <h2 className="font-display text-2xl mb-4">Vos coordonnées</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            placeholder="Nom complet"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className="border border-choco-beige px-4 py-3"
          />
          <input
            placeholder="Téléphone"
            value={tel}
            onChange={(e) => setTel(e.target.value)}
            className="border border-choco-beige px-4 py-3"
          />
        </div>
      </div>

      <button
        type="submit"
        className="bg-choco-dark text-white px-8 py-4 text-xs tracking-label uppercase font-semibold hover:bg-choco-caramel transition self-start"
      >
        Envoyer la commande via WhatsApp
      </button>
    </form>
  );
}

function EvenementForm() {
  const [form, setForm] = useState({
    date: "",
    lieu: "",
    type: "",
    quantite: "",
    message: "",
    nom: "",
    contact: "",
  });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      "Bonjour Chocod'Ali, je souhaite faire une demande pour un événement :",
      "",
      `Date : ${form.date || "-"}`,
      `Lieu : ${form.lieu || "-"}`,
      `Type d'événement : ${form.type || "-"}`,
      `Quantité / besoin : ${form.quantite || "-"}`,
      `Message : ${form.message || "-"}`,
      "",
      `Nom : ${form.nom || "-"}`,
      `Contact : ${form.contact || "-"}`,
    ].join("\n");

    window.open(buildWhatsAppLink(message), "_blank");
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <p className="text-sm text-choco-dark/70 -mt-4 mb-2">
        Cette demande fonctionne comme une réservation — elle ne déclenche pas d'achat direct,
        Chocod'Ali vous recontacte pour confirmer.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1">
          <label className="text-xs tracking-label uppercase text-choco-dark/60">Date</label>
          <input type="date" value={form.date} onChange={update("date")} className="border border-choco-beige px-4 py-3" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs tracking-label uppercase text-choco-dark/60">Lieu</label>
          <input placeholder="Ville, quartier..." value={form.lieu} onChange={update("lieu")} className="border border-choco-beige px-4 py-3" />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs tracking-label uppercase text-choco-dark/60">Type d'événement</label>
        <input placeholder="Mariage, baptême, entreprise..." value={form.type} onChange={update("type")} className="border border-choco-beige px-4 py-3" />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs tracking-label uppercase text-choco-dark/60">Quantité / besoin estimé</label>
        <input placeholder="Ex : 50 personnes" value={form.quantite} onChange={update("quantite")} className="border border-choco-beige px-4 py-3" />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs tracking-label uppercase text-choco-dark/60">Message libre</label>
        <textarea rows="4" value={form.message} onChange={update("message")} className="border border-choco-beige px-4 py-3" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <input placeholder="Nom complet" value={form.nom} onChange={update("nom")} className="border border-choco-beige px-4 py-3" />
        <input placeholder="Téléphone / email" value={form.contact} onChange={update("contact")} className="border border-choco-beige px-4 py-3" />
      </div>
      <button
        type="submit"
        className="bg-choco-dark text-white px-8 py-4 text-xs tracking-label uppercase font-semibold hover:bg-choco-caramel transition self-start"
      >
        Envoyer la demande
      </button>
    </form>
  );
}