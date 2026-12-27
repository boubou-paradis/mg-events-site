// Entité unique de l'entreprise, déclarée en entier dans src/app/layout.tsx.
// Les autres pages y font référence par @id : ne jamais recréer un LocalBusiness
// par ville ou par prestation (une machine y lirait plusieurs entreprises).
export const ORGANIZATION_ID = 'https://www.mg-events35.com/#organization';

export const organizationRef = {
  '@type': 'EntertainmentBusiness',
  '@id': ORGANIZATION_ID,
  name: 'MG Events Animation',
} as const;

// Fiche personne de Guillaume, déclarée sur /qui-sommes-nous.
export const GUILLAUME_ID = 'https://www.mg-events35.com/qui-sommes-nous#guillaume';
