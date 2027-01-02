export interface TravelDestination {
  id: string;
  country: string;
  city: string;
  year: number;
  dateLabel: string;
  title: string;
  memory: string;
  highlight: string;
  stampCode: string;
  /** Coordonnées GPS réelles [longitude, latitude] */
  coordinates: [number, number];
  /** Code ISO numérique Natural Earth pour surligner le pays sur la carte */
  isoNumeric: string;
  /**
   * Chemins vers vos vraies photos (ex: ['/photos/italie-1.jpg', '/photos/italie-2.jpg']).
   * Laissez undefined pour afficher l'illustration en attendant vos photos.
   */
  photos?: string[];
  rotation: number;
  palette: {
    sky: string;
    accent: string;
    detail: string;
  };
  sceneType:
    | 'paris'
    | 'barcelona'
    | 'italy'
    | 'london'
    | 'corsica'
    | 'reunion'
    | 'japan'
    | 'korea'
    | 'taiwan'
    | 'thailand';
}

export interface ScheduleEvent {
  time: string;
  title: string;
  location: string;
  description: string;
  icon: 'rings' | 'wine' | 'utensils' | 'music' | 'sun';
}

export interface Accommodation {
  name: string;
  category: 'gites' | 'airbnb' | 'hotel';
  commune: string;
  address: string;
  format: string;
  priceRange: string;
  searchQuery: string;
  bookingUrl?: string;
  tag: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  funFact: string;
}

export interface Witness {
  id: string;
  firstName: string;
  lastName: string;
  side: 'groom' | 'bride';
  role: string;
  phone: string;
  description: string;
  photo?: string;
}

export const WEDDING_CONFIG = {
  coupleNames: 'Camille & Maxence',
  coupleInitials: 'C | M',
  dateISO: '2027-09-11T15:00:00+02:00',
  dateDisplay: 'Samedi 11 Septembre 2027',
  dateShort: '11.09.2027',
  rsvpDeadline: '30 juin 2027',
  venueTitle: 'La Ferme d’Hercule',
  venueName: '1990 Rue de Merville',
  venueAddress: '59660 Haverskerque',
  contactCamille: '06 83 24 70 35',
  contactPhone: '06 73 69 86 96',
  contactName: 'Maxence',
  contactEmail: 'bonjour@camilleetmaxence2027.fr',
  rsvpWebhookUrl:
    'https://script.google.com/macros/s/AKfycbz1HDQTPvYIhNMZR6Q1JbRLR1zeQQhG4oFrnL4YWYDotM-hjN3ACgNaz0mflJorzgWv/exec',
};

