// Photos réelles de prestations MG Events : sans visage, écrans masqués.
// Le lieu affiché est la commune où la photo a été prise, jamais un nom de salle.
export interface Photo {
  src: string;
  alt: string;
  lieu: string;
}

const p = (fichier: string, lieu: string, alt: string): Photo => ({
  src: `/images/prestations/${fichier}.webp`,
  lieu,
  alt: `${alt}, à ${lieu}`,
});

export const photos = {
  rieux: p('table-champagne-love-rieux-2025', 'Rieux', 'Table de champagne et lettres LOVE lumineuses'),
  bruc: p('faisceaux-tables-bruc-sur-aff', 'Bruc-sur-Aff', 'Tables dressées sous les faisceaux de lumière'),
  nivillac: p('salle-magenta-nivillac-2024', 'Nivillac', 'Salle de réception éclairée en magenta avant l’arrivée des invités'),
  loheac: p('platines-grande-salle-loheac-2025', 'Lohéac', 'Grande salle dressée, vue depuis les platines du DJ'),
  taupontTables: p('salle-pierre-dressee-taupont-2025', 'Taupont', 'Grange en pierre dressée pour le repas'),
  taupontRegie: p('installation-pierre-taupont-2025', 'Taupont', 'Régie DJ et éclairages dans une salle en pierre'),
  taupontMur: p('mur-pierre-guirlandes-taupont-2025', 'Taupont', 'Mur de pierre et guirlandes mis en lumière'),
  lizio: p('love-guirlandes-lizio-2026', 'Lizio', 'Lettres LOVE, guirlandes et écran géant'),
  josselin: p('voilages-dores-josselin-2025', 'Josselin', 'Piste de danse sous un plafond de voilages, lumière dorée'),
  carnac: p('love-scene-carnac-2026', 'Carnac', 'Scène, totems lumineux et lettres LOVE'),
  guerande: p('ceremonie-cedre-guerande-2025', 'Guérande', 'Cérémonie laïque sonorisée sous un grand cèdre'),
  plelan: p('salle-pierre-violette-plelan-le-grand-2024', 'Plélan-le-Grand', 'Salle en pierre et guirlandes, lumière violette'),
  bouexiere: p('salle-pierre-de-jour-la-bouexiere-2024', 'La Bouëxière', 'Salle en pierre et charpente apparente dressée pour un mariage'),
  guignenTable: p('table-faisceaux-guignen-2024', 'Guignen', 'Tables rondes et faisceaux au-dessus de la piste'),
  guignenPiste: p('piste-magenta-guignen-2024', 'Guignen', 'Piste de danse sous les lumières magenta'),
  sorinieres: p('regie-miroir-ancien-les-sorinieres-2026', 'Les Sorinières', 'Régie DJ devant une cheminée ancienne'),
  sorinieresNuit: p('regie-de-nuit-les-sorinieres-2026', 'Les Sorinières', 'Régie DJ et projecteurs vintage à la nuit tombée'),
  fay: p('regie-mur-pierre-fay-de-bretagne-2026', 'Fay-de-Bretagne', 'Régie DJ devant un mur de pierre'),
  cosse: p('installation-complete-cosse-le-vivien-2026', 'Cossé-le-Vivien', 'Installation complète : écran, régie et totems lumineux'),
  cosseRegie: p('regie-boule-fleurs-cosse-le-vivien-2026', 'Cossé-le-Vivien', 'Régie DJ décorée de fleurs, avec boule à facettes'),
  lanrodec: p('faisceaux-boule-lanrodec-2025', 'Lanrodec', 'Faisceaux et boule à facettes au-dessus de la piste'),
  plouegat: p('platines-plafond-bois-plouegat-moysan-2025', 'Plouégat-Moysan', 'Salle au plafond de bois vue depuis les platines'),
  club: p('scene-club-sportif-rieux-2026', 'Rieux', 'Grande scène éclairée pour la soirée d’un club sportif'),
  carentoir: p('scene-turquoise-carentoir-2025', 'Carentoir', 'Scène éclairée en turquoise pour une soirée'),
  stVincentTables: p('longues-tables-dorees-saint-vincent-sur-oust', 'Saint-Vincent-sur-Oust', 'Longues tables dressées face à la scène éclairée'),
  stVincentRegie: p('regie-doree-saint-vincent-sur-oust', 'Saint-Vincent-sur-Oust', 'Régie DJ, totems dorés et projecteurs vintage'),
  brucTables: p('longues-tables-violet-bruc-sur-aff-2024', 'Bruc-sur-Aff', 'Salle à haute charpente éclairée en violet, tables dressées'),
  nivillacPlatines: p('salle-magenta-platines-nivillac-2024', 'Nivillac', 'Salle blanche éclairée en magenta, vue depuis les platines'),
  pluherlin: p('anniversaire-dj-booth-pluherlin-2024', 'Pluherlin', 'Régie DJ lumineuse et chiffres géants 18 et 20'),
  neon: p('neon-photobooth-saint-jean-la-poterie-2026', 'Saint-Jean-la-Poterie', 'Photobooth et son néon lumineux'),
} as const;

const P = photos;

/** Photos prises dans la ville ou, le plus souvent, dans son secteur. */
export const photosParVille: Record<string, Photo[]> = {
  redon: [P.bruc, P.rieux, P.nivillac, P.loheac],
  ploermel: [P.taupontTables, P.lizio, P.josselin, P.taupontMur],
  rennes: [P.bouexiere, P.plelan, P.guignenTable, P.loheac],
  vannes: [P.carnac, P.pluherlin, P.josselin, P.lizio],
  auray: [P.carnac, P.josselin, P.taupontRegie, P.lizio],
  'la-trinite-sur-mer': [P.carnac, P.lizio, P.nivillac, P.josselin],
  lorient: [P.carnac, P.taupontRegie, P.josselin, P.taupontTables],
  pontivy: [P.lizio, P.taupontRegie, P.taupontTables, P.josselin],
  nantes: [P.sorinieres, P.fay, P.sorinieresNuit, P.nivillac],
  'saint-nazaire': [P.nivillac, P.guerande, P.fay, P.rieux],
  'la-baule': [P.guerande, P.nivillac, P.fay, P.sorinieres],
  guerande: [P.guerande, P.nivillac, P.sorinieres, P.fay],
  fougeres: [P.bouexiere, P.guignenTable, P.plelan, P.guignenPiste],
  vitre: [P.bouexiere, P.guignenPiste, P.loheac, P.guignenTable],
  'saint-malo': [P.bouexiere, P.plelan, P.loheac, P.guignenPiste],
  dinard: [P.plelan, P.bouexiere, P.guignenTable, P.loheac],
};

export const photosParDepartement: Record<string, Photo[]> = {
  morbihan: [P.josselin, P.taupontTables, P.carnac, P.lizio],
  'ille-et-vilaine': [P.bouexiere, P.plelan, P.guignenTable, P.loheac],
  'loire-atlantique': [P.nivillac, P.guerande, P.sorinieres, P.fay],
  bretagne: [P.taupontTables, P.plelan, P.josselin, P.rieux],
};
