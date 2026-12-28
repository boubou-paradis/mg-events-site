'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Fleche from './Fleche';

const PRINCIPAL = [
  { href: '/dj-mariage-bretagne', label: 'Mariages' },
  { href: '/#services', label: 'Prestations' },
  { href: '/tarifs-dj-mariage', label: 'Tarifs' },
  { href: '/#about', label: 'À propos' },
];
const SUITE = [
  { href: '/zones-intervention', label: 'Zones d’intervention' },
  { href: '/blog', label: 'Blog' },
  { href: '/partenaires', label: 'Partenaires' },
];

// En-tête et menu téléphone de la direction 01 + 03
export default function EnTete() {
  const menu = useRef<HTMLDialogElement>(null);
  const fermer = () => menu.current?.close();
  return (
    <>
      <header className="tete">
        <Link className="brand" href="/" aria-label="MG Events Animation, accueil">MG Events<span>ANIMATION</span></Link>
        <nav aria-label="Principale">{PRINCIPAL.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</nav>
        <Link className="outline" href="/#contact">Demander un devis</Link>
        <button type="button" className="menu" aria-label="Ouvrir le menu" onClick={() => menu.current?.showModal()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 6H23M1 12H23M1 18H23" /></svg>
        </button>
      </header>
      <dialog ref={menu} aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) fermer(); }}>
        <button type="button" className="close" aria-label="Fermer" onClick={fermer}>✕</button>
        <nav aria-label="Menu">{[...PRINCIPAL, ...SUITE].map((l) => <Link key={l.href} href={l.href} onClick={fermer}>{l.label}</Link>)}</nav>
        <Link className="cta" href="/#contact" onClick={fermer}>Demander un devis <Fleche /></Link>
      </dialog>
    </>
  );
}
