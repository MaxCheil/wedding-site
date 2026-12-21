import { WEDDING_CONFIG } from '../data/weddingData';

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

export const QUICK_CHAT_PROMPTS = [
  'Où se déroule le mariage ?',
  'Quel est le programme ?',
  'Quel est le dress code ?',
  'Où se garer ?',
  'Date limite RSVP ?',
  'Vos voyages ?',
];

export function getBotReply(input: string): string {
  const q = input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  if (q.includes('lieu') || q.includes('adresse') || q.includes('ou ') || q.includes('haverskerque') || q.includes('merville') || q.includes('ferme')) {
    return `Le mariage se déroule à ${WEDDING_CONFIG.venueTitle}, ${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}. Un parking et un couchage sur place (vendredi et samedi) sont disponibles.`;
  }

  if (q.includes('heure') || q.includes('horaire') || q.includes('programme') || q.includes('ceremonie') || q.includes('rebond') || q.includes('diner') || q.includes('vin') || q.includes('mairie') || q.includes('lille')) {
    return `Vendredi 10 sept. : cérémonie civile à 14h40 à la mairie de Lille. Samedi 11 sept. : cérémonie laïque à 15h00, vin d’honneur à 16h30, dîner & soirée à 19h30. Dimanche 12 sept. : rebond dès 12h00 !`;
  }

  if (q.includes('dress') || q.includes('tenue') || q.includes('couleur') || q.includes('habill')) {
    return `Le thème est inspiré de notre faire-part : terracotta, sienne brûlée, cuivre doux, lin ivoire et tons chauds.`;
  }

  if (q.includes('garer') || q.includes('parking') || q.includes('transport') || q.includes('voiture') || q.includes('train') || q.includes('avion')) {
    return `Un parking est prévu sur place au 1990 rue de Merville, 59660 Haverskerque. Accès par l’A25, gare d’Hazebrouck (15 min) ou Lille (40 min).`;
  }

  if (q.includes('hotel') || q.includes('dormir') || q.includes('hebergement') || q.includes('couchage')) {
    return `Un couchage sur place à La Ferme d’Hercule est proposé pour les nuits de vendredi et de samedi ! Des hôtels et gîtes sont aussi disponibles à Merville et Hazebrouck (10–15 min).`;
  }

  if (q.includes('rsvp') || q.includes('repon') || q.includes('delai') || q.includes('date limite') || q.includes('quand') || q.includes('+1')) {
    return `Merci de confirmer votre présence (et celle de votre +1 si vous venez accompagné) avant le ${WEDDING_CONFIG.rsvpDeadline} depuis l’onglet RSVP.`;
  }

  if (q.includes('allerg') || q.includes('regime') || q.includes('vegetar') || q.includes('gluten')) {
    return `Aucun souci ! Vous pouvez préciser votre régime alimentaire et celui de votre +1 directement dans le formulaire RSVP.`;
  }

  if (q.includes('voyage') || q.includes('carte') || q.includes('destination')) {
    return `Notre carnet de voyage retrace nos 8 escales : Barcelone, Italie, Londres, Corse, Japon, Corée du Sud, Taïwan et Thaïlande !`;
  }

  if (q.includes('bonjour') || q.includes('salut') || q.includes('coucou') || q.includes('merci')) {
    return `Avec grand plaisir ! N’hésitez pas si vous avez d’autres questions sur le mariage de Camille & Maxence, ou contactez ${WEDDING_CONFIG.contactName} au ${WEDDING_CONFIG.contactPhone}.`;
  }

  return `Je n’ai pas cette info précise sous la main, mais vous pouvez consulter les onglets Infos Pratiques & Programme, ou contacter ${WEDDING_CONFIG.contactName} au ${WEDDING_CONFIG.contactPhone} !`;
}
