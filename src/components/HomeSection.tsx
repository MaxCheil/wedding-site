import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Compass, Heart, Info, MapPin, MessageCircle } from 'lucide-react';
import { TRAVEL_DESTINATIONS, WEDDING_CONFIG } from '../data/weddingData';
import {
  BotanicalDivider,
  BotanicalFrame,
  DestinationVisual,
  FermeHerculeIllustration,
  MonogramCM,
} from './BotanicalDecor';

export type PageId = 'home' | 'travel' | 'schedule' | 'info' | 'quiz' | 'rsvp';

interface HomeSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenChat: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_CONFIG.dateISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const HomeSection: React.FC<HomeSectionProps> = ({ onNavigate, onOpenChat }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Hero inspiré directement de la couverture terracotta du faire-part */}
      <section className="px-3 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5">
        <div className="fairepart-terracotta relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-3.5 sm:p-5 lg:p-6">
          {/* Couronne de feuillage sur les 4 côtés comme sur le faire-part */}
          <BotanicalFrame light />
          <div className="relative z-10 px-6 pb-8 pt-6 text-center sm:px-8 sm:py-5 lg:py-6">
            <MonogramCM light className="mx-auto h-14 w-16 sm:h-16 sm:w-20 lg:h-20 lg:w-24" />

            <p className="mt-1.5 font-script text-3xl leading-none text-[#FAF6EE] sm:mt-2 sm:text-4xl lg:text-5xl">
              Camille et Maxence
            </p>

            {/* Illustration au trait de La Ferme d'Hercule comme sur le faire-part */}
            <FermeHerculeIllustration className="mx-auto mt-2 h-[140px] w-auto sm:mt-2.5 sm:h-[min(195px,24svh)] lg:h-[min(210px,25svh)]" />

            <h1 className="mt-2 font-serif text-xl font-semibold italic tracking-wide text-[#FAF6EE] sm:mt-2.5 sm:text-2xl lg:text-3xl">
              Samedi 11 Septembre 2027
            </h1>

            <BotanicalDivider light className="mx-auto mt-2 h-4 w-36 opacity-85 sm:h-5 sm:w-40" />

            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-medium text-[#FAF6EE]/90 sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#FAF6EE]" />
                {WEDDING_CONFIG.venueTitle} • {WEDDING_CONFIG.venueName}, {WEDDING_CONFIG.venueAddress}
              </span>
            </p>

            {/* Compte à rebours */}
            <div className="mx-auto mt-3.5 grid max-w-[300px] grid-cols-4 gap-1.5 sm:mt-4 sm:max-w-md sm:gap-3">
              {[
                { label: 'Jours', value: timeLeft.days },
                { label: 'Heures', value: timeLeft.hours },
                { label: 'Minutes', value: timeLeft.minutes },
                { label: 'Secondes', value: timeLeft.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="min-w-0 overflow-hidden rounded-xl border border-[#FAF6EE]/30 bg-[#7E341A]/55 px-1 py-1.5 backdrop-blur-sm sm:px-2 sm:py-2"
                >
                  <div className="font-serif text-lg font-bold text-[#FAF6EE] sm:text-2xl">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 truncate text-[9px] font-semibold uppercase tracking-normal text-[#FAF6EE]/85 sm:text-[10px] sm:tracking-wider">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Boutons d'action */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate('rsvp')}
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF6EE] px-5 py-2 text-xs font-bold text-[#B24F30] shadow-md transition hover:bg-white sm:px-6 sm:py-2.5 sm:text-sm"
              >
                <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Confirmer ma présence (RSVP)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('travel')}
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF6EE]/60 bg-transparent px-5 py-2 text-xs font-semibold text-[#FAF6EE] transition hover:bg-[#FAF6EE]/15 sm:px-6 sm:py-2.5 sm:text-sm"
              >
                <Compass className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Notre Carte de Voyage
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Note importante sur l'accueil (sans enfant sauf impossibilité) */}
      <section className="px-3 pb-2 sm:px-6 lg:px-8">
        <div className="fairepart-ivory mx-auto flex max-w-4xl items-start gap-3.5 rounded-2xl border-l-4 border-l-[#B24F30] px-5 py-4 sm:items-center sm:px-6">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B24F30]/12 text-[#B24F30]">
            <Info className="h-4 w-4" />
          </div>
          <div className="text-sm leading-relaxed text-[#4A2B1D]">
            <strong className="font-semibold text-[#B24F30]">Note importante :</strong> Pour que
            chacun puisse profiter pleinement de la fête, cette journée est prévue entre adultes{' '}
            <strong className="font-semibold">(sans enfant, sauf impossibilité de garde)</strong>.
          </div>
        </div>
      </section>

      {/* Aperçu Carnet de Voyage (8 destinations) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B24F30]">
              Notre Histoire en {TRAVEL_DESTINATIONS.length} Escales
            </span>
            <h2 className="mt-1 font-script text-4xl text-[#4A2B1D] sm:text-5xl">
              Les voyages qui nous ressemblent
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('travel')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B24F30] transition hover:text-[#7E341A]"
          >
            Ouvrir la carte interactive
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TRAVEL_DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => onNavigate('travel')}
              className="polaroid-card group rounded-xl p-2 text-left"
              style={{ transform: `rotate(${dest.rotation * 0.45}deg)` }}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E6D9C7]">
                <DestinationVisual destination={dest} />
              </div>
              <div className="mt-2 px-0.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#B24F30]">
                  {dest.year}
                </div>
                <div className="truncate font-serif text-base font-semibold text-[#4A2B1D]">
                  {dest.city === 'Paris' || dest.city === 'Barcelone' || dest.city === 'Londres'
                    ? dest.city
                    : dest.country}
                </div>
                <div className="truncate text-[11px] text-[#785545]">{dest.city}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Cartes d'accès rapide dans le style ivoire + terracotta du faire-part */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="fairepart-ivory rounded-2xl p-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B24F30]">
              <Calendar className="h-3.5 w-3.5" />
              11 &amp; 12 Septembre 2027
            </span>
            <h3 className="mt-2 font-script text-3xl text-[#4A2B1D]">Le Programme</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#785545]">
              À La Ferme d’Hercule : samedi 15h00 cérémonie laïque, 16h30 vin d’honneur, 19h30 dîner &amp; soirée, et rebond le dimanche dès 12h00.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B24F30] hover:underline"
            >
              Voir les horaires <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="fairepart-ivory rounded-2xl p-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B24F30]">
              Haverskerque &amp; Alentours
            </span>
            <h3 className="mt-2 font-script text-3xl text-[#4A2B1D]">
              Infos Pratiques et Contacts
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#785545]">
              Accès à La Ferme d’Hercule (1990 Rue de Merville, 59660 Haverskerque), parking sur place, FAQ et contacts des témoins.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('info')}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B24F30] hover:underline"
            >
              Voir les infos pratiques <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="fairepart-terracotta rounded-2xl p-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FAF6EE]/80">
              Assistant &amp; Quiz
            </span>
            <h3 className="mt-2 font-script text-3xl text-[#FAF6EE]">
              Une question rapide ?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#FAF6EE]/85">
              Testez vos connaissances sur notre histoire avec le Quiz ou posez vos questions à notre mini-chatbot interactif.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6EE] px-4 py-2 text-xs font-bold text-[#B24F30] transition hover:bg-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Ouvrir le Chatbot
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF6EE]/50 px-4 py-2 text-xs font-semibold text-[#FAF6EE] transition hover:bg-[#FAF6EE]/15"
              >
                Faire le Quiz
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
