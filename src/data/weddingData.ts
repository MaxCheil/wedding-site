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
   * Chemin vers votre vraie photo (ex: '/photos/italie.jpg' dans public/photos/).
   * Laissez undefined pour afficher l'illustration en attendant vos photos.
   */
  photoUrl?: string;
  rotation: number;
  palette: {
    sky: string;
    accent: string;
    detail: string;
  };
  sceneType: 'barcelona' | 'italy' | 'london' | 'corsica' | 'japan' | 'korea' | 'taiwan' | 'thailand';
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
  contactCamille: '06 12 34 56 78',
  contactPhone: '06 98 76 54 32',
  contactName: 'Maxence',
  contactEmail: 'bonjour@camilleetmaxence2027.fr',
  rsvpWebhookUrl:
    'https://script.google.com/macros/s/AKfycbz1HDQTPvYIhNMZR6Q1JbRLR1zeQQhG4oFrnL4YWYDotM-hjN3ACgNaz0mflJorzgWv/exec',
};

export const TRAVEL_DESTINATIONS: TravelDestination[] = [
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
    rotation: -3,
    palette: { sky: '#F4D5B8', accent: '#B85A3A', detail: '#C99342' },
    sceneType: 'barcelona',
  },
  {
    id: 'italie',
    country: 'Italie',
    city: 'Florence & Rome',
    year: 2019,
    dateLabel: 'Septembre 2019',
    title: 'La Dolce Vita en Vespa',
    memory:
      'Des couchers de soleil dorés sur le Ponte Vecchio aux ruelles animées du Trastevere, entre glaces à la pistache et espresso du matin.',
    highlight: 'Coup de foudre pour les collines toscanes et les dîners aux chandelles',
    stampCode: 'ITALIA • 19',
    coordinates: [11.2558, 43.7696],
    isoNumeric: '380',
    rotation: 2,
    palette: { sky: '#F6DEC8', accent: '#934227', detail: '#5E715B' },
    sceneType: 'italy',
  },
  {
    id: 'londres',
    country: 'Royaume-Uni',
    city: 'Londres',
    year: 2020,
    dateLabel: 'Octobre 2020',
    title: 'Balades d’automne à Notting Hill',
    memory:
      'Feuilles dorées à Hyde Park, librairies cosy de Soho, marchés de Borough Market et lumières chaleureuses des pubs londoniens sous la brume d’octobre.',
    highlight: 'Thé chaud à Covent Garden & balade au bord de la Tamise',
    stampCode: 'LON • UK',
    coordinates: [-0.1276, 51.5072],
    isoNumeric: '826',
    rotation: -1.8,
    palette: { sky: '#EBD8C8', accent: '#1E334B', detail: '#B85A3A' },
    sceneType: 'london',
  },
  {
    id: 'corse',
    country: 'Corse',
    city: 'Bonifacio',
    year: 2021,
    dateLabel: 'Septembre 2021',
    title: 'Les falaises au coucher du soleil',
    memory:
      'Randonnées sauvages sur les sentiers côtiers, baignades dans des criques secrètes et apéritifs face aux falaises calcaires dorées par l’automne naissant.',
    highlight: 'Les falaises de Bonifacio embrasées par le soleil couchant',
    stampCode: 'CORSE • 2A',
    coordinates: [9.1594, 41.3872],
    isoNumeric: '250',
    rotation: -2,
    palette: { sky: '#DFC5B0', accent: '#1E334B', detail: '#C86D4A' },
    sceneType: 'corsica',
  },
  {
    id: 'japon',
    country: 'Japon',
    city: 'Kyoto & Tokyo',
    year: 2022,
    dateLabel: 'Novembre 2022',
    title: 'Érables d’automne à Kyoto',
    memory:
      'Sous les érables flamboyants de Kiyomizu-dera, entre cérémonies du thé, ryokans traditionnels et nuits électriques dans les ruelles de Shinjuku.',
    highlight: 'Notre amour pour les couleurs d’automne est né à Kyoto',
    stampCode: 'JAPAN • KIX',
    coordinates: [135.7681, 35.0116],
    isoNumeric: '392',
    rotation: 3,
    palette: { sky: '#F3D2BE', accent: '#B85A3A', detail: '#2C211B' },
    sceneType: 'japan',
  },
  {
    id: 'coree',
    country: 'Corée du Sud',
    city: 'Séoul & Busan',
    year: 2023,
    dateLabel: 'Octobre 2023',
    title: 'Lanternes, palais & marchés',
    memory:
      'Balades en hanbok au palais Gyeongbokgung, barbecues fumants dans Hongdae et brise marine face aux maisons colorées de Gamcheon à Busan.',
    highlight: 'Les marchés de nuit et les couchers de soleil sur la mer de l’Est',
    stampCode: 'KOREA • SEL',
    coordinates: [126.978, 37.5665],
    isoNumeric: '410',
    rotation: -2.5,
    palette: { sky: '#EAD4C3', accent: '#1E334B', detail: '#C99342' },
    sceneType: 'korea',
  },
  {
    id: 'taiwan',
    country: 'Taïwan',
    city: 'Jiufen & Taipei',
    year: 2024,
    dateLabel: 'Printemps 2024',
    title: 'Brumes et lanternes de Jiufen',
    memory:
      'Dégustation de thé oolong dans les ruelles escarpées de Jiufen sous les lanternes rouges, et randonnées dans les gorges verdoyantes.',
    highlight: 'Les maisons de thé suspendues dans la brume des montagnes',
    stampCode: 'TAIWAN • TPE',
    coordinates: [121.5654, 25.033],
    isoNumeric: '158',
    rotation: 2,
    palette: { sky: '#EBD3C0', accent: '#934227', detail: '#C99342' },
    sceneType: 'taiwan',
  },
  {
    id: 'thailande',
    country: 'Thaïlande',
    city: 'Chiang Mai & Bangkok',
    year: 2025,
    dateLabel: 'Janvier 2025',
    title: 'Temples dorés & jungle du Nord',
    memory:
      'Rencontre inoubliable avec les éléphants dans les montagnes de Chiang Mai, cours de cuisine thaïe et balade en bateau sur le Chao Phraya.',
    highlight: 'C’est après ce voyage que nous avons dit oui pour la vie',
    stampCode: 'THAILAND • CNX',
    coordinates: [98.9853, 18.7883],
    isoNumeric: '764',
    rotation: -1.5,
    palette: { sky: '#F5DFC6', accent: '#5E715B', detail: '#C99342' },
    sceneType: 'thailand',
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
    name: 'Au cœur de la lys',
    category: 'gites',
    commune: 'Merville (commune voisine)',
    address: '43 Rue de la Chapelle Guaquière, 59660 Merville',
    format: 'Chambres d’hôtes / Gîte',
    priceRange: '~80 € – 120 € / nuit',
    searchQuery: 'Au cœur de la lys Merville',
    tag: 'Commune voisine',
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
    question: 'Dans quel pays ont-ils découvert leur passion pour les couleurs d’automne ?',
    options: ['Taïwan', 'Corée du Sud', 'Japon', 'Thaïlande'],
    correctIndex: 2,
    funFact: 'À Kyoto en novembre 2022, les érables rougeoyants ont inspiré le thème terracotta & automne du mariage.',
  },
  {
    id: 'q3',
    question: 'Quel moyen de transport ont-ils privilégié pour sillonner la Toscane en 2019 ?',
    options: ['Vélo électrique', 'Vespa', 'Train de nuit', 'Cabriolet vintage'],
    correctIndex: 1,
    funFact: 'Une Vespa sur les routes sinueuses entre Florence et la campagne toscane !',
  },
  {
    id: 'q4',
    question: 'À quelle heure débute le rebond du dimanche ?',
    options: ['10h00', '11h00', '12h00', '14h00'],
    correctIndex: 2,
    funFact: 'Rendez-vous vers 12h00 au 1990 rue de Merville à Haverskerque pour prolonger la fête !',
  },
];
