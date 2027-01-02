import React, { useState } from 'react';
import {
  Car,
  ChevronDown,
  Download,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Train,
  Users,
} from 'lucide-react';
import {
  ACCOMMODATIONS,
  FAQ_ITEMS,
  WEDDING_CONFIG,
  WITNESSES,
  type Accommodation,
  type Witness,
} from '../data/weddingData';
import { BotanicalDivider } from './BotanicalDecor';

type CategoryFilter = 'all' | Accommodation['category'];
type WitnessFilter = 'all' | Witness['side'];

function getWitnessInitials(witness: Witness): string {
  const first = witness.firstName.trim().charAt(0).toUpperCase();
  const hasRealLastName = witness.lastName.trim() && !witness.lastName.includes('[');
  const last = hasRealLastName ? witness.lastName.trim().charAt(0).toUpperCase() : '';
  return `${first}${last}`;
}

function getTelHref(phone: string): string | undefined {
  const cleaned = phone.replace(/[^+\d]/g, '');
  return cleaned.length >= 6 ? `tel:${cleaned}` : undefined;
}

export const PracticalInfoSection: React.FC<{ onOpenChat: () => void }> = ({ onOpenChat }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [witnessFilter, setWitnessFilter] = useState<WitnessFilter>('all');

  const filteredWitnesses = (
    witnessFilter === 'all' ? WITNESSES : WITNESSES.filter((w) => w.side === witnessFilter)
  )
    .slice()
    .sort((a, b) => a.firstName.localeCompare(b.firstName, 'fr', { sensitivity: 'base' }));

  const filteredAccommodations =
    categoryFilter === 'all'
      ? ACCOMMODATIONS
      : ACCOMMODATIONS.filter((a) => a.category === categoryFilter);

  const handleDownloadList = () => {
    const formatBlock = (items: Accommodation[]) =>
      items
        .map(
          (a) =>
            `• ${a.name}\n  - Lieu / Commune : ${a.commune}\n  - Adresse : ${a.address}\n  - Format : ${a.format}\n  - Moyenne de prix : ${a.priceRange}\n  - Recherche : "${a.searchQuery}" sur Google Maps / plateformes`
        )
        .join('\n\n');

    const content = [
      '================================================================================',
      "GUIDE DES HÉBERGEMENTS - MARIAGE À LA FERME D'HERCULE (HAVERSKERQUE)",
      '================================================================================',
      `Lieu de réception : ${WEDDING_CONFIG.venueTitle}`,
      `Adresse : ${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}`,
      '',
      'Note sur les prix :',
      'Les tarifs indiqués ci-dessous sont des moyennes estimées (variables selon la',
      'saison, le week-end et la plateforme).',
      '',
      '--------------------------------------------------------------------------------',
      "1. GÎTES & CHAMBRES D'HÔTES À PROXIMITÉ IMMÉDIATE",
      '--------------------------------------------------------------------------------',
      formatBlock(ACCOMMODATIONS.filter((a) => a.category === 'gites')),
      '',
      '--------------------------------------------------------------------------------',
      '2. PISTES AIRBNB & LOCATIONS DE PARTICULIERS',
      '--------------------------------------------------------------------------------',
      formatBlock(ACCOMMODATIONS.filter((a) => a.category === 'airbnb')),
      '',
      '--------------------------------------------------------------------------------',
      '3. HÔTEL & ADRESSES COMPLÉMENTAIRES DANS LE SECTEUR',
      '--------------------------------------------------------------------------------',
      formatBlock(ACCOMMODATIONS.filter((a) => a.category === 'hotel')),
      '',
      '================================================================================',
      'CONSEIL PRATIQUE',
      'Pour obtenir le meilleur tarif et bloquer plusieurs couchages pour le mariage,',
      "pensez à réserver plusieurs mois à l'avance, les villages autour d'Haverskerque",
      "disposant d'une capacité hôtelière limitée.",
      '================================================================================',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Guide-Hebergements-Ferme-Hercule-Camille-Maxence.txt';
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
              <strong>Horaires clés :</strong> Samedi 11 septembre à <strong>15h00</strong> pour la
              cérémonie laïque.
            </div>
          </div>

          {/* Colonne 2 : Où Dormir ? (Guide complet) */}
          <div className="fairepart-ivory flex flex-col rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-2xl font-semibold text-[#9E4424]">Où Dormir ?</h2>
              <span className="text-[11px] font-semibold text-[#785545]">
                {filteredAccommodations.length} adresses
              </span>
            </div>

            {/* Filtres par type */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: `Tous (${ACCOMMODATIONS.length})` },
                { id: 'gites', label: 'Gîtes & Chambres' },
                { id: 'airbnb', label: 'Airbnb' },
                { id: 'hotel', label: 'Hôtel & Secteur' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id as CategoryFilter)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    categoryFilter === tab.id
                      ? 'bg-[#9E4424] text-[#FAF6EE]'
                      : 'bg-[#F4EDE2] text-[#785545] hover:bg-[#E6D9C7]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-3 max-h-[380px] flex-1 space-y-2.5 overflow-y-auto pr-1">
              {filteredAccommodations.map((hotel) => {
                const targetUrl =
                  hotel.bookingUrl ??
                  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    hotel.searchQuery
                  )}`;

                return (
                  <div
                    key={hotel.name}
                    className="rounded-xl border border-[#E6D9C7] bg-[#F4EDE2]/55 p-3.5 transition hover:border-[#9E4424]/45"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-1.5">
                      <h3 className="font-serif text-lg font-bold leading-tight text-[#4A2B1D]">
                        {hotel.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[#9E4424]/10 px-2 py-0.5 text-[10px] font-semibold text-[#9E4424]">
                        {hotel.tag}
                      </span>
                    </div>

                    <div className="mt-1 text-[11px] font-medium text-[#785545]">
                      {hotel.commune} • <strong className="text-[#4A2B1D]">{hotel.priceRange}</strong>
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#785545]">{hotel.format}</div>
                    <div className="mt-0.5 text-[11px] italic text-[#785545]/90">{hotel.address}</div>

                    <a
                      href={targetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#9E4424] hover:underline"
                    >
                      Voir photos &amp; disponibilités
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                );
              })}
            </div>

            <p className="mt-3 rounded-xl border border-[#E6D9C7] bg-[#F4EDE2]/70 p-2.5 text-[11px] leading-relaxed text-[#785545]">
              <strong className="text-[#9E4424]">Conseil :</strong> Pensez à réserver plusieurs mois à
              l’avance, les villages autour d’Haverskerque ayant une capacité limitée.
            </p>

            <button
              type="button"
              onClick={handleDownloadList}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#9E4424] bg-[#FAF6EE] px-4 py-2.5 text-sm font-semibold text-[#9E4424] transition hover:bg-[#9E4424] hover:text-[#FAF6EE]"
            >
              <Download className="h-4 w-4" />
              Télécharger le guide complet (.txt)
            </button>
          </div>

          {/* Colonne 3 : Questions Fréquentes (FAQ) */}
          <div className="fairepart-ivory flex flex-col rounded-2xl p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#9E4424]">
              Questions Fréquentes
            </h2>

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

        {/* Section Témoins & Contacts */}
        <div className="fairepart-ivory mt-8 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9E4424]">
                <Users className="h-4 w-4" />
                <span>Contacts &amp; Équipe du Jour J</span>
              </div>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#9E4424] sm:text-3xl">
                Nos Témoins
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#785545] sm:text-sm">
                Une surprise à préparer, un discours, une question logistique ou un covoiturage ?
                N’hésitez pas à contacter directement nos témoins !
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: `Tous (${WITNESSES.length})` },
                { id: 'groom', label: 'Côté Maxence (3)' },
                { id: 'bride', label: 'Côté Camille (3)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWitnessFilter(tab.id as WitnessFilter)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    witnessFilter === tab.id
                      ? 'bg-[#9E4424] text-[#FAF6EE]'
                      : 'bg-[#F4EDE2] text-[#785545] hover:bg-[#E6D9C7]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWitnesses.map((witness) => {
              const telHref = getTelHref(witness.phone);
              const badgeClass =
                witness.side === 'groom'
                  ? 'bg-[#1E334B]/10 text-[#1E334B]'
                  : 'bg-[#9E4424]/10 text-[#9E4424]';

              return (
                <article
                  key={witness.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E6D9C7] bg-[#FCF9F2] p-4 transition hover:border-[#9E4424]/45"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      {witness.photo ? (
                        <img
                          src={witness.photo}
                          alt={`${witness.firstName} ${witness.lastName}`}
                          className="h-14 w-14 shrink-0 rounded-full border-2 border-[#E6D9C7] object-cover"
                        />
                      ) : (
                        <div
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#E6D9C7] bg-[#F4EDE2] font-serif text-lg font-bold text-[#9E4424]"
                          aria-hidden="true"
                        >
                          {getWitnessInitials(witness)}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="truncate font-serif text-lg font-bold text-[#4A2B1D]">
                          {witness.firstName} {witness.lastName}
                        </h3>
                        <span
                          className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}
                        >
                          {witness.role}
                        </span>
                      </div>
                    </div>

                    {witness.description && (
                      <p className="mt-3 text-xs leading-relaxed text-[#785545]">
                        {witness.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 border-t border-[#E6D9C7]/70 pt-3">
                    {telHref ? (
                      <a
                        href={telHref}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E6D9C7] bg-[#F4EDE2]/70 px-3 py-2 text-xs font-semibold text-[#9E4424] transition hover:border-[#9E4424] hover:bg-[#9E4424] hover:text-[#FAF6EE]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{witness.phone}</span>
                      </a>
                    ) : (
                      <div className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#E6D9C7] bg-[#F4EDE2]/50 px-3 py-2 text-xs font-medium text-[#785545]">
                        <Phone className="h-3.5 w-3.5 text-[#9E4424]" />
                        <span>{witness.phone}</span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bannière contacts */}
        <div className="fairepart-ivory mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl px-5 py-4 text-center text-sm text-[#4A2B1D]">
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
