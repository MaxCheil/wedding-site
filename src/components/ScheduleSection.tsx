import React from 'react';
import { Car, Clock, MapPin, Music, Sparkles, Sun, Utensils, Wine } from 'lucide-react';
import { SCHEDULE_SATURDAY, SCHEDULE_SUNDAY, WEDDING_CONFIG, type ScheduleEvent } from '../data/weddingData';
import { BotanicalDivider } from './BotanicalDecor';

function renderEventIcon(icon: ScheduleEvent['icon']) {
  switch (icon) {
    case 'rings':
      return <Sparkles className="h-5 w-5" />;
    case 'wine':
      return <Wine className="h-5 w-5" />;
    case 'utensils':
      return <Utensils className="h-5 w-5" />;
    case 'music':
      return <Music className="h-5 w-5" />;
    case 'sun':
    default:
      return <Sun className="h-5 w-5" />;
  }
}

export const ScheduleSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B24F30]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#B24F30]">
          <Clock className="h-3.5 w-3.5" />
          11 &amp; 12 Septembre 2027
        </span>
        <h1 className="mt-3 font-script text-5xl text-[#B24F30] sm:text-6xl">
          Nous avons le plaisir de vous inviter
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#785545] sm:text-base">
          {WEDDING_CONFIG.venueTitle} — {WEDDING_CONFIG.venueName}, {WEDDING_CONFIG.venueAddress}
        </p>
        <BotanicalDivider className="mx-auto mt-3 h-6 w-44" />
      </div>

      {/* Samedi */}
      <div className="mt-10">
        <div className="mb-6 flex items-center justify-between border-b border-[#B24F30]/20 pb-3">
          <h2 className="font-serif text-3xl font-semibold text-[#B24F30] sm:text-4xl">
            Samedi 11 Septembre
          </h2>
          <span className="hidden rounded-full bg-[#FAF6EE] px-3 py-1 text-xs font-semibold text-[#785545] sm:inline-block">
            {WEDDING_CONFIG.venueTitle}
          </span>
        </div>

        <div className="relative space-y-5 pl-6 before:absolute before:bottom-4 before:left-2.5 before:top-4 before:w-0.5 before:bg-[#C69A84]">
          {SCHEDULE_SATURDAY.map((event) => (
            <div key={event.time} className="relative">
              <span className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#F4EDE2] bg-[#B24F30]" />
              <div className="fairepart-ivory flex flex-col gap-4 rounded-2xl p-5 transition hover:border-[#B24F30]/45 sm:flex-row sm:items-start">
                <div className="flex shrink-0 items-center gap-3 sm:w-36 sm:flex-col sm:items-start sm:gap-1.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#B24F30]/10 text-[#B24F30]">
                    {renderEventIcon(event.icon)}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#B24F30]">{event.time}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-semibold text-[#4A2B1D]">{event.title}</h3>
                  {event.location && (
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B24F30]">
                      <MapPin className="h-3.5 w-3.5" />
                      {event.location}
                    </p>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-[#785545]">{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dimanche */}
      <div className="mt-12">
        <div className="mb-6 border-b border-[#B24F30]/20 pb-3">
          <h2 className="font-serif text-3xl font-semibold text-[#B24F30] sm:text-4xl">
            Le Lendemain — Dimanche 12 Septembre
          </h2>
        </div>

        {SCHEDULE_SUNDAY.map((event) => (
          <div
            key={event.time}
            className="fairepart-ivory flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-start"
          >
            <div className="flex shrink-0 items-center gap-3 sm:w-40 sm:flex-col sm:items-start sm:gap-1.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#B24F30]/10 text-[#B24F30]">
                {renderEventIcon(event.icon)}
              </span>
              <span className="font-serif text-2xl font-bold text-[#B24F30]">Dès {event.time}</span>
            </div>
            <div className="flex-1">
              <h3 className="font-serif text-2xl font-semibold text-[#4A2B1D]">{event.title}</h3>
              {event.location && (
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B24F30]">
                  <MapPin className="h-3.5 w-3.5" />
                  {event.location}
                </p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-[#785545]">{event.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Info Parking */}
      <div className="mt-10 flex items-start gap-3.5 rounded-2xl border border-[#B24F30]/20 bg-[#FAF6EE] p-5">
        <Car className="mt-0.5 h-5 w-5 shrink-0 text-[#B24F30]" />
        <div className="text-sm text-[#4A2B1D]">
          <strong className="text-[#B24F30]">Stationnement sur place :</strong>{' '}
          Un parking est à votre disposition directement à <strong>{WEDDING_CONFIG.venueTitle}</strong> ({WEDDING_CONFIG.venueName},{' '}
          {WEDDING_CONFIG.venueAddress}).
        </div>
      </div>
    </section>
  );
};