export const TRAVEL_DESTINATIONS: TravelDestination[] = [
  {
    id: 'paris',
    country: 'France',
    city: 'Paris',
    year: 2017,
    dateLabel: 'Depuis 2017',
    title: 'Notre port d’attache',
    memory:
      'La ville où nous vivons et d’où partent toutes nos aventures depuis 2017 : balades le long de la Seine, cafés parisiens et retours à la maison après chaque voyage.',
    highlight: 'Notre ville de cœur & point de départ de tous nos voyages',
    stampCode: 'PAR • HOME',
    coordinates: [2.3522, 48.8566],
    isoNumeric: '250',
    rotation: -1.5,
    palette: { sky: '#F5E0CC', accent: '#9E4424', detail: '#C99342' },
    sceneType: 'paris',
  },
  {
    id: 'barcelone',
    country: 'Espagne',
    city: 'Barcelone',
    year: 2018,
    dateLabel: 'Mai 2018',
    title: 'Premier séjour au soleil',
    memory:
      'Notre toute première escapade à deux : flâneries sous les mosaïques du Parc Güell, tapas tardives dans El Born et coucher de soleil face à la Méditerranée.',
    highlight: 'Première photo de voyage & promesse d’explorer le monde ensemble',
    stampCode: 'BCN • ESP',
    coordinates: [2.1734, 41.3851],
    isoNumeric: '724',
    photos: ['/photos/barcelone.jpg'],
    rotation: -3,
    palette: { sky: '#F4D5B8', accent: '#B85A3A', detail: '#C99342' },
    sceneType: 'barcelona',
  },
  {
    id: 'japon',
    country: 'Japon',
    city: 'Kyoto & Tokyo',
    year: 2019,
    dateLabel: 'Automne 2019',
    title: 'Érables d’automne à Kyoto',
    memory:
      'Sous les érables flamboyants de Kiyomizu-dera, entre cérémonies du thé, ryokans traditionnels et nuits électriques dans les ruelles de Shinjuku.',
    highlight: 'Notre amour pour les couleurs d’automne est né à Kyoto',
    stampCode: 'JAPAN • KIX',
    coordinates: [135.7681, 35.0116],
    isoNumeric: '392',
    rotation: 2.5,
    palette: { sky: '#F3D2BE', accent: '#B85A3A', detail: '#2C211B' },
    sceneType: 'japan',
  },
  {
    id: 'corse',
    country: 'Corse',
    city: 'Bonifacio',
    year: 2021,
    dateLabel: '2021',
    title: 'Les falaises au coucher du soleil',
    memory:
      'Randonnées sauvages sur les sentiers côtiers, baignades dans des criques secrètes et apéritifs face aux falaises calcaires dorées.',
    highlight: 'Les falaises de Bonifacio embrasées par le soleil couchant',
    stampCode: 'CORSE • 2A',
    coordinates: [9.1594, 41.3872],
    isoNumeric: '250',
    photos: ['/photos/corse-1.jpg'],
    rotation: -2,
    palette: { sky: '#DFC5B0', accent: '#1E334B', detail: '#C86D4A' },
    sceneType: 'corsica',
  },
  {
    id: 'reunion',
    country: 'La Réunion',
    city: 'Île de la Réunion',
    year: 2022,
    dateLabel: '2022',
    title: 'Cirques, volcans & lagon',
    memory:
      'Randonnées spectaculaires dans le cirque de Mafate, lever de soleil au Piton de la Fournaise et plongée dans le lagon turquoise de l’océan Indien.',
    highlight: 'Entre sommets volcaniques et lagons tropicaux de l’océan Indien',
    stampCode: 'RUN • 974',
    coordinates: [55.5364, -21.1151],
    isoNumeric: '638',
    photos: ['/photos/reunion.jpg', '/photos/reunion-2.jpg', '/photos/reunion-3.jpeg'],
    rotation: -2.2,
    palette: { sky: '#F4D8C2', accent: '#5E715B', detail: '#9E4424' },
    sceneType: 'reunion',
  },
  {
    id: 'londres',
    country: 'Royaume-Uni',
    city: 'Londres',
    year: 2023,
    dateLabel: '2023',
    title: 'Balades d’automne à Notting Hill',
    memory:
      'Feuilles dorées à Hyde Park, librairies cosy de Soho, marchés de Borough Market et lumières chaleureuses des pubs londoniens sous la brume d’automne.',
    highlight: 'Thé chaud à Covent Garden & balade au bord de la Tamise',
    stampCode: 'LON • UK',
    coordinates: [-0.1276, 51.5072],
    isoNumeric: '826',
    photos: ['/photos/londres-1.jpg'],
    rotation: -1.8,
    palette: { sky: '#EBD8C8', accent: '#1E334B', detail: '#B85A3A' },
    sceneType: 'london',
  },
  {
    id: 'coree',
    country: 'Corée du Sud',
    city: 'Séoul & Busan',
    year: 2023,
    dateLabel: '2023',
    title: 'Lanternes, palais & marchés',
    memory:
      'Balades en hanbok au palais Gyeongbokgung, barbecues fumants dans Hongdae et brise marine face aux maisons colorées de Gamcheon à Busan.',
    highlight: 'Les marchés de nuit et les couchers de soleil sur la mer de l’Est',
    stampCode: 'KOREA • SEL',
    coordinates: [126.978, 37.5665],
    isoNumeric: '410',
    photos: [
      '/photos/coree-1.jpg',
      '/photos/coree-2.jpg',
      '/photos/coree-3.jpg',
      '/photos/coree-4.jpg',
    ],
    rotation: 2,
    palette: { sky: '#EAD4C3', accent: '#1E334B', detail: '#C99342' },
    sceneType: 'korea',
  },
  {
    id: 'thailande',
    country: 'Thaïlande',
    city: 'Chiang Mai & Bangkok',
    year: 2024,
    dateLabel: '2024',
    title: 'Temples dorés & jungle du Nord',
    memory:
      'Rencontre inoubliable avec les éléphants dans les montagnes de Chiang Mai, cours de cuisine thaïe et balade en bateau sur le Chao Phraya.',
    highlight: 'Entre marchés colorés, temples dorés et douceur tropicale',
    stampCode: 'THAILAND • CNX',
    coordinates: [98.9853, 18.7883],
    isoNumeric: '764',
    photos: [
      '/photos/thailand.jpg',
      '/photos/thailand-2.jpg',
      '/photos/thailand-3.jpg',
      '/photos/thailand-4.jpg',
    ],
    rotation: 2,
    palette: { sky: '#F5DFC6', accent: '#5E715B', detail: '#C99342' },
    sceneType: 'thailand',
  },
  {
    id: 'italie',
    country: 'Italie',
    city: 'Rome & Sicile',
    year: 2025,
    dateLabel: '2025',
    title: 'De la Ville Éternelle à la Sicile',
    memory:
      'Ruelles animées du Trastevere, coucher de soleil sur les vestiges romains, puis escapade sicilienne entre mer turquoise, agrumes et trattorias.',
    highlight: 'La Dolce Vita entre Rome et les côtes siciliennes',
    stampCode: 'ITALIA • 25',
    coordinates: [12.4964, 41.9028],
    isoNumeric: '380',
    photos: ['/photos/italie-1.jpg', '/photos/italie-2.jpg'],
    rotation: -2,
    palette: { sky: '#F6DEC8', accent: '#934227', detail: '#5E715B' },
    sceneType: 'italy',
  },
  {
    id: 'taiwan',
    country: 'Taïwan',
    city: 'Jiufen & Taipei',
    year: 2026,
    dateLabel: '2026',
    title: 'Brumes et lanternes de Jiufen',
    memory:
      'Dégustation de thé oolong dans les ruelles escarpées de Jiufen sous les lanternes rouges, et randonnées dans les montagnes brumeuses.',
    highlight: 'Les maisons de thé suspendues dans la brume des montagnes',
    stampCode: 'TAIWAN • TPE',
    coordinates: [121.5654, 25.033],
    isoNumeric: '158',
    photos: [
      '/photos/taiwan.jpg',
      '/photos/taiwan-2.jpg',
      '/photos/taiwan-3.jpg',
      '/photos/taiwan-4.jpg',
      '/photos/taiwan-5.jpg',
      '/photos/taiwan-6.jpg',
      '/photos/taiwan-7.jpeg',
    ],
    rotation: 1.5,
    palette: { sky: '#EBD3C0', accent: '#934227', detail: '#C99342' },
    sceneType: 'taiwan',
  },
];

