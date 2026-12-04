import Reveal from "../components/Reveal";

const labPhotos = [
  "https://images.pexels.com/photos/3983674/pexels-photo-3983674.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3983570/pexels-photo-3983570.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/6984161/pexels-photo-6984161.jpeg?auto=compress&cs=tinysrgb&w=600",
];

function Chapitre({ titre, children }) {
  return (
    <Reveal>
      <section className="px-6 md:px-12 max-w-3xl mx-auto mb-20">
        <h2 className="font-display text-3xl md:text-4xl mb-8">{titre}</h2>
        <div className="space-y-5 text-choco-dark/80 leading-[1.85] text-[17px]">{children}</div>
      </section>
    </Reveal>
  );
}

export default function QuiSuisJe() {
  return (
    <main className="pt-32 pb-24">
      <Reveal>
        <section className="px-6 md:px-12 max-w-4xl mx-auto text-center mb-16">
          <p className="tracking-label uppercase text-xs text-choco-caramel mb-3">Qui suis-je</p>
          <h1 className="font-display text-4xl md:text-6xl mb-6 leading-tight">Cheffe Ali</h1>
          <p className="text-choco-dark/80 leading-relaxed text-lg max-w-2xl mx-auto">
            Avant ChocoDali, il y avait simplement Ali, une jeune fille passionnée par la
            création et la gourmandise.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 md:px-12 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center mb-24">
          <img
            src="https://images.pexels.com/photos/5964621/pexels-photo-5964621.jpeg?auto=compress&cs=tinysrgb&w=1000"
            alt="Cheffe Ali"
            className="w-full aspect-3/4 object-cover"
          />
          <div className="space-y-5 text-choco-dark/80 leading-[1.85] text-[17px]">
            <h2 className="font-display text-3xl md:text-4xl text-choco-dark mb-8">
              L'histoire de Cheffe Ali
            </h2>
            <p>
              Mon histoire avec la pâtisserie a commencé avec quelque chose de simple : les cake
              pots. À mes débuts, je créais, j'expérimentais, je partageais mes premières
              réalisations et, petit à petit, cette passion a pris une place de plus en plus
              importante dans ma vie.
            </p>
            <p>Ce qui était au départ une passion est devenu une véritable vocation.</p>
          </div>
        </section>
      </Reveal>

      <Chapitre titre="Se former, aller plus loin">
        <p>
          J'ai alors décidé de me former pour aller plus loin, comprendre les techniques,
          travailler avec davantage de précision et découvrir l'univers de la pâtisserie
          professionnelle. Cette envie m'a menée en France, jusqu'à l'École Ducasse, où j'ai eu
          la chance de vivre une expérience qui a profondément marqué mon parcours.
        </p>
        <p>
          J'y ai découvert une autre manière de voir la pâtisserie : la rigueur du geste,
          l'importance des détails, la précision, la créativité et surtout le respect du produit.
        </p>
        <p>
          Cette expérience m'a permis de grandir en tant que pâtissière, mais aussi en tant que
          personne.
        </p>
        <p>Puis est venu le moment de rentrer au Sénégal.</p>
        <p>
          Je suis revenue avec bien plus que des techniques. Je suis revenue avec une vision, des
          rêves et l'envie de construire quelque chose qui me ressemble, ici, chez moi.
        </p>
        <p>C'est ainsi que ChocoDali a commencé à prendre une nouvelle dimension.</p>
      </Chapitre>

      <Reveal>
        <section className="bg-choco-beige px-6 md:px-12 py-20 mb-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl mb-8">Pourquoi ChocoDali ?</h2>
            <div className="space-y-5 text-choco-dark/80 leading-[1.85] text-[17px]">
              <p>
                ChocoDali, c'est bien plus qu'un nom. C'est une partie de mon histoire, de mon
                identité et de ma famille.
              </p>
              <p>
                C'est une marque née d'un rêve que je porte depuis longtemps, avec une histoire
                particulièrement chère à mon cœur : mon père a connu mes premiers pas dans cette
                aventure et a vu naître cette marque avant de partir.
              </p>
              <p>
                Aujourd'hui, continuer à faire grandir ChocoDali, c'est aussi faire vivre une
                partie de ce rêve.
              </p>
              <p>
                À travers ChocoDali, je veux créer une pâtisserie moderne, élégante et généreuse,
                tout en gardant mes racines sénégalaises.
              </p>
              <p>
                Je veux proposer des créations qui ne sont pas seulement belles, mais qui
                racontent quelque chose : un moment, une émotion, une célébration ou simplement le
                plaisir de se faire plaisir.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <Chapitre titre="Aujourd'hui, Cheffe Ali">
        <p>
          Aujourd'hui, je construis ChocoDali avec une ambition simple : faire de cette passion
          une véritable maison de pâtisserie.
        </p>
        <p>
          Une maison où la créativité rencontre la technique, où chaque détail compte et où
          chaque création est pensée avec soin.
        </p>
        <p>ChocoDali est encore au début de son histoire.</p>
        <p>
          Mais derrière chaque gâteau, chaque recette et chaque nouvelle idée, il y a toujours la
          même personne : Ali.
        </p>
        <p className="font-display text-2xl text-choco-dark pt-4">Cheffe Ali.</p>
      </Chapitre>

      <Reveal>
        <section className="px-6 md:px-12 max-w-6xl mx-auto">
          <h2 className="font-display text-3xl mb-8 text-center">Le laboratoire, Mbour</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {labPhotos.map((src, i) => (
              <img key={i} src={src} alt={`Laboratoire ${i + 1}`} className="aspect-square object-cover" />
            ))}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
