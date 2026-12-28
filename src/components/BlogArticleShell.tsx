import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Clock, User, Mail } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { GUILLAUME_ID } from '@/lib/schema';
import Faq from '@/components/Faq';

const BASE = 'https://www.mg-events35.com';

interface Question {
  question: string;
  answer: string;
}

interface RelatedLink {
  href: string;
  title: string;
  desc: string;
}

interface BlogArticleShellProps {
  slug: string;
  h1: React.ReactNode;
  plainTitle: string; // pour le schema
  description: string;
  heroImage: string;
  heroAlt: string;
  date: string; // affiché (ex: "5 juin 2026")
  isoDate: string; // ex: "2026-06-05"
  updatedDate?: string; // affiché si le contenu a réellement changé
  updatedIsoDate?: string; // à fournir avec updatedDate
  readTime: string; // ex: "9 min"
  faqs?: Question[];
  related?: RelatedLink[];
  children: React.ReactNode;
}

export default function BlogArticleShell({
  slug,
  h1,
  plainTitle,
  description,
  heroImage,
  heroAlt,
  date,
  isoDate,
  updatedDate,
  updatedIsoDate,
  readTime,
  faqs = [],
  related = [],
  children,
}: BlogArticleShellProps) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: plainTitle,
    description,
    image: `${BASE}${heroImage}`,
    datePublished: isoDate,
    dateModified: updatedIsoDate ?? isoDate,
    author: { '@type': 'Person', '@id': GUILLAUME_ID, name: 'Guillaume', url: `${BASE}/qui-sommes-nous`, worksFor: { '@type': 'Organization', name: 'MG Events Animation' } },
    publisher: {
      '@type': 'Organization',
      name: 'MG Events Animation',
      logo: { '@type': 'ImageObject', url: `${BASE}/images/logo-mg-events.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE}/blog/${slug}` },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
      { '@type': 'ListItem', position: 3, name: plainTitle, item: `${BASE}/blog/${slug}` },
    ],
  };

  return (
    <div className="hab hab-int min-h-screen bg-[#0a0a0a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            }),
          }}
        />
      )}

      <SiteHeader active="blog" />

      {/* Hero */}
      <section className="relative pt-24">
        <div className="relative h-[260px] md:h-[340px]">
          <Image src={heroImage} alt={heroAlt} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        </div>
      </section>

      {/* Content */}
      <article className="relative -mt-28 pb-10">
        <div className="max-w-[86rem] mx-auto px-6">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_23rem] gap-x-10 gap-y-6 items-start">
          <div className="min-w-0">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[#888] hover:text-[#c9a227] transition-colors mb-5">
            <ArrowLeft size={16} />
            Retour au blog
          </Link>

          {/* Article header */}
          <div className="card-dark p-6 mb-5">
            <div className="flex items-center gap-4 text-sm text-[#666] mb-4">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {updatedDate ? `Mis à jour le ${updatedDate}` : date}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {readTime} de lecture
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl text-white mb-4">{h1}</h1>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#c9a227] flex items-center justify-center">
                <User size={20} className="text-[#0a0a0a]" />
              </div>
              <div>
                <p className="text-white font-medium">Guillaume</p>
                <p className="text-[#888] text-sm">MG Events Animation</p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="prose prose-invert max-w-none">
            <div className="text-[#aaa] text-[1.0625rem] leading-relaxed space-y-5">{children}</div>
          </div>

          {/* FAQ */}
          {faqs.length > 0 && (
            <div className="mt-8">
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-white mb-6">
                Questions <span className="text-[#c9a227]">fréquentes</span>
              </h2>
              <Faq items={faqs} />
            </div>
          )}

          </div>

          <aside className="space-y-5 lg:sticky lg:top-24">
          {/* CTA */}
          <div className="card-dark p-5 border-[#c9a227]/30 text-center">
            <h3 className="font-[family-name:var(--font-display)] text-xl text-white mb-4">
              Envie d&apos;un mariage <span className="text-[#c9a227]">vraiment original</span> ?
            </h3>
            <p className="text-[#888] mb-6">
              AnimaJet, photobooth vintage, quiz et blind test interactifs... Créons ensemble une soirée
              dont vos invités se souviendront. Devis gratuit sous 24h.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/animations-interactives-mariage" className="btn-outline">
                Découvrir AnimaJet
              </Link>
              <Link href="/#contact" className="btn-gold inline-flex items-center gap-2">
                <Mail size={16} />
                Demander un devis
              </Link>
            </div>
          </div>

          {/* Author */}
          <div className="card-dark p-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-[#c9a227] flex items-center justify-center">
                <User size={24} className="text-[#0a0a0a]" />
              </div>
              <div>
                <p className="text-white font-medium">Guillaume - MG Events Animation</p>
                <p className="text-[#888] text-sm">
                  DJ animateur depuis plus de 25 ans, créateur d&apos;AnimaJet, passionné par les mariages et les belles fêtes en Bretagne.
                </p>
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-xl text-white mb-6">Articles similaires</h3>
              <div className="grid gap-3">
                {related.map((r) => (
                  <Link key={r.href} href={r.href} className="card-dark p-4 hover:border-[#c9a227]/30 transition-colors">
                    <p className="text-white font-medium mb-1">{r.title}</p>
                    <p className="text-[#888] text-sm">{r.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
          </aside>
          </div>
        </div>
      </article>

      <SiteFooter />
    </div>
  );
}
