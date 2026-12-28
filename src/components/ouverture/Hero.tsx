'use client';
/* eslint-disable @next/next/no-img-element -- mêmes fichiers que les textures WebGL : un seul téléchargement */

import { useEffect, useRef } from 'react';
import './ouverture.css';
import { polices } from './polices';
import EnTete from './EnTete';
import Fleche from './Fleche';
import { demarrerAmbiance } from './ambiance';

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => (hero.current ? demarrerAmbiance(hero.current) : undefined), []);
  return (
    <div className={`mg ${polices}`}>
    <section className="hero" id="hero" aria-label="Accueil" ref={hero}>
      <img alt="" className="pic" src="/mg/ouverture.webp" srcSet="/mg/ouverture-1000.webp 1000w, /mg/ouverture.webp 1672w" sizes="(max-width: 860px) 330px, 100vw" width={1672} height={941} fetchPriority="high" />
      <img alt="" className="pic" id="party" src="/mg/piste.webp" srcSet="/mg/piste-1000.webp 1000w, /mg/piste.webp 1672w" sizes="(max-width: 860px) 330px, 100vw" width={1672} height={941} loading="lazy" fetchPriority="low" />
      <canvas id="ambiance" aria-hidden="true" />
      <div className="shade" />
      <EnTete />
      <div className="copy">
        <h1><span className="eyebrow">DJ mariage  •  Bretagne</span>{' '}La première danse. <i>Puis toute la piste.</i></h1>
        <p className="sub">Guillaume &amp; Laurence, <span className="mob">DJ et animateurs en Bretagne.</span></p>
        <div className="actions"><a className="cta" href="#contact">Demander un devis <Fleche /></a><a className="link" href="#formules">Nos formules</a></div>
      </div>
      <div className="pied-hero">
        <button type="button" className="scene" aria-pressed="true"><img alt="" src="/mg/ouverture-vignette.webp" loading="lazy" /><span><small>01</small>L’ouverture de bal</span></button>
        <button type="button" className="scene" aria-pressed="false"><img alt="" src="/mg/piste-vignette.webp" loading="lazy" /><span><small>02</small>La soirée</span></button>
        <div className="line"><div id="bar" /></div>
        <div className="control">
          <button type="button" id="prev" aria-label="Scène précédente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12H2M10 4L2 12L10 20" /></svg></button>
          <button type="button" id="play" aria-label="Mettre en pause" />
          <button type="button" id="next" aria-label="Scène suivante"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12H22M14 4L22 12L14 20" /></svg></button>
        </div>
      </div>
    </section>
    </div>
  );
}
