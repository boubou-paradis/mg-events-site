import { photos as P, type Photo } from '@/data/photos';

/**
 * Contenu propre à chaque ville : uniquement des faits vérifiables (photos
 * localisées, témoignages de mariés, distances routières calculées depuis
 * Bains-sur-Oust). Ne jamais y ajouter un lieu ou un nombre non confirmé.
 */
export interface VilleLocale {
  sousTitre: string;
  intro: string[];
  titreSoirees: string;
  soirees: { photo: Photo; titre: string; texte: string }[];
  titreConseils: string;
  conseils: { titre: string; texte: string }[];
  /** Distance routière approximative depuis Bains-sur-Oust, en km (aller). */
  distances: [commune: string, km: number][];
  texteTrajet: string;
  faqs: { question: string; answer: string }[];
}

export const villesLocales: Record<string, VilleLocale> = {
  redon: {
    sousTitre: 'Vos voisins de Bains-sur-Oust, à 9 km de Redon',
    intro: [
      'Redon, c’est chez nous. Nous sommes installés à Bains-sur-Oust, à une dizaine de minutes du centre. Quand vous vous mariez ici, il n’y a ni longue route ni nuit d’hôtel à prévoir pour votre DJ.',
      'Nous avons déjà animé des soirées à Rieux, Saint-Jean-la-Poterie, Saint-Vincent-sur-Oust, Cournon, Carentoir, Bruc-sur-Aff, Lohéac, Grand-Fougeray et Nivillac. Les photos ci-dessous en viennent.',
    ],
    titreSoirees: 'Cinq salles du pays de Redon, telles que nous les avons installées',
    soirees: [
      { photo: P.rieux, titre: 'Rieux', texte: 'Les lettres LOVE éclairent la table du champagne. Elles servent aussi de fond aux photos des invités.' },
      { photo: P.stVincentTables, titre: 'Saint-Vincent-sur-Oust', texte: 'De longues tables face à la scène : tout le monde voit l’écran, un bon plan pour les quiz du repas.' },
      { photo: P.brucTables, titre: 'Bruc-sur-Aff', texte: 'La charpente monte haut. Nous l’avons colorée en violet et gardé les faisceaux pour la scène.' },
      { photo: P.nivillacPlatines, titre: 'Nivillac', texte: 'Une salle blanche prend la couleur que vous voulez. Ici, magenta du sol au plafond, avec la piste devant les platines.' },
      { photo: P.loheac, titre: 'Lohéac', texte: 'Une très grande salle, vue de nos platines avant l’arrivée des invités.' },
      { photo: P.stVincentRegie, titre: 'Saint-Vincent-sur-Oust, le soir', texte: 'La même régie une fois la lumière baissée : totems dorés et projecteurs vintage.' },
    ],
    titreConseils: 'Se marier dans une salle du pays de Redon : trois points à vérifier',
    conseils: [
      { titre: 'Le limiteur de son', texte: 'Beaucoup de salles communales en ont un. Demandez son réglage à la mairie et dites-le-nous : nous plaçons les enceintes en conséquence.' },
      { titre: 'L’heure de remise des clés', texte: 'Il nous faut deux à trois heures pour installer et tester. Si la salle n’ouvre que le matin même, nous calons notre arrivée avec votre traiteur.' },
      { titre: 'La place de la piste', texte: 'Gardez-la devant la scène, au centre des tables. Près de chez nous, un repérage avant le mariage est facile à organiser.' },
    ],
    distances: [['Redon', 9], ['Cournon', 9], ['Saint-Nicolas-de-Redon', 11], ['Saint-Jean-la-Poterie', 13], ['Saint-Vincent-sur-Oust', 13], ['Bruc-sur-Aff', 15], ['Rieux', 17], ['Allaire', 18], ['Carentoir', 18], ['Saint-Just', 19], ['Pipriac', 23], ['Malansac', 28], ['Guémené-Penfao', 29], ['Lohéac', 30], ['Nivillac', 34], ['Grand-Fougeray', 37]],
    texteTrajet: 'Toutes ces communes sont à moins de 50 km de chez nous. Le déplacement y est donc compris dans le prix de la formule.',
    faqs: [
      { question: 'Combien coûte un DJ de mariage à Redon ?', answer: 'Nos trois formules coûtent 1300 €, 1590 € et 1790 € TTC. Redon est à environ 9 km de Bains-sur-Oust, où nous sommes installés : le déplacement est compris.' },
      { question: 'Dans quelles communes autour de Redon avez-vous déjà joué ?', answer: 'À Rieux, Saint-Jean-la-Poterie, Saint-Vincent-sur-Oust, Cournon, Carentoir, Bruc-sur-Aff, Lohéac, Grand-Fougeray et Nivillac, entre autres. Nous avons aussi animé un mariage au Manoir de la Perdrilais, à Pipriac.' },
      { question: 'Peut-on vous rencontrer avant de réserver ?', answer: 'Oui, et c’est simple puisque nous sommes voisins. Nous pouvons aussi échanger en visio. La rencontre est gratuite.' },
      { question: 'Animez-vous aussi les soirées d’associations à Redon ?', answer: 'Oui. Nous avons par exemple éclairé la soirée d’un club sportif à Rieux et une soirée associative à Saint-Jean-la-Poterie.' },
    ],
  },
  ploermel: {
    sousTitre: 'Mariages et soirées autour du Lac au Duc et de Josselin',
    intro: [
      'Autour de Ploërmel, on se marie souvent dans la pierre : granges, longères, salles aux murs apparents. C’est beau, mais ça résonne, et la lumière y change tout. Nous venons de Bains-sur-Oust, à environ 40 km.',
      'Les photos de cette page ont été prises à Taupont, Josselin et Lizio. Anaïs et Gwendal, eux, nous avaient confié leur mariage au bord du Lac au Duc : leur avis est plus bas.',
    ],
    titreSoirees: 'De Taupont à Josselin : la pierre mise en lumière',
    soirees: [
      { photo: P.taupontTables, titre: 'Taupont, l’après-midi', texte: 'Les tables sont dressées sous les poutres, en lumière naturelle. À ce moment-là, la musique doit rester discrète.' },
      { photo: P.taupontMur, titre: 'Taupont, à la tombée du jour', texte: 'Des projecteurs posés au sol font ressortir le relief du mur, sans rien accrocher.' },
      { photo: P.taupontRegie, titre: 'Taupont, la régie', texte: 'Deux enceintes, deux totems, une régie compacte : l’installation tient dans un angle et libère la piste.' },
      { photo: P.josselin, titre: 'Josselin', texte: 'Un plafond de voilages renvoie la lumière sur toute la piste. Quelques projecteurs dorés suffisent.' },
      { photo: P.lizio, titre: 'Lizio', texte: 'Lettres LOVE, guirlandes et écran géant pour les photos et les jeux.' },
    ],
    titreConseils: 'Faire la fête dans une salle en pierre',
    conseils: [
      { titre: 'Un son proche de la piste', texte: 'La pierre renvoie le son. Nous rapprochons les enceintes des danseurs plutôt que de monter le volume, et les tables restent plus tranquilles.' },
      { titre: 'Une lumière qui part du sol', texte: 'Éclairer les murs par le bas révèle la pierre et évite de percer ou d’accrocher quoi que ce soit au bâtiment.' },
      { titre: 'L’électricité', texte: 'Dans une grange, demandez au propriétaire quelles prises sont séparées de celles du traiteur. Un four et une sono sur la même ligne, c’est la coupure assurée.' },
    ],
    distances: [['La Gacilly', 12], ['Guer', 28], ['Réminiac', 31], ['Malestroit', 32], ['Ploërmel', 40], ['Gourhel', 42], ['Campénéac', 47], ['Taupont', 47], ['Lizio', 47], ['Loyat', 49], ['Josselin', 55], ['Guégon', 61], ['Mauron', 63]],
    texteTrajet: 'Ploërmel et le tour du Lac au Duc restent dans les 100 km aller-retour compris. Au-delà, vers Josselin ou Mauron, le supplément est de quelques euros.',
    faqs: [
      { question: 'Quel est le prix d’un DJ à Ploërmel ?', answer: 'Pour un mariage : 1300 €, 1590 € ou 1790 € TTC selon la formule. Ploërmel est à environ 40 km de Bains-sur-Oust, soit 80 km aller-retour : le déplacement est normalement compris, à confirmer avec l’adresse exacte de la salle.' },
      { question: 'Intervenez-vous pour un anniversaire à Ploërmel ?', answer: 'Oui. Anniversaires, fêtes de famille et soirées privées font aussi partie de nos prestations, avec le même matériel et les mêmes jeux. Le prix dépend de la durée et de la salle : demandez-nous un devis.' },
      { question: 'Y a-t-il un supplément pour Josselin ?', answer: 'Josselin est à environ 55 km de chez nous. Comptez une dizaine de kilomètres au-delà du forfait, à 0,66 € le kilomètre : autour de 7 €. Le montant exact figure sur le devis.' },
      { question: 'Pouvez-vous sonoriser une cérémonie au bord du Lac au Duc ?', answer: 'Oui, la cérémonie laïque est une option à 180 €, avec deux techniciens. Vérifiez seulement l’accès à une prise électrique et l’autorisation du lieu.' },
    ],
  },
  vannes: {
    sousTitre: 'Du port de Vannes à la presqu’île de Rhuys',
    intro: [
      'Un mariage près du Golfe se joue souvent en deux temps : un vin d’honneur dehors, face à l’eau, puis une soirée à l’intérieur. Il faut deux ambiances, et parfois deux installations. Nous le préparons avec vous dès le premier rendez-vous.',
      'Julie et Yann nous ont confié leur ouverture de bal au Domaine de Rochevilaine, à Billiers. Marion et Steven, leur mariage à Vannes, du vin d’honneur au bout de la nuit. Leurs avis sont plus bas.',
    ],
    titreSoirees: 'Nos installations dans le Morbihan',
    soirees: [
      { photo: P.carnac, titre: 'Carnac', texte: 'Une vraie scène, des totems lumineux et les lettres LOVE : le décor est prêt pour les photos avant la première danse.' },
      { photo: P.pluherlin, titre: 'Pluherlin', texte: 'Un double anniversaire, 18 et 20 ans. La façade lumineuse de la régie change de couleur avec la musique.' },
      { photo: P.josselin, titre: 'Josselin', texte: 'Lumière dorée sous les voilages. Une ambiance douce, à garder pour l’ouverture de bal.' },
      { photo: P.lizio, titre: 'Lizio', texte: 'L’écran géant sert aux photos des invités pendant le repas, puis aux jeux.' },
    ],
    titreConseils: 'Recevoir au bord du Golfe : ce que nous regardons avec vous',
    conseils: [
      { titre: 'Le vent au vin d’honneur', texte: 'En terrasse, il emporte le son et fait souffler les micros. Choisissez avec nous un coin abrité, et gardez les discours près des enceintes.' },
      { titre: 'Le repli en cas de pluie', texte: 'Décidez à l’avance où la cérémonie se déplace. Nous prévoyons les deux emplacements avec vous, pour que tout le monde sache quoi faire.' },
      { titre: 'L’heure limite dehors', texte: 'Au bord de l’eau, le son porte loin. Demandez au lieu jusqu’à quelle heure la musique est autorisée à l’extérieur.' },
    ],
    distances: [['Saint-Gorgon', 23], ['Questembert', 39], ['Billiers', 51], ['Elven', 52], ['Theix-Noyalo', 63], ['Vannes', 67], ['Saint-Avé', 69], ['Sarzeau', 71], ['Séné', 72], ['Ploeren', 74], ['Arradon', 75], ['Plescop', 77], ['Baden', 82], ['Grand-Champ', 82], ['Carnac', 97]],
    texteTrajet: 'Vannes dépasse un peu les 100 km aller-retour compris dans nos formules. Le supplément reste limité, et vous le connaissez avant de signer.',
    faqs: [
      { question: 'Combien coûte un DJ de mariage à Vannes, déplacement compris ?', answer: 'Nos formules coûtent 1300 €, 1590 € et 1790 € TTC. Vannes est à près de 70 km de Bains-sur-Oust : comptez entre 20 et 30 € de kilomètres supplémentaires, à 0,66 € le kilomètre. Le devis indique le montant exact.' },
      { question: 'Avez-vous déjà travaillé au Domaine de Rochevilaine ?', answer: 'Oui, pour le mariage de Julie et Yann, avec des étincelles froides à l’ouverture de bal.' },
      { question: 'Peut-on sonoriser le vin d’honneur et la soirée à deux endroits différents ?', answer: 'Oui. Dites-le-nous dès le devis : nous prévoyons le matériel et l’horaire d’installation pour que la musique ne s’arrête pas entre les deux.' },
      { question: 'Venez-vous pour un mariage à Sarzeau, Arradon ou Carnac ?', answer: 'Oui. Ces communes sont entre 70 et 100 km de chez nous. Seuls les kilomètres au-delà de 100 km aller-retour sont ajoutés au devis.' },
    ],
  },
  rennes: {
    sousTitre: 'DJ et animation de mariage à Rennes et dans sa couronne',
    intro: [
      'Autour de Rennes, vous avez le choix entre des dizaines de DJ. Voici ce qui nous distingue : nous sommes un duo, Guillaume et Laurence, nous avons créé nos propres jeux interactifs, et Guillaume a 25 ans d’expérience, en commençant par les discothèques.',
      'Morane et Kevin nous ont fait confiance au Domaine de Cicé-Blossac, à Bruz. Camille et Thomas, au Château du Bois Guy. Vous trouverez leurs mots plus bas, et ici les salles que nous avons éclairées dans le pays rennais.',
    ],
    titreSoirees: 'Nos installations autour de Rennes',
    soirees: [
      { photo: P.bouexiere, titre: 'La Bouëxière', texte: 'À l’est de Rennes, une salle en pierre à la charpente apparente. De jour, elle se suffit à elle-même : nous gardons les effets pour le soir.' },
      { photo: P.plelan, titre: 'Plélan-le-Grand', texte: 'À l’ouest, aux portes de Brocéliande. Les guirlandes restent allumées et le violet habille la pierre.' },
      { photo: P.guignenTable, titre: 'Guignen', texte: 'Au sud, une salle sombre où les faisceaux passent au-dessus des tables rondes, vers la piste.' },
      { photo: P.guignenPiste, titre: 'Guignen, la piste', texte: 'La même salle, prête pour la première danse. Un peu de brume dessine les rayons.' },
      { photo: P.loheac, titre: 'Lohéac', texte: 'Sur la route de Redon, une grande salle avec les tables tout autour de la piste.' },
    ],
    titreConseils: 'Animer un mariage à Rennes : ce que nous proposons',
    conseils: [
      { titre: 'Des jeux pendant le repas', texte: 'Quiz, blind test, photo mystère : les invités jouent avec leur téléphone, sans rien installer. Lucie et Antoine l’ont choisi pour leur mariage.' },
      { titre: 'Une playlist pour tous les âges', texte: 'Des amis de fac et des grands-parents sur la même piste, ça se prépare. Vous nous donnez vos incontournables et vos interdits, nous adaptons le reste en direct.' },
      { titre: 'Des invités venus de loin', texte: 'Beaucoup arrivent par la gare de Rennes. Prévoyez les navettes de retour avant de fixer l’heure du dernier morceau.' },
    ],
    distances: [['Guignen', 37], ['Plélan-le-Grand', 43], ['Bruz', 53], ['Chartres-de-Bretagne', 58], ['Rennes', 63], ['Le Rheu', 63], ['Vern-sur-Seiche', 66], ['Chantepie', 69], ['Saint-Grégoire', 70], ['Pacé', 70], ['Cesson-Sévigné', 73], ['Betton', 74], ['Thorigné-Fouillard', 76], ['Acigné', 79], ['Liffré', 84], ['La Bouëxière', 88]],
    texteTrajet: 'Nous arrivons par le sud. Bruz et Chartres-de-Bretagne sont donc les communes les plus proches de nous, Liffré et La Bouëxière les plus éloignées.',
    faqs: [
      { question: 'Quel est le prix d’un DJ de mariage à Rennes ?', answer: 'Nos formules coûtent 1300 €, 1590 € et 1790 € TTC. Rennes est à environ 65 km de Bains-sur-Oust : comptez autour de 20 € de kilomètres supplémentaires, à 0,66 € le kilomètre. Le devis indique le montant exact.' },
      { question: 'Quelle animation proposez-vous pour un mariage à Rennes ?', answer: 'Des quiz et blind tests sur le téléphone des invités, un photobooth vintage, un livre d’or audio, la fumée lourde et les étincelles froides pour l’ouverture de bal. Vous choisissez selon votre soirée et votre budget.' },
      { question: 'Avez-vous déjà joué au Domaine de Cicé-Blossac ?', answer: 'Oui, pour le mariage de Morane et Kevin. Si vous vous y mariez aussi, nous pourrons parler concrètement du déroulé de votre soirée.' },
      { question: 'Animez-vous des soirées d’entreprise ou des anniversaires à Rennes ?', answer: 'Oui. Nous avons une page consacrée à chacun, et le devis est établi selon la durée, le lieu et les options.' },
    ],
  },
};