export const SCHEDULE_SATURDAY: ScheduleEvent[] = [
  {
    time: '15h00',
    title: 'Cérémonie Laïque',
    location: '1990 rue de Merville, 59660 Haverskerque',
    description:
      'Accueil des invités et échange de nos vœux en plein air, accompagnés de musique et des mots de nos proches.',
    icon: 'rings',
  },
  {
    time: '16h30',
    title: 'Vin d’Honneur',
    location: 'Jardin & Cour d’Honneur',
    description:
      'Cocktail d’automne, spécialités locales et clins d’œil gourmands à nos voyages autour du monde.',
    icon: 'wine',
  },
  {
    time: '19h30',
    title: 'Dîner & Soirée Dansante',
    location: 'Salle de Réception — 1990 rue de Merville',
    description:
      'Dîner assis aux couleurs terracotta & automne, suivi de l’ouverture du bal et de la soirée jusqu’au bout de la nuit.',
    icon: 'music',
  },
];

export const SCHEDULE_SUNDAY: ScheduleEvent[] = [
  {
    time: '12h00',
    title: 'Le Rebond du Lendemain',
    location: '1990 rue de Merville, 59660 Haverskerque',
    description:
      'On prolonge les festivités dès midi autour d’un moment convivial, chaleureux et gourmand tous ensemble.',
    icon: 'sun',
  },
];

