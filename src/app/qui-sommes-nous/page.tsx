import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { Section, SectionTitle, Prose } from '@/components/animajet/ClusterSections';
import { GUILLAUME_ID, organizationRef } from '@/lib/schema';

const BASE = 'https://www.mg-events35.com';
const URL = `${BASE}/qui-sommes-nous`;
const TITLE = 'Qui sommes-nous : Guillaume et Laurence';
const DESCRIPTION =
  "Guillaume et Laurence, le duo de MG Events Animation : 25 ans d'expérience, des discothèques bretonnes aux mariages, près de Redon (35).";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    images: [`${BASE}/images/og-default.jpg`],
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: URL,
    siteName: 'MG Events Animation',
    locale: 'fr_FR',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${URL}#page`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'fr-FR',
      mainEntity: organizationRef,
    },
    {
      '@type': 'Person',
      '@id': GUILLAUME_ID,
      name: 'Guillaume',
      jobTitle: 'DJ animateur',
      url: URL,
      image: `${BASE}/images/guillaume-dj-platines.webp`,
      worksFor: organizationRef,
      sameAs: ['https://animajet.fr/a-propos'],
    },
    {
      '@type': 'Person',
      '@id': `${URL}#laurence`,
      name: 'Laurence',
      jobTitle: 'DJ animatrice, responsable du photobooth',
      url: URL,
      worksFor: organizationRef,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Qui sommes-nous', item: URL },
      ],
    },
  ],
};

const link = 'text-[#c9a227] underline underline-offset-4';

export default function QuiSommesNousPage() {
  return (
    <div className="hab hab-int min-h-screen bg-[#0a0a0a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main className="pt-24">
        <Section>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-8 items-center">
            <div>
              <div className="gold-line mb-6" />
              <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-white mb-6">
                Guillaume et Laurence, <span className="text-[#c9a227]">le duo de MG Events</span>
              </h1>
              <p className="text-[#aaa] text-lg leading-relaxed">
                MG Events Animation, c&apos;est Guillaume et Laurence, un duo de DJ animateurs installé à
                Bains-sur-Oust, près de Redon (35). Avec 25 ans d&apos;expérience, nous animons mariages,
                anniversaires et soirées d&apos;entreprise en Ille-et-Vilaine, dans le Morbihan et en Loire-Atlantique.
              </p>
            </div>
            <Image
              src="/images/guillaume-dj-platines.webp"
              alt="Guillaume, DJ animateur de MG Events Animation, derrière ses platines"
              width={412}
              height={550}
              sizes="(min-width: 1024px) 380px, 320px"
              className="w-full max-w-xs lg:max-w-none mx-auto h-auto rounded-lg border border-[#c9a227]/20"
              priority
            />
          </div>
        </Section>

        <Section bg="#141414">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <SectionTitle center={false}>Guillaume, DJ animateur</SectionTitle>
              <Prose>
                <p>
                  Guillaume est DJ depuis 1999. Avant les mariages, il a mixé dans les discothèques du Finistère et du
                  Morbihan : Le Kalicut, La Guinguette, Le Ten Club, Le 29. C&apos;est là qu&apos;il a appris à lire une
                  piste de danse et à adapter la musique en temps réel.
                </p>
                <p>Sa règle d&apos;or : de tout, pour tout le monde.</p>
              </Prose>
            </div>
            <div>
              <SectionTitle center={false}>Laurence, DJ animatrice</SectionTitle>
              <Prose>
                <p>
                  Laurence est DJ animatrice et s&apos;occupe du{' '}
                  <Link href="/photobooth-mariage" className={link}>photobooth vintage</Link>. Sur le blog, elle signe
                  les articles consacrés au{' '}
                  <Link href="/blog/photobooth-vintage-mariage-bretagne" className={link}>photobooth</Link> et au{' '}
                  <Link href="/blog/feu-artifice-jour-mariage-poudre-holi" className={link}>feu d&apos;artifice de jour</Link>.
                </p>
              </Prose>
            </div>
          </div>
        </Section>

        <Section narrow>
          <SectionTitle>Pourquoi Guillaume a créé AnimaJet</SectionTitle>
          <Prose>
            <p>
              Des invités qui restent sur leur chaise entre deux plats, du matériel encombrant pour un jeu de vingt
              minutes : Guillaume a vu ces moments creux pendant des années. Il a donc développé{' '}
              <a href="https://animajet.fr" className={link}>AnimaJet</a>, un logiciel qui fait jouer toute la salle
              depuis les téléphones, sans application à installer. Les jeux sont testés en vraie soirée, et
              d&apos;autres animateurs l&apos;utilisent aussi. Découvrez{' '}
              <Link href="/animations-interactives-mariage" className={link}>les animations interactives pour votre mariage</Link>.
            </p>
          </Prose>
        </Section>

        <Section bg="#141414" narrow>
          <div className="text-center">
            <SectionTitle>Parlons de votre soirée</SectionTitle>
            <p className="text-[#aaa] mb-5">
              Notre façon de travailler est détaillée sur la page{' '}
              <Link href="/philosophie" className={link}>Notre philosophie</Link>. Pour une date ou un devis, écrivez-nous.
            </p>
            <Link href="/#contact" className="btn-gold inline-block">Demander un devis gratuit</Link>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </div>
  );
}
