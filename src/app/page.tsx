import Image from 'next/image';
import Link from 'next/link';
import HomeHeader from '@/components/home/HomeHeader';
import Hero from '@/components/ouverture/Hero';
import ContactSection from '@/components/home/ContactSection';
import LightboxTrigger from '@/components/home/LightboxTrigger';
import Faq from '@/components/Faq';
import { photos } from '@/data/photos';
import { polices } from '@/components/ouverture/polices';
import Objet from '@/components/habillage/Objet';
import './habillage.css';

import { Mic2, PartyPopper, Lightbulb, Monitor, Star, Mail, MapPin, ChevronDown, Check, Quote, Cake, Music, Building2, GlassWater, Share2, HelpCircle, Sparkles, Zap, ShieldCheck, Headphones, Volume2, Disc3, Printer, ListMusic, Info, Phone, Heart, Lock } from 'lucide-react';

// ============ QUICK NAV ============
function QuickNav() {
  const links = [
    { href: '#about', label: 'Notre histoire' },
    { href: '#services', label: 'Nos services' },
    { href: '#formules', label: 'Formules & Tarifs' },
    { href: '#photobooth', label: 'Photobooth Vintage' },
    { href: '#livre-dor-audio', label: 'Livre d\'Or Audio' },
    { href: '#feu-artifice-jour', label: 'Feu d\'Artifice de Jour' },
    { href: '#animajet', label: 'AnimaJet' },
    { href: '#testimonials', label: 'Avis clients' },
    { href: '#contact', label: 'Nous contacter' },
  ];

  return (
    <nav className="py-3 bg-[#141414] border-b border-[#c9a227]/10" aria-label="Navigation rapide">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-[#888] hover:text-[#c9a227] transition-colors py-1">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ============ ABOUT ============
function About() {
  return (
    <section id="about" className="py-10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[5fr_7fr] gap-8 items-center">
          {/* Image */}
          <div className="relative">
            <LightboxTrigger
              src="/images/prestations/salle-pierre-dressee-taupont-2025.webp"
              alt="Grange en pierre dressée pour un mariage, avant la soirée animée par MG Events à Taupont"
              className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#c9a227]/10 cursor-zoom-in"
            >
              <Image
                src="/images/prestations/salle-pierre-dressee-taupont-2025.webp"
                alt="Grange en pierre dressée pour un mariage, avant la soirée animée par MG Events à Taupont"
                fill
                className="object-cover"
              />
            </LightboxTrigger>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#c9a227]/20 rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div>
            <div className="gold-line mb-6" />
            <h2 className="section-title text-white mb-6">
              Une passion,<br />
              <span className="text-gradient-gold">votre soirée</span>
            </h2>
            
            <div className="deux-colonnes text-[#aaa] leading-relaxed [&>p]:mb-3">
              <p>
                <strong className="text-white">Guillaume et Laurence</strong>, un duo passionné et complémentaire, 
                mettent leur expertise au service de vos événements depuis 25 ans.
              </p>
              <p>
                Fort d&apos;une expérience de 25 ans dans le monde de la nuit et de l&apos;animation, 
                Guillaume a su développer un savoir-faire unique pour créer des ambiances mémorables.
              </p>
              <p>
                Notre philosophie ? <span className="text-[#c9a227]">Écouter vos envies</span>, comprendre votre univers,
                et transformer votre soirée en un moment inoubliable où chaque invité,
                de 7 à 77 ans, trouvera son bonheur sur la piste de danse.
              </p>
              <p>
                <strong className="text-white">DJ animateur professionnel</strong>, MG Events assure l&apos;
                <strong className="text-white">animation de soirée de mariage</strong> de A à Z :
                sonorisation haut de gamme, éclairage professionnel, animations interactives et prise de micro maîtrisée.
                Forts de <strong className="text-white">25 ans d&apos;expérience en discothèque</strong>, nous sommes votre
                <strong className="text-white"> prestataire mariage en Bretagne</strong> pour une animation
                événementielle sur-mesure — de la cérémonie laïque au dernier morceau de la nuit.
              </p>
              <p>
                <strong className="text-white">MG Events est basé à Bains-sur-Oust (35), près de Redon,</strong> et intervient prioritairement
                dans les <strong className="text-white">secteurs de l&apos;Ille-et-Vilaine, de la Loire-Atlantique et
                du Morbihan situés dans un rayon approximatif de 100 km autour de Bains-sur-Oust</strong> : Ploërmel, Vannes,
                Auray, Pontivy, Redon, Rennes, Saint-Nazaire, Guérande, La Baule, Nantes. Pour un lieu plus éloigné,
                écrivez-nous : nous étudions la demande au cas par cas et chiffrons le déplacement sur le devis.
              </p>
            </div>

            {/* Features */}
            <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { icon: Mic2, label: 'Animation personnalisée' },
                { icon: Lightbulb, label: 'Mise en lumière' },
                { icon: Monitor, label: 'Vidéoprojection' },
                { icon: PartyPopper, label: 'Jeux interactifs' },
              ].map((feature) => (
                <div key={feature.label} className="flex items-center gap-3 text-sm text-[#888]">
                  <feature.icon size={18} className="text-[#c9a227]" />
                  {feature.label}
                </div>
              ))}
            </div>

            {/* CTA vers philosophie */}
            <div className="mt-5">
              <Link href="/qui-sommes-nous" className="btn-outline inline-block mr-3 mb-2">
                Qui sommes-nous
              </Link>
              <Link href="/philosophie" className="btn-outline inline-block">
                Notre approche
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ NOS SERVICES ============
function NosServices() {
  const services = [
    { objet: 'casque', title: 'DJ Animateur de mariage', description: 'Musique et animation de soirée orchestrées de A à Z, micro maîtrisé et lecture de la piste.', href: '/dj-mariage-bretagne' },
    { objet: 'micro', title: 'Animation de soirée sur-mesure', description: 'Jeux, ambiance et temps forts rythmés pour fédérer tous vos invités de 7 à 77 ans.', href: '#experience' },
    { objet: 'lyre', title: 'Sonorisation & éclairage professionnel', description: 'Son haut de gamme calibré à chaque moment et mise en lumière adaptée à votre salle.', href: '#formules' },
    { objet: 'photobooth', title: 'Photobooth vintage', description: 'Cabine TSF années 60, impressions instantanées et souvenirs personnalisés pour vos invités.', href: '/photobooth-mariage' },
    { objet: 'buzzer', title: 'Animations interactives AnimaJet', description: 'Quiz, blind test et photo mystère sur grand écran — notre plateforme conçue maison.', href: '#animajet' },
    { objet: 'etincelles', title: 'Effets spéciaux', description: 'Étincelles froides certifiées CE et fumée lourde pour une ouverture de bal spectaculaire.', href: '/etincelles-froides-mariage' },
    { objet: 'fumee', title: 'Feu d\'Artifice de Jour', description: 'Jets de fumée colorée pour sublimer la sortie des mariés et la photo de groupe.', href: '/feu-artifice-jour' },
    { objet: 'telephone', title: 'Livre d\'Or Audio', description: 'Téléphone rétro où vos invités laissent un message vocal à réécouter pour la vie.', href: '/livre-dor-audio' },
  ];

  return (
    <section id="services" className="py-10 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-6">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="section-title text-white mb-2">
            Nos <span className="text-gradient-gold">services</span>
          </h2>
          <p className="text-[#888] max-w-2xl mx-auto">
            Un seul prestataire pour votre DJ animateur, la sonorisation, l&apos;éclairage et toutes vos animations de mariage
          </p>
        </div>

        <div className="services">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="card-dark service group"
            >
              <Objet nom={service.objet} />
              <span className="service-texte">
              <h3 className="text-white font-medium mb-2 group-hover:text-[#c9a227] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#888] text-sm leading-relaxed">{service.description}</p>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ EXPERIENCE MUSICALE ============
function ExperienceMusicale() {
  const stats = [
    {
      icon: Headphones,
      value: '+25 ans',
      label: "d'expérience DJ",
      description: 'Des discothèques bretonnes aux plus beaux mariages de la région',
    },
    {
      icon: Disc3,
      value: 'Répertoire',
      label: 'musical complet',
      description: "80's, rock, variété française, hits actuels, électro, slow... toutes les générations sur la piste",
    },
    {
      icon: Volume2,
      value: 'Matériel',
      label: 'professionnel',
      description: 'Son et lumière haut de gamme adaptés à chaque salle de réception',
    },
  ];

  const faqs = [
    {
      question: 'Quel style de musique passez-vous en mariage ?',
      answer: "Notre répertoire couvre tous les styles : années 80, rock, new wave, variété française, hits actuels, électro, musiques du monde. Nous adaptons la programmation à vos goûts et à l'ambiance de la soirée, avec une ouverture aux demandes de vos invités.",
    },
    {
      question: 'Peut-on vous transmettre une playlist personnalisée ?',
      answer: "Absolument ! Nous créons ensemble votre playlist idéale en amont, tout en gardant la flexibilité de nous adapter en direct aux réactions de la piste de danse.",
    },
    {
      question: "L'ambiance est-elle adaptée à toutes les générations ?",
      answer: "C'est notre spécialité. Avec 25 ans d'expérience en discothèque, nous savons fédérer grands-parents, parents et jeunes sur la même piste de danse.",
    },
  ];

  return (
    <section id="experience" className="py-10 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="section-title text-white mb-4">
            DJ Professionnel Depuis 1999 — <span className="text-gradient-gold">Une Expertise Forgée en Discothèque</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
          {/* Text Content */}
          <div className="space-y-3 text-[#aaa] leading-relaxed">
            <p className="text-lg">
              Avant de devenir <strong className="text-white">DJ animateur de mariage en Bretagne</strong>, j&apos;ai passé plus de 25 ans à faire vibrer les dancefloors des plus grandes discothèques du <strong className="text-white">Finistère</strong> et du <strong className="text-white">Morbihan</strong> : Le Kalicut, La Guinguette, Le Ten Club, Le 29...
            </p>
            <p>
              Ces milliers de nuits aux platines m&apos;ont transmis un savoir-faire unique : <span className="text-[#c9a227]">lire une piste de danse</span> et adapter la musique en temps réel.
            </p>
            <p>
              Ma philosophie ? Une <strong className="text-white">programmation musicale riche et variée</strong> qui rassemble toutes les générations. Des années 80 au rock, de la new wave aux tubes actuels — toujours en accord avec vos envies et l&apos;énergie de vos invités. Pas de playlist figée. Chaque soirée de mariage est unique.
            </p>
            <p className="text-[#c9a227] font-medium text-lg">
              Notre règle d&apos;or : de tout, pour tout le monde.
            </p>
            <p>
              Côté technique, chaque détail compte. <strong className="text-white">Sonorisation professionnelle</strong> calibrée pour chaque moment : ambiance feutrée pendant le repas, son puissant et maîtrisé pour enflammer le dancefloor. Une animation élégante et moderne, à l&apos;image de votre événement.
            </p>
          </div>

          {/* Image */}
          <div className="relative">
            <LightboxTrigger
              src="/images/prestations/platines-grande-salle-loheac-2025.webp"
              alt="Grande salle dressée vue depuis les platines de MG Events, à Lohéac"
              className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#c9a227]/20 cursor-zoom-in"
            >
              <Image
                src="/images/prestations/platines-grande-salle-loheac-2025.webp"
                alt="Grande salle dressée vue depuis les platines de MG Events, à Lohéac"
                fill
                className="object-cover"
              />
            </LightboxTrigger>
            <div className="absolute -bottom-4 -left-4 w-full h-full border border-[#c9a227]/20 rounded-lg -z-10" />
          </div>
        </div>

        {/* Statistics */}
        <div className="rail grid md:grid-cols-3 gap-3 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="card-dark px-5 py-4 text-center">
              <stat.icon size={26} className="hidden md:block text-[#c9a227] mx-auto mb-2" />
              <div className="text-lg font-[family-name:var(--font-display)] text-white mb-1">
                <strong>{stat.value}</strong> {stat.label}
              </div>
              <p className="text-[#888] text-sm">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl text-white mb-4 text-center">
            Questions fréquentes sur notre <span className="text-[#c9a227]">animation musicale</span>
          </h3>
          <Faq items={faqs} niveau="h4" />
        </div>
      </div>

      {/* FAQ Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }}
      />
    </section>
  );
}

// ============ FORMULES ============
function Formules() {
  const formules = [
    {
      id: 'eclat',
      name: 'Éclat d\'Amour',
      price: '1300',
      description: 'L\'essentiel pour une soirée réussie',
      features: [
        'Sonorisation cocktail (enceinte batterie)',
        'Sonorisation complète repas & dancefloor',
        'Animation interactive (quiz, photo-live)',
        '2 micros sans fil',
        '4 éclairages robotisés',
        '4 totems LED vintage',
        'Vidéoprojecteur + écran',
        'Accompagnement témoins/convives',
        'Groupe WhatsApp dédié',
      ],
      popular: false,
    },
    {
      id: 'reve',
      name: 'Rêve en Blanc',
      price: '1590',
      description: 'Les effets de lumière et la première danse',
      features: [
        'Tout de la formule Éclat d\'Amour',
        'Ambiance salle RGBW (6 projecteurs)',
        'Boule à facettes 50cm',
        'Machine à fumée lourde',
        '2 lanceurs étincelles froides',
        'Livre d\'Or Audio (téléphone rétro à messages)',
      ],
      popular: true,
    },
    {
      id: 'conte',
      name: 'Conte de Fées',
      price: '1790',
      description: 'L\'expérience complète et magique',
      features: [
        'Tout de la formule Rêve en Blanc',
        'Photo-booth vintage',
        'Appareil reflex + écran tactile 15"',
        '150 impressions incluses',
      ],
      popular: false,
    },
  ];

  return (
    <section id="formules" className="py-10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="section-title text-white mb-2">
            Nos <span className="text-gradient-gold">Formules</span>
          </h2>
          <p className="text-[#888]">
            Prestations sur-mesure pour s&apos;adapter à vos envies et votre budget —{' '}
            <Link href="/tarifs-dj-mariage" className="text-[#c9a227] hover:underline">
              comprendre nos tarifs en détail
            </Link>
          </p>
        </div>

        {/* Cards Formules */}
        <div className="rail grid md:grid-cols-3 gap-4 max-sm:pt-4">
          {formules.map((formule) => (
            <div
              key={formule.name}
              className={`formule relative flex flex-col card-dark p-6 hover:border-[#c9a227]/40 transition-all duration-300 ${
                formule.popular ? 'vedette' : ''
              }`}
            >
              {formule.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#c9a227] text-[#0a0a0a] text-xs font-semibold uppercase tracking-wider rounded-full">
                  La plus demandée
                </div>
              )}

              <h3 className="font-[family-name:var(--font-display)] text-2xl text-white mb-2">
                {formule.name}
              </h3>
              <p className="text-sm text-[#888] mb-6">{formule.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-[family-name:var(--font-display)] text-[#c9a227]">
                  {formule.price}
                </span>
                <span className="text-[#888] ml-2">€ TTC<span className="text-[#c9a227] font-semibold align-super text-base ml-0.5">*</span></span>
              </div>

              <ul className="space-y-2 mb-5">
                {formule.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[#aaa]">
                    <Check size={16} className="text-[#c9a227] mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                data-formule={formule.id}
                className={formule.popular ? 'btn-gold mt-auto w-full text-center block' : 'btn-outline mt-auto w-full text-center block'}
              >
                Choisir cette formule
              </a>
            </div>
          ))}
        </div>

        {/* Note kilométrage — se rapporte à l'astérisque des 3 formules. */}
        <div className="mt-5 rounded-lg border border-[#c9a227]/40 bg-[#1a1a2e] px-5 py-4">
          <p className="text-sm text-[#e8e8ea] leading-relaxed">
            <span className="text-[#c9a227] font-semibold">*&nbsp;Frais de déplacement</span> — Tarifs incluant
            jusqu&apos;à <strong className="text-white">100&nbsp;km aller-retour</strong> au départ de
            Bains-sur-Oust&nbsp;(35), la distance exacte étant calculée selon l&apos;adresse du lieu de réception. Au-delà,{' '}
            <strong className="text-white">0,66&nbsp;€/km</strong> supplémentaire, précisé
            sur le devis.
          </p>
        </div>

        {/* Cérémonie Laïque */}
        <div className="mt-8">
          <div className="text-center mb-4">
            <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl text-white mb-1">
              Cérémonie de mariage en plein air
            </h3>
            <p className="text-[#888]">Formule cérémonie laïque</p>
          </div>

          <div className="card-dark overflow-hidden hover:border-[#c9a227]/40 transition-all duration-300">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image */}
              <LightboxTrigger
                src="/images/prestations/ceremonie-cedre-guerande-2025.webp"
                alt="Cérémonie laïque en plein air sonorisée par MG Events, à Guérande"
                className="relative h-72 lg:h-auto min-h-[300px] cursor-zoom-in"
              >
                <Image
                  src="/images/prestations/ceremonie-cedre-guerande-2025.webp"
                  alt="Cérémonie laïque en plein air sonorisée par MG Events, à Guérande"
                  fill
                  className="object-cover"
                />
              </LightboxTrigger>
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <p className="text-sm text-[#c9a227] uppercase tracking-wider">Matériel inclus</p>
                  <div className="text-right">
                    <span className="text-3xl font-[family-name:var(--font-display)] text-[#c9a227]">180</span>
                    <span className="text-[#888] ml-2">€ TTC</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {[
                    '1 enceinte JBL EON ONE MK2 sur batterie',
                    '2 micros sans fil et/ou 2 micros cravate',
                    '1 table de mixage avec connexion ordinateur/tablette',
                    '2 techniciens dédiés le temps de la cérémonie',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#aaa]">
                      <Check size={16} className="text-[#c9a227] mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-[#888] leading-relaxed mb-4">
                  Le tout intégralement sur batterie pour vous offrir le cadre de votre choix.
                </p>
                <p className="text-sm text-[#c9a227] font-medium">
                  La cérémonie doit être sur le même lieu de réception. Officiant non compris.
                </p>
              </div>
            </div>
          </div>

          {/* Description détaillée */}
          <details className="mt-3 card-dark px-5 group">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[#c9a227] [&::-webkit-details-marker]:hidden">
              Le déroulé musical de votre cérémonie
              <ChevronDown size={20} aria-hidden="true" className="transition-transform group-open:rotate-180" />
            </summary>
            <p className="text-[#aaa] leading-relaxed mb-6">
              Afin de faire de cette cérémonie un moment unique, rempli d&apos;émotion et de douceur,
              une attention particulière a été portée à l&apos;univers musical qui l&apos;accompagne.
              La musique, véritable fil conducteur de cette célébration, a été choisie pour refléter
              l&apos;histoire, les valeurs et l&apos;amour qui unissent aujourd&apos;hui nos marié(e)s.
            </p>

            <p className="text-[#aaa] leading-relaxed mb-6">
              Dès l&apos;arrivée des invités, une ambiance chaleureuse et harmonieuse vous accueillera,
              grâce à une sélection de morceaux doux et instrumentaux, soigneusement diffusés en fond sonore.
              Le système de sonorisation a été installé de manière à garantir une écoute claire et agréable
              pour tous, tout en préservant l&apos;intimité des lieux.
            </p>

            <p className="text-sm text-[#c9a227] uppercase tracking-wider mb-4">
              Chaque moment clé accompagné musicalement
            </p>

            <ul className="space-y-4 mb-6">
              {[
                { moment: 'L\'entrée des marié(e)s', desc: 'portée par une mélodie choisie spécialement pour symboliser leur engagement.' },
                { moment: 'Les lectures et discours', desc: 'soutenus par une ambiance musicale légère, afin de laisser les mots résonner pleinement.' },
                { moment: 'L\'échange des vœux et des alliances', desc: 'moment intime sublimé par une musique douce, comme un murmure au cœur.' },
                { moment: 'La sortie des marié(e)s', desc: 'célébrée par un morceau joyeux et lumineux, pour inviter à la fête.' },
              ].map((item) => (
                <li key={item.moment} className="text-sm text-[#aaa]">
                  <span className="text-white font-medium">{item.moment}</span> — {item.desc}
                </li>
              ))}
            </ul>

            <p className="text-[#888] text-sm italic border-l-2 border-[#c9a227]/30 pl-4">
              Tout au long de la cérémonie, la musique et la sonorisation seront gérées avec discrétion
              et professionnalisme. Notre souhait est que chaque note accompagne votre cœur, sans jamais le précéder.
            </p>
          </details>
        </div>

        {/* Encart informations pratiques */}
        <div className="mt-8 card-dark p-6 border-[#c9a227]/30 hover:border-[#c9a227]/50 transition-all duration-300">
          <h3 className="font-[family-name:var(--font-display)] text-xl text-white mb-6 flex items-center gap-3">
            <Sparkles size={24} className="text-[#c9a227]" />
            Informations pratiques
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Check size={18} className="text-[#c9a227] mt-0.5 shrink-0" />
                <p className="text-[#aaa] text-sm leading-relaxed">
                  <span className="text-white font-medium">Toutes nos formules</span> incluent la prestation du vin d&apos;honneur jusqu&apos;à 4h du matin.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Check size={18} className="text-[#c9a227] mt-0.5 shrink-0" />
                <p className="text-[#aaa] text-sm leading-relaxed">
                  <span className="text-white font-medium">Mariage de journée ?</span> Formule adaptée sur demande — <a href="#contact" className="text-[#c9a227] hover:underline">contactez-nous</a>.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Check size={18} className="text-[#c9a227] mt-0.5 shrink-0" />
                <p className="text-[#aaa] text-sm leading-relaxed">
                  <span className="text-white font-medium">Temps d&apos;installation :</span> environ 1h30. Montage la veille de préférence, ou le matin selon l&apos;accès à la salle.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-[#c9a227] mt-0.5 shrink-0" />
                <p className="text-[#aaa] text-sm leading-relaxed">
                  <span className="text-white font-medium">Plus d&apos;infos ?</span> N&apos;hésitez pas à nous contacter via le <a href="#contact" className="text-[#c9a227] hover:underline">formulaire de contact</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ TESTIMONIALS ============
function Testimonials() {
  const testimonials = [
    {
      name: 'Sam & Flo',
      text: 'Guillaume et Laurence, nous vous remercions infiniment pour votre gentillesse, professionnalisme et écoute. Tout y était, c\'était parfait ! Nos invités se sont éclatés. On vous recommande à 200% !',
      platform: 'Mariages.net',
    },
    {
      name: 'Michael S.',
      text: 'Superbe ambiance, son et lumières de très bonnes qualités. Vous cherchez un DJ à la hauteur de votre événement, ne cherchez plus ! Rien à redire, tout a été fait avec beaucoup de professionnalisme.',
      platform: 'Facebook',
    },
    {
      name: 'Morane & Kevin',
      text: 'Superbe prestation ! Les invités ont été conquis et ont enflammé le dancefloor, toutes générations confondues, jusqu\'au bout de la nuit !',
      platform: 'Mariages.net',
    },
    {
      name: 'Cindy D.',
      text: 'Un grand merci à Guillaume pour son professionnalisme, son écoute, sa disponibilité et sa gentillesse ! Nous sommes ravis de l\'avoir choisi pour notre mariage.',
      platform: 'Facebook',
    },
    {
      name: 'Pauline & Nicolas',
      text: 'Si vous cherchez un DJ, prenez-le les yeux fermés. Nous n\'avons eu que des super retours des invités.',
      platform: 'Mariages.net',
    },
    {
      name: 'Jennifer B.',
      text: 'Je recommande fortement ! Personnes très agréables et ambiance assurée ! MERCI pour cette magnifique soirée !',
      platform: 'Facebook',
    },
  ];

  return (
    <section id="testimonials" className="py-10 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a227]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a227]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="section-title text-white mb-4">
            Ils nous ont fait <span className="text-gradient-gold">confiance</span>
          </h2>

          {/* Stats summary */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-6 text-[#aaa]">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#c9a227" className="text-[#c9a227]" />
                ))}
              </div>
              <span className="text-white font-semibold">45 avis</span>
              <span className="text-sm">5 étoiles</span>
            </div>
            <span className="hidden sm:inline text-[#c9a227]">•</span>
            <span className="text-sm"><strong className="text-white">100%</strong> recommandé</span>
          </div>

          {/* Platform Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.mariages.net/musique-mariage/mg-events-animation--e233666"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-[#c9a227]/30 rounded-full hover:border-[#c9a227]/60 transition-colors text-sm"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#c9a227" className="text-[#c9a227]" />
                ))}
              </div>
              <span className="text-white font-medium">5/5 Mariages.net</span>
              <span className="text-[#888]">(18 avis)</span>
            </a>
            <a
              href="https://www.facebook.com/MGevents35/reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-[#3b5998]/30 rounded-full hover:border-[#3b5998]/60 transition-colors text-sm"
            >
              <svg className="w-4 h-4 text-[#3b5998]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="text-white font-medium">100% recommandé</span>
              <span className="text-[#888]">(27 avis)</span>
            </a>
          </div>
        </div>

        {/* Testimonial grid - 3 columns on large screens */}
        <div className="rail grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="avis card-dark p-5 relative hover:border-[#c9a227]/40 transition-all duration-300">
              <Quote size={24} className="absolute top-4 right-4 text-[#c9a227]/10" />
              {/* Stars */}
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#c9a227" className="text-[#c9a227]" />
                ))}
              </div>
              <p className="text-[#aaa] text-sm leading-relaxed mb-4 relative z-10">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c9a227] to-[#9a7b1a] flex items-center justify-center">
                    <span className="text-[#0a0a0a] text-xs font-semibold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <span className="text-white text-sm font-medium">{testimonial.name}</span>
                </div>
                <span className="text-[#8a8a8a] text-xs">— {testimonial.platform}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ GALLERY ============
function Gallery() {
  const images = [
    { src: '/images/gallery-1.jpg', alt: 'Première danse sur un nuage de fumée lourde, faisceaux violets et dorés' },
    photos.taupontMur,
    photos.josselin,
    photos.bouexiere,
    photos.rieux,
    photos.plelan,
    photos.guignenTable,
    photos.lizio,
    photos.nivillac,
    photos.sorinieres,
    photos.carnac,
    photos.lanrodec,
    photos.bruc,
    photos.plouegat,
    photos.cosseRegie,
    photos.fay,
  ];

  return (
    <section id="gallery" className="py-10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="section-title text-white mb-2">
            Nos <span className="text-gradient-gold">prestations</span> en images
          </h2>
          <p className="text-[#888]">
            Des ambiances uniques pour des moments inoubliables
          </p>
        </div>

        {/* Gallery Grid - Balanced 4 columns */}
        <div className="rail grid sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {images.map((image, index) => (
            <LightboxTrigger
              key={index}
              src={image.src}
              alt={image.alt}
              className="relative overflow-hidden rounded-lg border border-[#c9a227]/10 group cursor-zoom-in"
            >
              <div className="relative aspect-[4/5] lg:aspect-square">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 25vw, 13vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </LightboxTrigger>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ PHOTOBOOTH ============
function Photobooth() {
  return (
    <section id="photobooth" className="py-10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header compact */}
        <div className="text-center mb-6">
          <h2 className="section-title text-white mb-2">
            Notre <span className="text-gradient-gold">Photobooth</span> Vintage
          </h2>
          <p className="text-[#888]">Capturez l&apos;instant avec notre poste TSF des années 60</p>
        </div>

        {/* Layout principal */}
        <div className="panneau grid lg:grid-cols-3 gap-6">
          {/* Photos à gauche */}
          <div className="lg:col-span-2 grid grid-cols-3 gap-3">
            {/* Main photo */}
            <LightboxTrigger
              src="/images/prestations/neon-photobooth-saint-jean-la-poterie-2026.webp"
              alt="Photobooth MG Events et son néon lumineux, à Saint-Jean-la-Poterie"
              className="relative rounded-lg overflow-hidden border border-[#c9a227]/10 group cursor-zoom-in"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/prestations/neon-photobooth-saint-jean-la-poterie-2026.webp"
                  alt="Photobooth MG Events et son néon lumineux, à Saint-Jean-la-Poterie"
                  fill
                  className="object-cover"
                />
              </div>
            </LightboxTrigger>
            {/* Thumbnails */}
            <LightboxTrigger
              src="/images/photobooth-1.jpg"
              alt="Photobooth vintage TSF années 60 - mariage Bretagne MG Events"
              className="relative rounded-lg overflow-hidden border border-[#c9a227]/10 cursor-zoom-in"
            >
              <div className="relative aspect-[4/5]">
                <Image src="/images/photobooth-1.jpg" alt="Photobooth vintage TSF années 60 - mariage Bretagne MG Events" fill className="object-cover" />
              </div>
            </LightboxTrigger>
            <LightboxTrigger
              src="/images/photobooth-3.jpg"
              alt="Photobooth vintage TSF - impressions photos instantanées mariage"
              className="relative rounded-lg overflow-hidden border border-[#c9a227]/10 cursor-zoom-in"
            >
              <div className="relative aspect-[4/5]">
                <Image src="/images/photobooth-3.jpg" alt="Photobooth vintage TSF - impressions photos instantanées mariage" fill className="object-cover" />
              </div>
            </LightboxTrigger>
          </div>

          {/* Infos à droite */}
          <div className="space-y-4">
            {/* Description */}
            <div className="card-dark p-6 hover:border-[#c9a227]/40 transition-all duration-300">
              <p className="text-[#aaa] text-sm leading-relaxed mb-4">
                Appareil reflex professionnel, écran tactile 15&quot; et imprimante instantanée.
                Vos invités repartent avec leurs souvenirs imprimés sur place.
              </p>
              <ul className="space-y-2">
                {['150 impressions incluses', 'Personnalisation avec vos prénoms'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#aaa]">
                    <Check size={14} className="text-[#c9a227]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Inclus Conte de Fées */}
            <div className="card-dark p-4 hover:border-[#c9a227]/40 transition-all duration-300">
              <p className="text-xs text-[#c9a227] uppercase tracking-wider mb-1">Inclus dans</p>
              <p className="text-white font-[family-name:var(--font-display)]">Conte de Fées</p>
            </div>

            {/* Location seule */}
            <div className="card-dark p-4 border-[#c9a227]/30 hover:border-[#c9a227]/50 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#c9a227] uppercase tracking-wider mb-1">Location seule</p>
                  <p className="text-[#888] text-xs">150 tirages inclus</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-[family-name:var(--font-display)] text-[#c9a227]">240</span>
                  <span className="text-[#888] text-sm">€</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ ANIMAJET ============
function AnimaJet() {
  const features = [
    {
      icon: Share2,
      title: 'Partage de photos en temps réel',
      description: 'Vos invités partagent leurs plus beaux moments instantanément sur grand écran. Toute la soirée capturée, tous ensemble.',
    },
    {
      icon: Monitor,
      title: 'Diaporama sur grand écran',
      description: 'Les photos de vos invités défilent en direct sur grand écran, créant une ambiance unique et participative tout au long de la soirée.',
    },
    {
      icon: HelpCircle,
      title: 'Jeux interactifs',
      description: 'Quizz, Photo Mystère, Roue de la fortune… Des animations originales qui fera deviner vos invités et créera des moments de complicité inoubliables.',
    },
    {
      icon: Printer,
      title: 'Impression photo instantanée',
      description: 'Vos invités impriment leurs photos directement depuis leur téléphone ! Mode auto ou validation manuelle, vous gardez le contrôle.',
      isNew: true,
      note: 'Disponible avec la formule Conte de Fées ou Photobooth en option',
    },
    {
      icon: ListMusic,
      title: 'Blind Test intégré',
      description: 'Créez des quizz musicaux en 2 clics ! Ajoutez un extrait audio à vos questions, la musique se lance automatiquement quand la bonne réponse s\'affiche.',
      isNew: true,
    },
  ];

  return (
    <section id="animajet" className="py-10 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#c9a227]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c9a227]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header avec logo */}
        <div className="grid lg:grid-cols-[1fr_2fr] gap-6 items-center mb-6">
          {/* Logo côté */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-[#c9a227]/10 rounded-full blur-3xl" />
              <Image
                src="/images/animajet-logo.png"
                alt="AnimaJet - plateforme d'animations interactives conçue et développée par MG Events pour mariages en Bretagne"
                width={260}
                height={173}
                className="relative"
              />
            </div>
          </div>

          {/* Texte côté */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#c9a227]/20 to-[#c9a227]/10 border border-[#c9a227]/30 rounded-full mb-6">
              <Zap size={16} className="text-[#c9a227]" />
              <span className="text-[#c9a227] text-sm font-medium">Conçu &amp; développé par MG Events</span>
            </div>

            <h2 className="section-title text-white mb-4">
              Animations <span className="text-gradient-gold">Interactives</span>
            </h2>

            <p className="text-[#888] mb-6">
              Notre plateforme maison, qui évolue sans cesse
            </p>

            <p className="text-[#aaa] leading-relaxed">
              Offrez à vos invités une expérience inédite grâce à <span className="text-[#c9a227] font-medium">AnimaJet</span>,
              notre plateforme d&apos;animation interactive. Partage de photos, diaporama, jeux interactifs, impression photo et maintenant <span className="text-[#c9a227] font-medium">Blind Test</span> — tout pour une soirée inoubliable.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="rail grid md:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="card-dark p-5 h-full hover:border-[#c9a227]/40 transition-all duration-300 relative overflow-hidden">
                {/* Badge Nouveau */}
                {'isNew' in feature && feature.isNew && (
                  <div className="absolute top-4 right-4 px-2.5 py-1 bg-gradient-to-r from-[#c9a227] to-[#d4af37] rounded-full">
                    <span className="text-[#0a0a0a] text-xs font-bold uppercase tracking-wider">Nouveau</span>
                  </div>
                )}

                {/* Icon with glow effect */}
                <div className="relative mb-3 flex justify-center md:justify-start">
                  <div className="absolute inset-0 bg-[#c9a227]/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-[#c9a227]/20 to-[#c9a227]/5 rounded-2xl flex items-center justify-center border border-[#c9a227]/20">
                    <feature.icon size={22} className="text-[#c9a227]" />
                  </div>
                </div>

                <h3 className="text-white font-[family-name:var(--font-display)] text-lg mb-2 text-center md:text-left">
                  {feature.title}
                </h3>
                <p className="text-[#888] text-sm leading-relaxed text-center md:text-left">
                  {feature.description}
                </p>
                {'note' in feature && feature.note && (
                  <p className="text-[#c9a227] text-xs mt-3 flex items-center gap-1 justify-center md:justify-start">
                    <Info size={12} />
                    {feature.note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Included notice */}
        <div className="card-dark p-6 border-[#c9a227]/30 text-center hover:border-[#c9a227]/50 transition-all duration-300">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-3">
              <Check size={24} className="text-[#c9a227]" />
              <p className="text-white text-lg font-[family-name:var(--font-display)]">
                AnimaJet <span className="text-[#c9a227]">inclus dans toutes nos formules</span>
              </p>
            </div>
            <span className="hidden sm:inline text-[#8a8a8a]">—</span>
            <p className="text-[#888]">
              Notre plateforme, conçue et développée par MG Events
            </p>
          </div>
        </div>

        {/* Lien vers le cluster AnimaJet */}
        <div className="text-center mt-6">
          <Link href="/animations-interactives-mariage" className="btn-gold inline-block">
            Découvrir toutes nos animations interactives →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ============ EFFETS & SOUVENIRS ============
function EffetsEtSouvenirs() {
  const couleurs = [
    { label: 'Rose', className: 'bg-pink-500' },
    { label: 'Bleu', className: 'bg-sky-500' },
    { label: 'Jaune', className: 'bg-yellow-400' },
    { label: 'Vert', className: 'bg-green-500' },
    { label: 'Violet', className: 'bg-violet-500' },
    { label: 'Orange', className: 'bg-orange-500' },
  ];
  const carte = 'card-dark overflow-hidden flex flex-col';
  const image = 'relative aspect-[16/9] cursor-zoom-in';
  const tailles = '(max-width: 1024px) 100vw, 33vw';

  return (
    <section className="py-10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-6">
          <h2 className="section-title text-white mb-2">
            Effets et <span className="text-gradient-gold">souvenirs</span>
          </h2>
          <p className="text-[#888]">Une ouverture de bal spectaculaire, une photo de groupe en couleurs, des messages à réécouter</p>
        </div>

        <div className="rail grid lg:grid-cols-3 gap-4">
          {/* Étincelles froides */}
          <article id="etincelles" className={carte}>
            <LightboxTrigger src="/mg/ouverture-1000.webp" alt="Étincelles froides pendant une ouverture de bal (image d'illustration)" className={image}>
              <Image src="/mg/ouverture-1000.webp" alt="Étincelles froides pendant une ouverture de bal (image d'illustration)" fill sizes={tailles} className="object-cover" />
            </LightboxTrigger>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-white mb-2">Étincelles froides</h3>
              <p className="text-[#aaa] text-sm leading-relaxed mb-3">
                Des fontaines d&apos;étincelles pour votre ouverture de bal, avec des machines professionnelles
                Mac Mah MAC SPARK 300 certifiées CE, utilisables en intérieur.
              </p>
              <ul className="space-y-1.5 mb-4 text-sm text-[#aaa]">
                {['Matériel conforme aux normes européennes', 'Mise en œuvre par des professionnels expérimentés', 'Incluses dès la formule Rêve en Blanc'].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck size={16} className="text-[#c9a227] mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 text-sm">
                <Link href="/etincelles-froides-mariage" className="text-[#c9a227] hover:underline py-1">Les étincelles froides en détail</Link>
                <Link href="/fumee-lourde-mariage" className="text-[#c9a227] hover:underline py-1">La fumée lourde</Link>
              </div>
            </div>
          </article>

          {/* Feu d'artifice de jour */}
          <article id="feu-artifice-jour" className={carte}>
            <LightboxTrigger src="/images/feu-artifice-jour-mariage.jpg" alt="Feu d'artifice de jour : jets de fumée colorée au-dessus d'une cérémonie de mariage" className={image}>
              <Image src="/images/feu-artifice-jour-mariage.jpg" alt="Feu d'artifice de jour : jets de fumée colorée au-dessus d'une cérémonie de mariage" fill sizes={tailles} className="object-cover" />
            </LightboxTrigger>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-baseline justify-between gap-3 mb-2">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-white">Feu d&apos;Artifice de Jour</h3>
                <span className="text-[#c9a227] font-[family-name:var(--font-display)] text-2xl whitespace-nowrap">180 €<span className="text-sm text-[#888]"> TTC</span></span>
              </div>
              <p className="text-[#aaa] text-sm leading-relaxed mb-3">
                Des <strong className="text-white">jets de fumée colorée</strong> à plusieurs mètres de hauteur, en plein jour :
                idéal pour la fin de la cérémonie laïque, la sortie des mariés ou la photo de groupe.
              </p>
              <p className="flex flex-wrap gap-x-3 gap-y-1 mb-3 text-sm text-[#aaa]">
                <span className="text-white">4 couleurs à choisir parmi 6 :</span>
                {couleurs.map((c) => (
                  <span key={c.label} className="inline-flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${c.className}`} />
                    {c.label}
                  </span>
                ))}
              </p>
              <p className="flex items-start gap-2 mb-4 text-sm text-[#c9a227]">
                <Lock size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                Réservé à nos clients, en complément d&apos;une formule. Non disponible seul.
              </p>
              <Link href="/feu-artifice-jour" className="mt-auto text-[#c9a227] text-sm hover:underline py-1">Le feu d&apos;artifice de jour en détail</Link>
            </div>
          </article>

          {/* Livre d'or audio */}
          <article id="livre-dor-audio" className={carte}>
            <LightboxTrigger src="/images/livre-dor-audio-mariage.jpg" alt="Livre d'or audio : téléphone rétro pour les messages vocaux des invités" className={image}>
              <Image src="/images/livre-dor-audio-mariage.jpg" alt="Livre d'or audio : téléphone rétro pour les messages vocaux des invités" fill sizes={tailles} className="object-cover" />
            </LightboxTrigger>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-baseline justify-between gap-3 mb-2">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-white">Livre d&apos;Or Audio</h3>
                <span className="text-[#c9a227] font-[family-name:var(--font-display)] text-2xl whitespace-nowrap">40 €</span>
              </div>
              <p className="text-[#aaa] text-sm leading-relaxed mb-3">
                Un <strong className="text-white">téléphone rétro</strong> sur une jolie table : vos invités décrochent et laissent
                un <strong className="text-white">message vocal</strong>. Une déclaration, une anecdote, des rires à réécouter des années plus tard.
              </p>
              <ul className="space-y-1.5 mb-4 text-sm text-[#aaa]">
                {['Téléphone fourni, prêt à l’emploi', 'Tous les messages remis après le mariage', 'Inclus dans Rêve en Blanc et Conte de Fées, 40 € en location seule'].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Heart size={16} className="text-[#c9a227] mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/livre-dor-audio" className="mt-auto text-[#c9a227] text-sm hover:underline py-1">Le Livre d&apos;Or Audio en détail</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

// ============ AUTRES EVENEMENTS ============
function AutresEvenements() {
  const events = [
    { icon: Cake, title: 'Anniversaire', description: 'Ambiance sur-mesure', href: '/dj-anniversaire-bretagne' },
    { icon: Mic2, title: 'Karaoké', description: 'Soirées inoubliables', href: '#contact' },
    { icon: Building2, title: 'CE / Entreprise', description: 'Séminaires, galas', href: '/dj-soiree-entreprise' },
    { icon: GlassWater, title: 'Soirée privée', description: 'Bar, discothèque', href: '#contact' },
  ];

  return (
    <section id="autres-evenements" className="py-10 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header + Events Grid inline */}
        <div className="grid lg:grid-cols-3 gap-8 mb-5">
          {/* Header */}
          <div>
            <h2 className="section-title text-white mb-2">
              Autres <span className="text-gradient-gold">événements</span>
            </h2>
            <p className="text-[#888] text-sm">
              Notre expertise au service de toutes vos célébrations
            </p>
          </div>

          {/* Events Grid */}
          <div className="evenements lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {events.map((event, index) => (
              <Link key={index} href={event.href} className="card-dark p-4 text-center hover:border-[#c9a227]/40 transition-all duration-300">
                <event.icon size={28} className="text-[#c9a227] mx-auto mb-2" />
                <h3 className="text-white text-sm font-medium mb-1">{event.title}</h3>
                <p className="text-[#888] text-xs">{event.description}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Forfait Anniversaire */}
        <div className="card-dark p-6 border-[#c9a227]/30 hover:border-[#c9a227]/50 transition-all duration-300">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Cake size={32} className="text-[#c9a227] shrink-0" />
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-white font-[family-name:var(--font-display)] text-lg">Forfait Anniversaire</h3>
                  <span className="px-2 py-0.5 bg-[#c9a227]/20 border border-[#c9a227]/30 rounded-full text-[#c9a227] text-xs">
                    Oct-Avril
                  </span>
                </div>
                <p className="text-[#888] text-sm">Animation complète + vidéo projecteur • <span className="text-[#8a8a8a] italic">Détails sur demande</span></p>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-[#888] text-xs">À partir de</p>
                <span className="text-3xl font-[family-name:var(--font-display)] text-[#c9a227]">600</span>
                <span className="text-[#888] text-sm">€</span>
              </div>
              <a href="#contact" className="btn-gold whitespace-nowrap">Devis</a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// ============ ZONES DJ MARIAGE BRETAGNE (SEO) ============
function ZonesMariage() {
  // Départements — ordonnés par proximité réelle avec Redon (35).
  // Recentrage géo juillet 2026 : Finistère (29) et Mayenne (53) retirés
  // (trop loin de Redon) — ne plus les réintroduire ici.
  const departements = [
    { label: 'Morbihan (56)', href: '/dj-mariage-morbihan', sousEtude: false },
    { label: 'Ille-et-Vilaine (35)', href: '/dj-mariage-ille-et-vilaine', sousEtude: false },
    { label: 'Loire-Atlantique (44)', href: '/dj-mariage-loire-atlantique', sousEtude: false },
  ];

  // Villes situées dans le rayon approximatif de 100 km autour de Bains-sur-Oust, triées
  // par distance routière approximative. Le maillage site-wide de la page
  // d'accueil est volontairement concentré ici pour limiter la dilution
  // géographique ; les villes plus lointaines (Vitré, Lorient, Saint-Malo…)
  // restent accessibles via les pages départementales et /zones-intervention.
  const villesMariage = [
    { name: 'Redon', slug: 'redon' },
    { name: 'Ploërmel', slug: 'ploermel' },
    { name: 'Saint-Nazaire', slug: 'saint-nazaire' },
    { name: 'Vannes', slug: 'vannes' },
    { name: 'Guérande', slug: 'guerande' },
    { name: 'Rennes', slug: 'rennes' },
    { name: 'La Baule', slug: 'la-baule' },
    { name: 'Auray', slug: 'auray' },
    { name: 'Nantes', slug: 'nantes' },
    { name: 'La Trinité-sur-Mer', slug: 'la-trinite-sur-mer' },
    { name: 'Pontivy', slug: 'pontivy' },
  ];

  // Animation Anniversaire — secteurs du rayon approximatif de 100 km uniquement
  const villesAnniversaire = [
    { name: 'Vannes', slug: 'vannes' },
    { name: 'Rennes', slug: 'rennes' },
    { name: 'Nantes', slug: 'nantes' },
  ];

  // DJ Soirée Entreprise — secteurs du rayon approximatif de 100 km uniquement
  const villesEntreprise = [
    { name: 'Vannes', slug: 'vannes' },
    { name: 'Rennes', slug: 'rennes' },
    { name: 'Nantes', slug: 'nantes' },
    { name: 'Saint-Nazaire', slug: 'saint-nazaire' },
    { name: 'Saint-Malo', slug: 'saint-malo' },
  ];

  return (
    <section id="zones" className="py-10 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Titre principal */}
        <div className="text-center mb-6">
          <div className="gold-line mx-auto mb-6"></div>
          <h2 className="section-title text-white mb-4">
            Votre DJ Mariage <span className="text-gradient-gold">autour de Redon</span>
          </h2>
          <p className="text-[#888] max-w-5xl mx-auto">
            MG Events est basé à <strong className="text-white">Bains-sur-Oust (35)</strong>, près de Redon, et intervient prioritairement dans
            les secteurs de l&apos;Ille-et-Vilaine, de la Loire-Atlantique et du Morbihan situés dans un rayon
            approximatif de 100 km autour de Bains-sur-Oust.
          </p>
          <p className="text-[#8a8a8a] text-sm max-w-5xl mx-auto mt-3">
            Les forfaits incluent jusqu&apos;à <strong className="text-white">100 km aller-retour</strong> au départ de
            Bains-sur-Oust. La distance exacte est calculée selon l&apos;adresse du lieu de réception ; au-delà,{' '}
            <strong className="text-white">0,66 €/km</strong> supplémentaire, précisé sur le devis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        {/* Par département */}
        <div className="card-dark p-5">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <MapPin size={20} className="text-[#c9a227]" />
            DJ Mariage par département
          </h3>
          <div className="flex flex-wrap gap-2">
            {departements.map((dept) => (
              <Link
                key={dept.href}
                href={dept.href}
                className="card-dark px-4 py-2 text-center hover:border-[#c9a227]/40 transition-all duration-300"
              >
                <span className="text-[#aaa] hover:text-[#c9a227] text-sm block">{dept.label}</span>
                {dept.sousEtude && (
                  <span className="text-[11px] text-[#8a8a8a] uppercase tracking-wider mt-1 block">Sur étude</span>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Par ville - DJ Mariage (secteur habituel) */}
        <div className="card-dark p-5">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Music size={20} className="text-[#c9a227]" />
            DJ Mariage par ville
          </h3>
          <div className="flex flex-wrap gap-2">
            {villesMariage.map((ville) => (
              <Link
                key={ville.slug}
                href={`/dj-mariage/${ville.slug}`}
                className="px-4 py-2 bg-[#1a1a1a] border border-[#c9a227]/20 rounded-full text-[#aaa] hover:text-[#c9a227] hover:border-[#c9a227]/40 transition-all duration-300 text-sm"
              >
                {ville.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Animation Anniversaire */}
        <div className="card-dark p-5">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Cake size={20} className="text-[#c9a227]" />
            Animation Anniversaire
          </h3>
          <div className="flex flex-wrap gap-2">
            {villesAnniversaire.map((ville) => (
              <Link
                key={ville.slug}
                href={`/animation-anniversaire/${ville.slug}`}
                className="px-4 py-2 bg-[#1a1a1a] border border-[#c9a227]/20 rounded-full text-[#aaa] hover:text-[#c9a227] hover:border-[#c9a227]/40 transition-all duration-300 text-sm"
              >
                {ville.name}
              </Link>
            ))}
          </div>
        </div>

        {/* DJ Soirée Entreprise */}
        <div className="card-dark p-5">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Building2 size={20} className="text-[#c9a227]" />
            DJ Soirée Entreprise
          </h3>
          <div className="flex flex-wrap gap-2">
            {villesEntreprise.map((ville) => (
              <Link
                key={ville.slug}
                href={`/dj-soiree-entreprise/${ville.slug}`}
                className="px-4 py-2 bg-[#1a1a1a] border border-[#c9a227]/20 rounded-full text-[#aaa] hover:text-[#c9a227] hover:border-[#c9a227]/40 transition-all duration-300 text-sm"
              >
                {ville.name}
              </Link>
            ))}
          </div>
        </div>

        </div>

        {/* Prestations plus éloignées */}
        <div className="mb-6 rounded-lg border border-[#c9a227]/25 bg-[#0a0a0a] px-5 py-4">
          <p className="text-sm text-[#aaa] leading-relaxed">
            <span className="text-[#c9a227] font-semibold">Votre lieu est plus éloigné ?</span> Pour les lieux situés
            en dehors de notre zone habituelle (Côtes-d&apos;Armor, Lorient, nord et est de l&apos;Ille-et-Vilaine…), les
            prestations sont étudiées au cas par cas selon la date, la formule choisie et les contraintes logistiques.
            Des frais de déplacement et, si nécessaire, d&apos;hébergement sont précisés sur le devis.{' '}
            <Link href="/zones-intervention" className="text-[#c9a227] hover:underline">
              Voir le détail des zones
            </Link>
            .
          </p>
        </div>

        {/* CTA vers page complète */}
        <div className="text-center mt-5">
          <Link
            href="/zones-intervention"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#c9a227]/40 rounded-lg text-[#c9a227] hover:bg-[#c9a227]/10 hover:border-[#c9a227] transition-all duration-300"
          >
            Voir toutes nos zones d&apos;intervention
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ============ FOOTER ============
function Footer() {
  // Ordonnés par proximité réelle avec Redon (35)
  const zones = [
    { label: 'Morbihan', href: '/dj-mariage-morbihan' },
    { label: 'Ille-et-Vilaine', href: '/dj-mariage-ille-et-vilaine' },
    { label: 'Loire-Atlantique', href: '/dj-mariage-loire-atlantique' },
  ];

  // Maillage site-wide recentré sur le rayon approximatif de 100 km autour de Bains-sur-Oust.
  const villesMariage = [
    { name: 'Redon', slug: 'redon' },
    { name: 'Ploërmel', slug: 'ploermel' },
    { name: 'Vannes', slug: 'vannes' },
    { name: 'Saint-Nazaire', slug: 'saint-nazaire' },
    { name: 'Rennes', slug: 'rennes' },
    { name: 'Nantes', slug: 'nantes' },
    { name: 'La Baule', slug: 'la-baule' },
    { name: 'Auray', slug: 'auray' },
  ];

  return (
    <footer className="py-10 bg-[#0a0a0a] border-t border-[#c9a227]/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8 mb-6">
          {/* Logo & Contact */}
          <div className="md:col-span-1">
            <Image
              src="/images/logo.png"
              alt="MG Events Animation DJ Mariage Bretagne"
              width={120}
              height={48}
              className="h-12 w-auto mb-4"
            />
            <p className="text-[#888] text-sm mb-4">DJ animateur mariage en Bretagne, 25 ans d&apos;expérience.</p>
            <p className="text-[#888] text-sm">
              <a href="tel:+33648106166" className="inline-block py-1 text-[#c9a227] hover:underline">06 48 10 61 66</a><br />
              <a href="mailto:mg.events35@gmail.com" className="inline-block py-1 text-[#c9a227] hover:underline">mg.events35@gmail.com</a>
            </p>
          </div>

          {/* Zones départements */}
          <div>
            <h4 className="text-white font-medium mb-4">Par département</h4>
            <ul className="space-y-2">
              {zones.map((zone) => (
                <li key={zone.href}>
                  <Link href={zone.href} className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">
                    DJ Mariage {zone.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/zones-intervention" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">
                  Zones &amp; frais de déplacement
                </Link>
              </li>
              <li>
                <Link href="/dj-mariage-bretagne" className="text-[#c9a227] text-sm hover:underline">
                  Notre prestation DJ pour votre mariage →
                </Link>
              </li>
            </ul>
          </div>

          {/* Zones villes */}
          <div>
            <h4 className="text-white font-medium mb-4">Par ville</h4>
            <ul className="space-y-2">
              {villesMariage.map((ville) => (
                <li key={ville.slug}>
                  <Link href={`/dj-mariage/${ville.slug}`} className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">
                    DJ Mariage {ville.name}
                  </Link>
                </li>
              ))}
              <li><Link href="/zones-intervention" className="text-[#c9a227] text-sm hover:underline">Toutes nos zones →</Link></li>
            </ul>
          </div>

          {/* Prestations */}
          <div>
            <h4 className="text-white font-medium mb-4">Prestations</h4>
            <ul className="space-y-2">
              <li><Link href="/tarifs-dj-mariage" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Tarifs DJ mariage</Link></li>
              <li><Link href="/photobooth-mariage" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Photobooth mariage</Link></li>
              <li><Link href="/sonorisation-ceremonie-laique" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Cérémonie laïque</Link></li>
              <li><Link href="/fumee-lourde-mariage" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Fumée lourde</Link></li>
              <li><Link href="/etincelles-froides-mariage" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Étincelles froides</Link></li>
              <li><Link href="/dj-soiree-entreprise" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Soirée entreprise</Link></li>
              <li><Link href="/dj-anniversaire-bretagne" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Anniversaire</Link></li>
            </ul>
          </div>

          {/* Blog */}
          <div>
            <h4 className="text-white font-medium mb-4">Blog</h4>
            <ul className="space-y-2">
              <li><Link href="/blog/comment-choisir-dj-mariage-bretagne" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Choisir son DJ mariage</Link></li>
              <li><Link href="/blog/prix-dj-mariage-bretagne" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Prix d&apos;un DJ mariage</Link></li>
              <li><Link href="/blog/questions-a-poser-dj-mariage" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Questions à poser</Link></li>
              <li><Link href="/blog/ouverture-de-bal-conseils" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Ouverture de bal</Link></li>
              <li><Link href="/blog/planning-soiree-mariage" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Planning de soirée</Link></li>
              <li><Link href="/blog" className="text-[#c9a227] text-sm hover:underline">Tous les articles →</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-medium mb-4">Informations</h4>
            <ul className="space-y-2">
              <li><Link href="/livre-dor-audio" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Livre d&apos;Or Audio</Link></li>
              <li><Link href="/feu-artifice-jour" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Feu d&apos;Artifice de Jour</Link></li>
              <li><Link href="/animations-interactives-mariage" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Animations interactives</Link></li>
              <li><Link href="/qui-sommes-nous" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Qui sommes-nous</Link></li>
              <li><Link href="/philosophie" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Notre philosophie</Link></li>
              <li><Link href="/partenaires" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Nos partenaires</Link></li>
              <li><Link href="/mentions-legales" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Mentions légales</Link></li>
              <li><Link href="/cgv" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">CGV</Link></li>
              <li><Link href="/confidentialite" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">Confidentialité</Link></li>
              <li>
                <a href="https://www.facebook.com/MGevents35/" target="_blank" rel="noopener noreferrer" className="text-[#888] text-sm hover:text-[#c9a227] transition-colors">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#c9a227]/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#8a8a8a]">
            © {new Date().getFullYear()} MG Events Animation - DJ Mariage Bretagne - Tous droits réservés
          </p>
          <p className="text-xs text-[#8a8a8a]">
            Basés à Bains-sur-Oust (35), près de Redon • Redon • Ploërmel • Vannes • Saint-Nazaire • Rennes • Nantes
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============ PAGE ============
export default function Home() {
  return (
    <>
      <HomeHeader />
      <main>
        <Hero />
        <div className={`hab ${polices}`}>
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <linearGradient id="etoile-or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0c9" /><stop offset=".42" stopColor="#e8bf79" /><stop offset="1" stopColor="#a8742f" /></linearGradient>
        </svg>
        <QuickNav />
        <About />
        <NosServices />
        <Formules />
        <ExperienceMusicale />
        <Gallery />
        <Photobooth />
        <EffetsEtSouvenirs />
        <AnimaJet />
        <Testimonials />
        <AutresEvenements />
        <ContactSection />
        <ZonesMariage />
        </div>
      </main>
      <div className={`hab ${polices}`}>
        <Footer />
      </div>
    </>
  );
}