export const ACCOMMODATIONS: Accommodation[] = [
  {
    name: 'Au vert des lys',
    category: 'gites',
    commune: 'Haverskerque (à quelques minutes)',
    address: '184 Rue Verte, 59660 Haverskerque',
    format: 'Gîte, chambres d’hôtes & table d’hôtes',
    priceRange: '~85 € – 130 € / nuit',
    searchQuery: 'Au vert des lys Haverskerque',
    tag: 'Gîte & Chambres',
  },
  {
    name: 'Gîte Au Clair de la Lys',
    category: 'gites',
    commune: 'Haverskerque',
    address: '164 Rue du Onze Novembre, 62350 Haverskerque',
    format: 'Gîte indépendant (idéal familles ou groupes)',
    priceRange: '~120 € – 220 € / nuit (location entière)',
    searchQuery: 'Gîte Au Clair de la Lys Haverskerque',
    tag: 'Groupes & Familles',
  },
  {
    name: 'Gîte L’Érable',
    category: 'airbnb',
    commune: 'Haverskerque (proche Ferme d’Hercule)',
    address: 'Communiquée lors de la réservation',
    format: 'Meublé de tourisme (Airbnb)',
    priceRange: '~90 € – 150 € / nuit',
    searchQuery: 'Gîte L’Érable Haverskerque',
    bookingUrl: 'https://www.airbnb.fr/s/Haverskerque--France/homes',
    tag: 'Airbnb',
  },
  {
    name: 'Les Chambres du Grand-Treille',
    category: 'airbnb',
    commune: 'Haverskerque',
    address: 'Rue Basse, 59660 Haverskerque',
    format: 'Chambres d’hôtes / Hébergement rural',
    priceRange: '~85 € – 135 € / nuit',
    searchQuery: 'Les Chambres du Grand-Treille Haverskerque',
    tag: 'Airbnb / Booking',
  },
  {
    name: 'La Renaudière Hôtel & Brasserie',
    category: 'hotel',
    commune: 'Isbergues (secteur élargi)',
    address: '22 Rue de la Gare, 62330 Isbergues',
    format: 'Hôtel et brasserie',
    priceRange: '~70 € – 105 € / nuit',
    searchQuery: 'La Renaudière Hôtel Isbergues',
    tag: 'Hôtel',
  },
  {
    name: 'Le Magloire',
    category: 'hotel',
    commune: 'Haverskerque',
    address: '1373 Rue du Onze Novembre, 59660 Haverskerque',
    format: 'Repère local / Restauration',
    priceRange: 'Variable selon prestation',
    searchQuery: 'Le Magloire Haverskerque',
    tag: 'Adresse locale',
  },
  {
    name: 'Du Pain et des Jeux',
    category: 'hotel',
    commune: 'Steenbecque',
    address: '26 Place Jean Ruyssen, 59189 Steenbecque',
    format: 'Adresse locale dans le bassin rural voisin',
    priceRange: 'Selon prestation',
    searchQuery: 'Du Pain et des Jeux Steenbecque',
    tag: 'Secteur voisin',
  },
  {
    name: 'Le Moole Veld',
    category: 'hotel',
    commune: 'Steenbecque',
    address: '4 Rue de Saint-Omer, 59189 Steenbecque',
    format: 'Adresse complémentaire dans le secteur',
    priceRange: 'Selon prestation',
    searchQuery: 'Le Moole Veld Steenbecque',
    tag: 'Secteur voisin',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Où se garer le jour J ?',
    answer:
      'Un parking est disponible directement sur place à La Ferme d’Hercule (1990 Rue de Merville, 59660 Haverskerque).',
  },
  {
    question: 'Comment venir en train ou en voiture ?',
    answer:
      'En voiture via l’A25 (sortie Bailleul / Hazebrouck). En train : gare d’Hazebrouck (15 min) ou gares de Lille (40 min).',
  },
  {
    question: 'Régimes alimentaires & Allergies',
    answer:
      'Végétarien, vegan, sans gluten, sans lactose ou allergie particulière : indiquez-le simplement dans le formulaire RSVP pour vous et votre +1.',
  },
  {
    question: 'Quel est le délai pour répondre ?',
    answer:
      'Merci de nous faire parvenir votre réponse avant le 30 juin 2027 directement depuis l’onglet RSVP.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Quelle a été la toute première destination de voyage de Camille & Maxence ?',
    options: ['Rome, Italie', 'Barcelone, Espagne', 'Londres, Royaume-Uni', 'Kyoto, Japon'],
    correctIndex: 1,
    funFact: 'C’est à Barcelone en mai 2018 que tout a commencé, entre tapas et couchers de soleil !',
  },
  {
    id: 'q2',
    question: 'Quelle est la plus haute tour qu’ils aient faite ensemble ?',
    options: [
      'The Shard à Londres',
      'Tokyo Skytree au Japon',
      'La tour Taipei 101 à Taïwan',
      'Lotte World Tower à Séoul',
    ],
    correctIndex: 2,
    funFact: 'Culminant à 508 mètres, la célèbre tour Taipei 101 à Taïwan offre une vue vertigineuse !',
  },
  {
    id: 'q3',
    question: 'Où Camille & Maxence ont-ils voyagé en 2025 ?',
    options: ['Rome & Sicile', 'Thaïlande', 'Taïwan', 'Corée du Sud'],
    correctIndex: 0,
    funFact: 'Entre Rome et la Sicile en 2025… et c’est là que Maxence a fait sa demande en mariage !',
  },
  {
    id: 'q4',
    question: 'Dans quelle ville vivent-ils et d’où partent toutes leurs aventures depuis 2017 ?',
    options: ['Lille', 'Paris', 'Lyon', 'Bordeaux'],
    correctIndex: 1,
    funFact: 'Paris est leur port d’attache depuis 2017 avant chaque nouveau départ à l’aventure !',
  },
  {
    id: 'q7',
    question: 'Quel est le plat préféré de Maxence ?',
    options: ['Les sushis', 'Le ramen', 'La pizza napolitaine', 'Le pad thaï'],
    correctIndex: 1,
    funFact: 'Grand amateur de cuisine japonaise, Maxence ne résiste jamais à un bon bol de ramen !',
  },
  {
    id: 'q8',
    question: 'Quel est le plat préféré de Camille ?',
    options: [
      'La carbonnade flamande',
      'Les pâtes à la truffe',
      'Le risotto aux champignons',
      'La tartiflette',
    ],
    correctIndex: 0,
    funFact: 'Un grand classique du Nord : la carbonnade flamande reste son plat réconfortant favori !',
  },
  {
    id: 'q9',
    question: 'Dans quelle ville avons-nous déménagé en février 2027 ?',
    options: ['Versailles', 'Saint-Cyr-l’École', 'Rueil-Malmaison', 'Boulogne-Billancourt'],
    correctIndex: 1,
    funFact: 'En février 2027, Camille & Maxence ont posé leurs valises à Saint-Cyr-l’École !',
  },
  {
    id: 'q5',
    question: 'Quelle île ont-ils explorée en 2022 entre cirques volcaniques et lagon turquoise ?',
    options: ['La Corse', 'L’Île de la Réunion', 'La Sicile', 'Taïwan'],
    correctIndex: 1,
    funFact: 'Cap sur l’Île de la Réunion en 2022, entre Mafate, le Piton de la Fournaise et l’océan Indien !',
  },
  {
    id: 'q6',
    question: 'À quelle heure débute la cérémonie laïque le samedi 11 septembre 2027 ?',
    options: ['14h00', '15h00', '16h30', '19h30'],
    correctIndex: 1,
    funFact: 'Rendez-vous à 15h00 à La Ferme d’Hercule, suivi du vin d’honneur à 16h30 et du dîner à 19h30 !',
  },
];

