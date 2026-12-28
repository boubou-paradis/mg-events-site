import Image from 'next/image';
import LightboxTrigger from '@/components/home/LightboxTrigger';
import type { Photo } from '@/data/photos';

// Bande de photos réelles, avec la commune de prise de vue en légende.
export default function PhotosPrestations({ photos, titre }: { photos: Photo[]; titre: React.ReactNode }) {
  return (
    <section className="py-10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl text-white text-center mb-6">{titre}</h2>
        <div className="rail grid grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-lg border border-[#c9a227]/15 bg-[#141414]">
              <LightboxTrigger src={photo.src} alt={photo.alt} className="relative block w-full aspect-[4/3] cursor-zoom-in">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </LightboxTrigger>
              <figcaption className="px-4 py-2 text-sm text-[#aaa]">{photo.lieu}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
