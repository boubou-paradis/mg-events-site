import Link from 'next/link';
import { Star } from 'lucide-react';

// Avis réels, publiés sur Mariages.net et Facebook (les mêmes que sur l'accueil).
// Ne jamais y ajouter un lieu ou un nom qui ne figure pas dans l'avis d'origine.
const avis = [
  { nom: 'Sam & Flo', source: 'Mariages.net', texte: 'Guillaume et Laurence, nous vous remercions infiniment pour votre gentillesse, professionnalisme et écoute. Tout y était, c’était parfait !' },
  { nom: 'Morane & Kevin', source: 'Mariages.net', texte: 'Superbe prestation ! Les invités ont été conquis et ont enflammé le dancefloor, toutes générations confondues, jusqu’au bout de la nuit !' },
  { nom: 'Michael S.', source: 'Facebook', texte: 'Superbe ambiance, son et lumières de très bonnes qualités. Vous cherchez un DJ à la hauteur de votre événement, ne cherchez plus !' },
];

export default function AvisClients() {
  return (
    <section className="py-10 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl text-white text-center mb-6">
          Ils nous ont fait <span className="text-[#c9a227]">confiance</span>
        </h2>
        <div className="rail grid md:grid-cols-3 gap-4">
          {avis.map((a) => (
            <figure key={a.nom} className="card-dark p-5">
              <div className="flex mb-3" role="img" aria-label="5 étoiles sur 5">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={16} fill="#c9a227" className="text-[#c9a227]" />)}
              </div>
              <blockquote className="text-[#aaa] text-sm leading-relaxed mb-3">&ldquo;{a.texte}&rdquo;</blockquote>
              <figcaption className="text-sm text-[#888]"><span className="text-white font-medium">{a.nom}</span>, {a.source}</figcaption>
            </figure>
          ))}
        </div>
        <p className="text-center text-sm text-[#888] mt-5">
          <Link href="/#testimonials" className="text-[#c9a227]">Voir nos 45 avis sur Mariages.net et Facebook</Link>
        </p>
      </div>
    </section>
  );
}