export const WITNESSES: Witness[] = [
  {
    id: 'edouard',
    firstName: 'Édouard',
    lastName: 'Gillard',
    side: 'groom',
    role: 'Témoin de Maxence',
    phone: '06 48 72 65 47',
    description: 'Description du profil à personnaliser (lien avec le marié, anecdotes, rôle le jour J…).',
  },
  {
    id: 'romain',
    firstName: 'Romain',
    lastName: 'Fontaine',
    side: 'groom',
    role: 'Témoin de Maxence',
    phone: '06 08 98 32 86',
    description: 'Description du profil à personnaliser (lien avec le marié, anecdotes, rôle le jour J…).',
  },
  {
    id: 'julien',
    firstName: 'Julien',
    lastName: 'Campos Cruz',
    side: 'groom',
    role: 'Témoin de Maxence',
    phone: '06 28 48 36 32',
    description: 'Description du profil à personnaliser (lien avec le marié, anecdotes, rôle le jour J…).',
  },
  {
    id: 'lolita',
    firstName: 'Lolita',
    lastName: 'Perron',
    side: 'bride',
    role: 'Témoin de Camille • Maîtresse de cérémonie',
    phone: '06 02 33 24 34',
    description:
      'Témoin de Camille et maîtresse de cérémonie : votre contact privilégié pour coordonner les discours, animations et surprises du jour J.',
  },
  {
    id: 'romane',
    firstName: 'Romane',
    lastName: 'Gosse',
    side: 'bride',
    role: 'Témoin de Camille',
    phone: '06 41 67 55 51',
    description: 'Description du profil à personnaliser (lien avec la mariée, anecdotes, rôle le jour J…).',
  },
  {
    id: 'clara',
    firstName: 'Clara',
    lastName: 'Annaert',
    side: 'bride',
    role: 'Témoin de Camille',
    phone: '06 76 11 08 35',
    description: 'Description du profil à personnaliser (lien avec la mariée, anecdotes, rôle le jour J…).',
  },
];
