export default function ProductCard({ nom, description, image }) {
  return (
    <article className="group">
      <div className="aspect-4/5 mb-5 relative overflow-hidden">
        <img
          src={image}
          alt={nom}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
        />
        <span className="seal absolute bottom-3 right-3 w-8 h-8 text-[9px] bg-white/70 backdrop-blur font-display">
          CA
        </span>
      </div>
      <h3 className="font-display text-xl mb-1">{nom}</h3>
      <p className="text-sm text-choco-dark/70">{description}</p>
    </article>
  );
}
