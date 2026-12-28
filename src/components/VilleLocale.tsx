import Image from 'next/image';
import { MapPin } from 'lucide-react';
import LightboxTrigger from '@/components/home/LightboxTrigger';
import type { VilleLocale as Contenu } from '@/data/villesLocales';

const H2 = 'font-[family-name:var(--font-display)] text-3xl text-white mb-6';

/** Salles réellement installées, puis conseils propres au secteur. */
export function SoireesLocales({ contenu }: { contenu: Contenu }) {
  return (
    <>
      <section className="py-10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className={H2}>{contenu.titreSoirees}</h2>
          <div className={`rail grid sm:grid-cols-2 gap-4 ${contenu.soirees.length === 4 ? 'lg:grid-cols-4' : contenu.soirees.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-3'}`}>
            {contenu.soirees.map(({ photo, titre, texte }) => (
              <figure key={photo.src} className="card-dark overflow-hidden">
                <LightboxTrigger src={photo.src} alt={photo.alt} className="relative block w-full aspect-[4/3] cursor-zoom-in">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                </LightboxTrigger>
                <figcaption className="p-4">
                  <h3 className="text-white font-medium mb-1 flex items-center gap-2">
                    <MapPin size={16} aria-hidden="true" className="text-[#c9a227] shrink-0" />
                    {titre}
                  </h3>
                  <p className="text-[#aaa] text-sm leading-relaxed">{texte}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className={H2}>{contenu.titreConseils}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {contenu.conseils.map((c) => (
              <div key={c.titre} className="card-dark p-5">
                <h3 className="text-[#c9a227] font-medium mb-2">{c.titre}</h3>
                <p className="text-[#aaa] leading-relaxed">{c.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Règle des 100 km aller-retour appliquée commune par commune (0,66 €/km au-delà). */
export function TrajetLocal({ ville, contenu }: { ville: string; contenu: Contenu }) {
  return (
    <section className="py-10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className={H2}>Le déplacement autour de {ville}, commune par commune</h2>
        <p className="text-[#aaa] leading-relaxed mb-5 max-w-3xl">
          {contenu.texteTrajet} Nos formules comprennent 100&nbsp;km aller-retour au départ de Bains-sur-Oust&nbsp;(35),
          puis 0,66&nbsp;€ par kilomètre.
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
          {contenu.distances.map(([commune, km]) => {
            const supplement = Math.round(Math.max(0, km * 2 - 100) * 0.66);
            return (
              <li key={commune} className="flex items-baseline justify-between gap-3 border-b border-[#c9a227]/15 py-2">
                <span className="text-white">
                  {commune} <span className="text-[#aaa] text-sm">{km}&nbsp;km</span>
                </span>
                <span className="text-sm text-[#c9a227] whitespace-nowrap">
                  {supplement ? <>+&nbsp;{supplement}&nbsp;€ environ</> : 'compris'}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="text-[#aaa] text-sm mt-4">
          Distances routières approximatives, de centre à centre. Le montant exact dépend de l&apos;adresse de votre salle et figure sur le devis.
        </p>
      </div>
    </section>
  );
}
