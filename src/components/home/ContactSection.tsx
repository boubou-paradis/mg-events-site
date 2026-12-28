'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { Phone, Mail, MapPin } from 'lucide-react';

// Cloudflare Turnstile : actif uniquement si la clé publique est définie.
// Sans clé, aucun script n'est chargé et le formulaire se comporte comme avant.
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const GENERIC_ERROR_MESSAGE =
  'Une erreur est survenue. Veuillez réessayer ou nous contacter directement par email.';

// Section contact avec formulaire de devis (îlot client)
export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    postalCode: '',
    city: '',
    date: '',
    location: '',
    eventType: 'mariage',
    formule: '',
    message: '',
    source: '',
    website: '', // honeypot anti-spam : doit rester vide
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState(GENERIC_ERROR_MESSAGE);

  // Turnstile : conteneur du widget, id du widget rendu, jeton courant
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  // Rendu explicite du widget (appelé quand le script est prêt)
  const renderTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !window.turnstile) return;
    if (!turnstileContainerRef.current || turnstileWidgetIdRef.current !== null) return;
    turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: 'dark',
      callback: (token) => setTurnstileToken(token),
      'expired-callback': () => setTurnstileToken(null),
      'error-callback': () => setTurnstileToken(null),
    });
  }, []);

  // Jeton à usage unique : on réinitialise le widget après chaque envoi
  const resetTurnstile = useCallback(() => {
    setTurnstileToken(null);
    if (window.turnstile && turnstileWidgetIdRef.current !== null) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  }, []);

  // « Choisir cette formule » : le lien porte data-formule, reprise ici dans le devis
  useEffect(() => {
    const choisir = (e: MouseEvent) => {
      const formule = (e.target as Element | null)?.closest<HTMLElement>('a[data-formule]')?.dataset.formule;
      if (formule) setFormData((data) => ({ ...data, formule }));
    };
    document.addEventListener('click', choisir);
    return () => document.removeEventListener('click', choisir);
  }, []);

  // Nettoyage du widget au démontage du composant
  useEffect(() => {
    return () => {
      if (window.turnstile && turnstileWidgetIdRef.current !== null) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const turnstileEnabled = Boolean(TURNSTILE_SITE_KEY);
  const canSubmit = !isSubmitting && (!turnstileEnabled || turnstileToken !== null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (turnstileEnabled && !turnstileToken) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          ...(turnstileEnabled ? { turnstileToken } : {}),
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          postalCode: '',
          city: '',
          date: '',
          location: '',
          eventType: 'mariage',
          formule: '',
          message: '',
          source: '',
          website: '',
        });
      } else {
        // Message renvoyé par l'API (ex. lien refusé), générique en repli
        let apiError: string | undefined;
        try {
          const payload = await response.json();
          if (typeof payload?.error === 'string' && payload.error.trim()) {
            apiError = payload.error;
          }
        } catch {
          // réponse sans JSON : on garde le message générique
        }
        setErrorMessage(apiError || GENERIC_ERROR_MESSAGE);
        setSubmitStatus('error');
      }
    } catch {
      setErrorMessage(GENERIC_ERROR_MESSAGE);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      if (turnstileEnabled) resetTurnstile();
    }
  };

  return (
    <section id="contact" className="py-10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Info */}
          <div>
            <div className="gold-line mb-6" />
            <h2 className="section-title text-white mb-6">
              Parlons de votre <span className="text-gradient-gold">projet</span>
            </h2>
            <p className="text-[#888] mb-5 leading-relaxed">
              Chaque événement est unique. Contactez-nous pour discuter de vos envies
              et recevoir un devis personnalisé sous 24h.
            </p>

            {/* Contact info */}
            <div className="space-y-4">
              <a
                href="tel:+33648106166"
                className="flex items-center gap-4 text-[#aaa] hover:text-[#c9a227] transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#c9a227]/20 flex items-center justify-center">
                  <Phone size={20} className="text-[#c9a227]" />
                </div>
                <div>
                  <div className="text-xs text-[#8a8a8a] uppercase tracking-wider">Téléphone</div>
                  <div className="text-white">06 48 10 61 66</div>
                </div>
              </a>

              <a
                href="mailto:mg.events35@gmail.com"
                className="flex items-center gap-4 text-[#aaa] hover:text-[#c9a227] transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#c9a227]/20 flex items-center justify-center">
                  <Mail size={20} className="text-[#c9a227]" />
                </div>
                <div>
                  <div className="text-xs text-[#8a8a8a] uppercase tracking-wider">Email</div>
                  <div className="text-white">mg.events35@gmail.com</div>
                </div>
              </a>

              <div className="flex items-center gap-4 text-[#aaa]">
                <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#c9a227]/20 flex items-center justify-center">
                  <MapPin size={20} className="text-[#c9a227]" />
                </div>
                <div>
                  <div className="text-xs text-[#8a8a8a] uppercase tracking-wider">Zone d&apos;intervention</div>
                  <div className="text-white">Basés à Bains-sur-Oust (35), près de Redon — rayon approximatif de 100 km</div>
                </div>
              </div>
            </div>

            {/* Règle kilométrique — visible avant l'envoi de la demande */}
            <div className="mt-5 rounded-lg border border-[#c9a227]/40 bg-[#1a1a2e] px-5 py-4">
              <p className="text-sm text-[#e8e8ea] leading-relaxed">
                <span className="text-[#c9a227] font-semibold">Frais de déplacement</span> — MG Events est basé à
                Bains-sur-Oust (35), près de Redon. Les forfaits incluent jusqu&apos;à{' '}
                <strong className="text-white">100&nbsp;km aller-retour</strong>. Au-delà, les frais de déplacement
                sont calculés à <strong className="text-white">0,66&nbsp;€/km</strong> et précisés sur le devis.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="card-dark p-6 hover:border-[#c9a227]/40 transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot anti-spam : invisible pour les humains, rempli par les bots */}
              <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true">
                <label>
                  Ne pas remplir ce champ
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </label>
              </div>
              {/* Name & Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm text-[#888] mb-2">Nom complet *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm text-[#888] mb-2">Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              {/* Phone & Date */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm text-[#888] mb-2">Téléphone *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors"
                    placeholder="06 XX XX XX XX"
                  />
                </div>
                <div>
                  <label htmlFor="contact-date" className="block text-sm text-[#888] mb-2">Date de l&apos;événement</label>
                  <input
                    id="contact-date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label htmlFor="contact-location" className="block text-sm text-[#888] mb-2">Lieu de réception *</label>
                <input
                    id="contact-location"
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors"
                  placeholder="Nom de la salle ou adresse"
                  aria-describedby="contact-location-help"
                />
                <p id="contact-location-help" className="text-xs text-[#8a8a8a] mt-2 leading-relaxed">
                  MG Events est basé à Bains-sur-Oust, près de Redon. Les forfaits incluent jusqu&apos;à 100 km aller-retour, la distance
                  exacte étant calculée selon l&apos;adresse du lieu de réception. Au-delà, les frais de déplacement
                  sont calculés à 0,66 €/km et précisés sur le devis.
                </p>
              </div>

              {/* Adresse postale (pour l'envoi du devis) */}
              <div>
                <label htmlFor="contact-address" className="block text-sm text-[#888] mb-2">Adresse postale (pour l&apos;envoi du devis)</label>
                <input
                    id="contact-address"
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors"
                  placeholder="Numéro et rue"
                />
              </div>

              {/* Code postal & Ville */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-postal" className="block text-sm text-[#888] mb-2">Code postal *</label>
                  <input
                    id="contact-postal"
                    type="text"
                    inputMode="numeric"
                    required
                    pattern="[0-9]{5}"
                    maxLength={5}
                    title="Le code postal doit contenir 5 chiffres"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value.replace(/\D/g, '').slice(0, 5) })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors"
                    placeholder="35600"
                  />
                </div>
                <div>
                  <label htmlFor="contact-city" className="block text-sm text-[#888] mb-2">Ville *</label>
                  <input
                    id="contact-city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors"
                    placeholder="Bains-sur-Oust"
                  />
                </div>
              </div>

              {/* Event type & Formule */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-event-type" className="block text-sm text-[#888] mb-2">Type d&apos;événement</label>
                  <select
                    id="contact-event-type"
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white focus:border-[#c9a227] focus:outline-none transition-colors"
                  >
                    <option value="mariage">Mariage</option>
                    <option value="anniversaire">Anniversaire</option>
                    <option value="entreprise">Événement d&apos;entreprise</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-formule" className="block text-sm text-[#888] mb-2">Formule souhaitée</label>
                  <select
                    id="contact-formule"
                    value={formData.formule}
                    onChange={(e) => setFormData({ ...formData, formule: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white focus:border-[#c9a227] focus:outline-none transition-colors"
                  >
                    <option value="">Je ne sais pas encore</option>
                    <option value="eclat">Éclat d&apos;Amour (1300€)</option>
                    <option value="reve">Rêve en Blanc (1590€)</option>
                    <option value="conte">Conte de Fées (1790€)</option>
                  </select>
                </div>
              </div>

              {/* Origine du contact (mesure Google / IA / réseaux / bouche-à-oreille) */}
              <div>
                <label htmlFor="contact-source" className="block text-sm text-[#888] mb-2">Comment nous avez-vous connus ?</label>
                <select
                  id="contact-source"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white focus:border-[#c9a227] focus:outline-none transition-colors"
                >
                  <option value="">Choisir (facultatif)</option>
                  <option value="google">Recherche Google</option>
                  <option value="ia">ChatGPT ou autre IA</option>
                  <option value="google-maps">Google Maps / fiche Google</option>
                  <option value="reseaux">Instagram / Facebook</option>
                  <option value="annuaire">Mariages.net ou autre annuaire</option>
                  <option value="bouche-a-oreille">Bouche-à-oreille / recommandation</option>
                  <option value="lieu">Recommandé par le lieu de réception</option>
                  <option value="salon">Salon du mariage</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-sm text-[#888] mb-2">Votre message</label>
                <textarea
                    id="contact-message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#c9a227]/20 rounded text-white placeholder-[#666] focus:border-[#c9a227] focus:outline-none transition-colors resize-none"
                  placeholder="Parlez-nous de votre projet, vos envies, vos questions..."
                />
              </div>

              {/* Cloudflare Turnstile (uniquement si NEXT_PUBLIC_TURNSTILE_SITE_KEY est défini) */}
              {turnstileEnabled && (
                <>
                  <Script
                    src={TURNSTILE_SCRIPT_URL}
                    strategy="afterInteractive"
                    onReady={renderTurnstile}
                  />
                  <div ref={turnstileContainerRef} className="flex justify-center min-h-[65px]" />
                </>
              )}

              <button
                type="submit"
                className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!canSubmit}
              >
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-900/20 border border-green-500/30 rounded text-green-400 text-sm text-center">
                  Merci ! Votre demande a bien été envoyée. Nous vous recontactons sous 24h.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-red-400 text-sm text-center">
                  {errorMessage}
                </div>
              )}

              <p className="text-xs text-[#8a8a8a] text-center">
                Réponse garantie sous 24h • Devis gratuit et sans engagement
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
