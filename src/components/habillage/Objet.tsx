import Image from 'next/image';

// Objet décoratif rendu sous Blender : une image au repos, une image « allumée » révélée au survol.
export default function Objet({ nom }: { nom: string }) {
  const image = { width: 420, height: 420, alt: '', sizes: '(max-width: 640px) 130px, 170px' };
  return (
    <span className={`objet objet-${nom}`} aria-hidden="true">
      <Image {...image} src={`/habillage/${nom}.webp`} />
      <Image {...image} src={`/habillage/${nom}-actif.webp`} className="actif" />
    </span>
  );
}
