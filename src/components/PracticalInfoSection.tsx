import React, { useState } from 'react';
import {
  Car,
  ChevronDown,
  Download,
  MapPin,
  MessageCircle,
  Plane,
  Star,
  Train,
} from 'lucide-react';
import {
  ACCOMMODATIONS,
  DRESS_CODE_SWATCHES,
  FAQ_ITEMS,
  WEDDING_CONFIG,
} from '../data/weddingData';
import { BotanicalDivider } from './BotanicalDecor';

export const PracticalInfoSection: React.FC<{ onOpenChat: () => void }> = ({ onOpenChat }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleDownloadList = () => {
    const content = [
      `${WEDDING_CONFIG.coupleNames.toUpperCase()} — ${WEDDING_CONFIG.dateDisplay}`,
      `Lieu : ${WEDDING_CONFIG.venueTitle}, ${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}`,
      `Cérémonie civile : ${WEDDING_CONFIG.civilCeremony}`,
      '',
      '=== HÉBERGEMENTS & COUCHAGE ===',
      ...ACCOMMODATIONS.map(
        (a) => `- ${a.name} (${a.distance}) | ${a.priceRange}\n  ${a.description}`
      ),
      '',
      '=== TRANSPORTS & ACCÈS ===',
      '- Train : Gare d’Hazebrouck (15 min) ou Lille-Europe / Lille-Flandres (40 min)',
      '- Avion : Aéroport de Lille-Lesquin (45 min)',
      '- Voiture : Accès par l’A25, parking sur place',
      '',
      `Contacts : Camille (${WEDDING_CONFIG.contactCamille}) • Maxence (${WEDDING_CONFIG.contactPhone})`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Infos-Hebergements-Camille-Maxence.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h1 className="font-script text-5xl text-[#9E4424] sm:text-6xl">
            Informations &amp; Hébergement
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#785545] sm:text-base">
            Tout ce qu’il faut savoir pour nous rejoindre à {WEDDING_CONFIG.venueTitle} et organiser votre week-end.
          </p>
          <BotanicalDivider className="mx-auto mt-3 h-6 w-44" />
        </div>

        {/* Grille 3 colonnes */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Colonne 1 : Venir sur place */}
          <div className="fairepart-ivory flex flex-col rounded-2xl p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#9E4424]">Venir sur Place</h2>

            <div className="relative mt-4 overflow-hidden rounded-xl border border-[#E6D9C7] bg-[#F4EDE2]">
              <svg viewBox="0 0 320 120" className="h-28 w-full" aria-hidden="true">
                <rect width="320" height="120" fill="#EFE4D5" />
                <path d="M0 90 Q90 60 180 85 T320 70" stroke="#D8BEA9" strokeWidth="10" fill="none" />
                <path d="M35 120 Q130 50 280 20" stroke="#FAF6EE" strokeWidth="4" fill="none" />
                <path d="M0 40 Q120 45 320 95" stroke="#E6D9C7" strokeWidth="3" fill="none" />
                <g transform="translate(178, 52)">
                  <circle r="14" fill="#9E4424" opacity="0.2" />
                  <circle r="7" fill="#9E4424" stroke="#FAF6EE" strokeWidth="2" />
                </g>
              </svg>
              <a
                href="https://maps.google.com/?q=1990+rue+de+Merville,59660+Haverskerque,France"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-2 right-2 rounded-lg bg-[#FAF6EE]/95 px-2.5 py-1 text-[11px] font-semibold text-[#9E4424] shadow-sm transition hover:bg-[#9E4424] hover:text-[#FAF6EE]"
              >
                Ouvrir Google Maps ↗
              </a>
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-sm font-semibold text-[#4A2B1D]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4424]" />
              <span>
                {WEDDING_CONFIG.venueTitle}
                <br />
                <span className="font-normal text-[#785545]">
                  {WEDDING_CONFIG.venueName}, {WEDDING_CONFIG.venueAddress}
                </span>
              </span>
            </p>

            <div className="mt-4 space-y-2.5">
              <div className="flex items-center gap-3 rounded-xl border border-[#E6D9C7] bg-[#F4EDE2]/60 px-3.5 py-2.5 text-sm">
                <Train className="h-4 w-4 shrink-0 text-[#9E4424]" />
                <span>
                  <strong>Train :</strong> Hazebrouck (15 min) / Lille (40 min)
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#E6D9C7] bg-[#F4EDE2]/60 px-3.5 py-2.5 text-sm">
                <Plane className="h-4 w-4 shrink-0 text-[#9E4424]" />
                <span>
                  <strong>Avion :</strong> Lille-Lesquin (45 min)
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#E6D9C7] bg-[#F4EDE2]/60 px-3.5 py-2.5 text-sm">
                <Car className="h-4 w-4 shrink-0 text-[#9E4424]" />
                <span>
                  <strong>Voiture :</strong> A25, parking sur place
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-[#9E4424] p-3.5 text-xs leading-relaxed text-[#FAF6EE]">
              <strong>Cérémonie civile :</strong> Vendredi 10 septembre 2027 à <strong>14h40</strong> à
              la mairie de Lille, suivie d’un moment à La Ferme d’Hercule.
            </div>
          </div>

          {/* Colonne 2 : Où Dormir ? */}
          <div className="fairepart-ivory flex flex-col rounded-2xl p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#9E4424]">
              Couchage &amp; Hébergements
            </h2>

            <div className="mt-4 flex-1 space-y-3.5">
              {ACCOMMODATIONS.map((hotel) => (
                <div
                  key={hotel.name}
                  className="rounded-xl border border-[#E6D9C7] bg-[#F4EDE2]/55 p-4 transition hover:border-[#9E4424]/45"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-bold text-[#4A2B1D]">{hotel.name}</h3>
                    <span className="rounded-full bg-[#9E4424]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#9E4424]">
                      {hotel.tag}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center gap-2 text-xs text-[#785545]">
                    {hotel.stars > 0 && (
                      <span className="inline-flex items-center text-[#C66D49]">
                        {Array.from({ length: hotel.stars }).map((_, idx) => (
                          <Star key={idx} className="h-3 w-3 fill-current" />
                        ))}
                      </span>
                    )}
                    <span>{hotel.distance}</span>
                    <span>•</span>
                    <span>{hotel.priceRange}</span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#785545]">
                    {hotel.description}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleDownloadList}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#9E4424] bg-[#FAF6EE] px-4 py-2.5 text-sm font-semibold text-[#9E4424] transition hover:bg-[#9E4424] hover:text-[#FAF6EE]"
            >
              <Download className="h-4 w-4" />
              Télécharger la fiche complète (.txt)
            </button>
          </div>

          {/* Colonne 3 : Détails & Dress Code + FAQ */}
          <div className="fairepart-ivory flex flex-col rounded-2xl p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#9E4424]">
              Détails &amp; Palette
            </h2>

            <div className="mt-4 rounded-xl border border-[#E6D9C7] bg-[#F4EDE2]/60 p-4">
              <div className="text-sm font-bold text-[#4A2B1D]">Tenue de Fête • Terracotta &amp; Lin</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#785545]">
                Inspirez-vous des couleurs de notre faire-part : terracotta, sienne brûlée, cuivre doux, lin ivoire et tons chauds.
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                {DRESS_CODE_SWATCHES.map((swatch) => (
                  <div key={swatch.name} className="group flex flex-col items-center gap-1">
                    <span
                      className="h-8 w-8 rounded-full border-2 border-[#FAF6EE] shadow-sm ring-1 ring-[#4A2B1D]/15 transition group-hover:scale-110"
                      style={{ backgroundColor: swatch.hex }}
                      title={swatch.name}
                    />
                    <span className="text-[10px] font-medium text-[#785545]">{swatch.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Accordéon FAQ */}
            <div className="mt-4 space-y-2.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-xl border border-[#E6D9C7] bg-[#FCF9F2]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-semibold text-[#4A2B1D] transition hover:bg-[#F4EDE2]/60"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#9E4424] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E6D9C7]/80 bg-[#F4EDE2]/45 px-4 py-3 text-xs leading-relaxed text-[#785545]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bannière contacts fidèle au faire-part */}
        <div className="fairepart-ivory mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl px-5 py-4 text-center text-sm text-[#4A2B1D]">
          <MessageCircle className="h-4 w-4 text-[#9E4424]" />
          <span>
            Une question ?{' '}
            <button
              type="button"
              onClick={onOpenChat}
              className="font-semibold text-[#9E4424] underline decoration-[#9E4424]/50 underline-offset-4 hover:text-[#7E341A]"
            >
              Notre Chatbot
            </button>{' '}
            • Camille ({WEDDING_CONFIG.contactCamille}) • Maxence ({WEDDING_CONFIG.contactPhone})
          </span>
        </div>
      </div>
    </section>
  );
};
