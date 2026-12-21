import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TravelDestination } from '../data/weddingData';

export const DestinationVisual: React.FC<{
  destination: TravelDestination;
  interactive?: boolean;
}> = ({ destination, interactive = false }) => {
  const photos = destination.photos ?? [];
  const [photoIdx, setPhotoIdx] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  // Réinitialise l'index si la destination change
  const safeIdx = photoIdx < photos.length ? photoIdx : 0;
  const currentSrc = photos[safeIdx];
  const hasValidPhoto = Boolean(currentSrc && !failedUrls[currentSrc]);

  if (!hasValidPhoto) {
    return <DestinationArtwork destination={destination} />;
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((i) => (i + 1) % photos.length);
  };

  return (
    <div className="relative h-full w-full select-none overflow-hidden bg-[#F4EDE2]">
      <img
        src={currentSrc}
        alt={`${destination.city}, ${destination.country} — photo ${safeIdx + 1}`}
        loading="lazy"
        onError={() => setFailedUrls((prev) => ({ ...prev, [currentSrc]: true }))}
        className="h-full w-full object-cover transition-opacity duration-300"
      />

      {photos.length > 1 && !interactive && (
        <span className="absolute bottom-1.5 right-1.5 rounded-full bg-[#4A2B1D]/75 px-1.5 py-0.5 text-[9px] font-semibold text-[#FAF6EE] backdrop-blur-sm">
          {safeIdx + 1}/{photos.length}
        </span>
      )}

      {photos.length > 1 && interactive && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Photo précédente"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF6EE]/90 text-[#9E4424] shadow-md backdrop-blur-sm transition hover:bg-[#9E4424] hover:text-[#FAF6EE]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Photo suivante"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF6EE]/90 text-[#9E4424] shadow-md backdrop-blur-sm transition hover:bg-[#9E4424] hover:text-[#FAF6EE]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#4A2B1D]/60 px-2.5 py-1 backdrop-blur-sm">
            {photos.map((url, idx) => (
              <button
                key={url}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIdx(idx);
                }}
                aria-label={`Afficher photo ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === safeIdx ? 'w-4 bg-[#FAF6EE]' : 'w-2 bg-[#FAF6EE]/50 hover:bg-[#FAF6EE]/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const MonogramCM: React.FC<{ light?: boolean; className?: string }> = ({
  light = false,
  className = '',
}) => {
  const color = light ? '#FAF6EE' : '#9E4424';
  const fillText = light ? '#FAF6EE' : '#4A2B1D';

  // Brin fin à petites aiguilles/feuilles (haut-gauche et bas-droite du faire-part)
  const renderFeatherySprig = (tx: number, ty: number, scaleX: number, scaleY: number) => (
    <g transform={`translate(${tx}, ${ty}) scale(${scaleX}, ${scaleY})`}>
      <path d="M0 0 Q-14 -10 -30 -18" stroke={color} strokeWidth="1.05" strokeLinecap="round" />
      <path d="M-8 -5 C-12 -12, -16 -14, -18 -13 C-16 -9, -12 -6, -8 -5 Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="0.9" />
      <path d="M-15 -10 C-19 -17, -23 -19, -25 -18 C-23 -14, -19 -11, -15 -10 Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="0.9" />
      <path d="M-22 -14 C-26 -20, -30 -21, -32 -19 C-29 -16, -25 -15, -22 -14 Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="0.9" />
      <path d="M-10 -6 C-16 -4, -22 -3, -24 -5 C-20 -7, -14 -7, -10 -6 Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="0.9" />
      <path d="M-18 -11 C-24 -10, -29 -9, -31 -11 C-27 -13, -22 -12, -18 -11 Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="0.9" />
    </g>
  );

  // Grande feuille nervurée (haut-droite et bas-gauche du faire-part)
  const renderVeinedLeaf = (tx: number, ty: number, scaleX: number, scaleY: number) => (
    <g transform={`translate(${tx}, ${ty}) scale(${scaleX}, ${scaleY})`}>
      <path d="M0 0 Q8 -9 14 -14" stroke={color} strokeWidth="1.05" strokeLinecap="round" />
      <path
        d="M8 -8 C10 -18, 22 -24, 30 -23 C28 -14, 19 -6, 8 -8 Z"
        fill={color}
        fillOpacity="0.14"
        stroke={color}
        strokeWidth="1.05"
      />
      {/* Nervures internes fines */}
      <path d="M9 -9 Q19 -16 29 -22" stroke={color} strokeWidth="0.7" opacity="0.85" />
      <path d="M12 -13 Q19 -17 26 -20" stroke={color} strokeWidth="0.55" opacity="0.65" />
      <path d="M13 -9 Q19 -12 25 -17" stroke={color} strokeWidth="0.55" opacity="0.65" />
    </g>
  );

  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      aria-label="Monogramme C | M"
      className={className}
    >
      {/* Trait vertical central fin */}
      <line x1="90" y1="12" x2="90" y2="128" stroke={color} strokeWidth="1.35" opacity="0.92" />

      {/* Disposition diagonale exacte du faire-part */}
      {renderFeatherySprig(82, 34, 1, 1)}
      {renderVeinedLeaf(98, 34, 1, 1)}
      {renderVeinedLeaf(82, 106, -1, -1)}
      {renderFeatherySprig(98, 106, -1, -1)}

      <text
        x="52"
        y="84"
        textAnchor="middle"
        fill={fillText}
        style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
        fontSize="50"
        fontWeight="500"
      >
        C
      </text>
      <text
        x="128"
        y="84"
        textAnchor="middle"
        fill={fillText}
        style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
        fontSize="50"
        fontWeight="500"
      >
        M
      </text>
    </svg>
  );
};

export const BotanicalFrame: React.FC<{ light?: boolean }> = ({ light = true }) => {
  const color = light ? '#FAF6EE' : '#9E4424';
  const leafPairs = Array.from({ length: 14 });
  const sidePairs = Array.from({ length: 10 });

  return (
    <div className="pointer-events-none absolute inset-2.5 sm:inset-4" aria-hidden="true">
      {/* Bordure Haute */}
      <svg
        viewBox="0 0 600 24"
        preserveAspectRatio="none"
        className="absolute inset-x-3 top-0 h-5 w-[calc(100%-1.5rem)] opacity-85"
        fill="none"
      >
        <line x1="8" y1="12" x2="290" y2="12" stroke={color} strokeWidth="0.9" />
        <line x1="310" y1="12" x2="592" y2="12" stroke={color} strokeWidth="0.9" />
        {leafPairs.map((_, i) => {
          const xL = 22 + i * 19;
          const xR = 578 - i * 19;
          return (
            <g key={i}>
              <path d={`M${xL} 12 C${xL - 3} 5, ${xL - 9} 4, ${xL - 11} 8 C${xL - 8} 11, ${xL - 3} 12, ${xL} 12 Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M${xL} 12 C${xL - 3} 19, ${xL - 9} 20, ${xL - 11} 16 C${xL - 8} 13, ${xL - 3} 12, ${xL} 12 Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M${xR} 12 C${xR + 3} 5, ${xR + 9} 4, ${xR + 11} 8 C${xR + 8} 11, ${xR + 3} 12, ${xR} 12 Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M${xR} 12 C${xR + 3} 19, ${xR + 9} 20, ${xR + 11} 16 C${xR + 8} 13, ${xR + 3} 12, ${xR} 12 Z`} stroke={color} strokeWidth="0.85" />
            </g>
          );
        })}
        {/* Petites fleurs au centre */}
        <circle cx="294" cy="12" r="4" stroke={color} strokeWidth="0.9" />
        <circle cx="306" cy="12" r="4" stroke={color} strokeWidth="0.9" />
      </svg>

      {/* Bordure Basse */}
      <svg
        viewBox="0 0 600 24"
        preserveAspectRatio="none"
        className="absolute inset-x-3 bottom-0 h-5 w-[calc(100%-1.5rem)] rotate-180 opacity-85"
        fill="none"
      >
        <line x1="8" y1="12" x2="290" y2="12" stroke={color} strokeWidth="0.9" />
        <line x1="310" y1="12" x2="592" y2="12" stroke={color} strokeWidth="0.9" />
        {leafPairs.map((_, i) => {
          const xL = 22 + i * 19;
          const xR = 578 - i * 19;
          return (
            <g key={i}>
              <path d={`M${xL} 12 C${xL - 3} 5, ${xL - 9} 4, ${xL - 11} 8 C${xL - 8} 11, ${xL - 3} 12, ${xL} 12 Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M${xL} 12 C${xL - 3} 19, ${xL - 9} 20, ${xL - 11} 16 C${xL - 8} 13, ${xL - 3} 12, ${xL} 12 Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M${xR} 12 C${xR + 3} 5, ${xR + 9} 4, ${xR + 11} 8 C${xR + 8} 11, ${xR + 3} 12, ${xR} 12 Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M${xR} 12 C${xR + 3} 19, ${xR + 9} 20, ${xR + 11} 16 C${xR + 8} 13, ${xR + 3} 12, ${xR} 12 Z`} stroke={color} strokeWidth="0.85" />
            </g>
          );
        })}
        <circle cx="294" cy="12" r="4" stroke={color} strokeWidth="0.9" />
        <circle cx="306" cy="12" r="4" stroke={color} strokeWidth="0.9" />
      </svg>

      {/* Bordure Gauche */}
      <svg
        viewBox="0 0 24 440"
        preserveAspectRatio="none"
        className="absolute inset-y-3 left-0 h-[calc(100%-1.5rem)] w-5 opacity-85"
        fill="none"
      >
        <line x1="12" y1="8" x2="12" y2="212" stroke={color} strokeWidth="0.9" />
        <line x1="12" y1="228" x2="12" y2="432" stroke={color} strokeWidth="0.9" />
        {sidePairs.map((_, i) => {
          const yT = 24 + i * 19;
          const yB = 416 - i * 19;
          return (
            <g key={i}>
              <path d={`M12 ${yT} C5 ${yT - 3}, 4 ${yT - 9}, 8 ${yT - 11} C11 ${yT - 8}, 12 ${yT - 3}, 12 ${yT} Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M12 ${yT} C19 ${yT - 3}, 20 ${yT - 9}, 16 ${yT - 11} C13 ${yT - 8}, 12 ${yT - 3}, 12 ${yT} Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M12 ${yB} C5 ${yB + 3}, 4 ${yB + 9}, 8 ${yB + 11} C11 ${yB + 8}, 12 ${yB + 3}, 12 ${yB} Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M12 ${yB} C19 ${yB + 3}, 20 ${yB + 9}, 16 ${yB + 11} C13 ${yB + 8}, 12 ${yB + 3}, 12 ${yB} Z`} stroke={color} strokeWidth="0.85" />
            </g>
          );
        })}
        <circle cx="12" cy="215" r="4" stroke={color} strokeWidth="0.9" />
        <circle cx="12" cy="225" r="4" stroke={color} strokeWidth="0.9" />
      </svg>

      {/* Bordure Droite */}
      <svg
        viewBox="0 0 24 440"
        preserveAspectRatio="none"
        className="absolute inset-y-3 right-0 h-[calc(100%-1.5rem)] w-5 rotate-180 opacity-85"
        fill="none"
      >
        <line x1="12" y1="8" x2="12" y2="212" stroke={color} strokeWidth="0.9" />
        <line x1="12" y1="228" x2="12" y2="432" stroke={color} strokeWidth="0.9" />
        {sidePairs.map((_, i) => {
          const yT = 24 + i * 19;
          const yB = 416 - i * 19;
          return (
            <g key={i}>
              <path d={`M12 ${yT} C5 ${yT - 3}, 4 ${yT - 9}, 8 ${yT - 11} C11 ${yT - 8}, 12 ${yT - 3}, 12 ${yT} Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M12 ${yT} C19 ${yT - 3}, 20 ${yT - 9}, 16 ${yT - 11} C13 ${yT - 8}, 12 ${yT - 3}, 12 ${yT} Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M12 ${yB} C5 ${yB + 3}, 4 ${yB + 9}, 8 ${yB + 11} C11 ${yB + 8}, 12 ${yB + 3}, 12 ${yB} Z`} stroke={color} strokeWidth="0.85" />
              <path d={`M12 ${yB} C19 ${yB + 3}, 20 ${yB + 9}, 16 ${yB + 11} C13 ${yB + 8}, 12 ${yB + 3}, 12 ${yB} Z`} stroke={color} strokeWidth="0.85" />
            </g>
          );
        })}
        <circle cx="12" cy="215" r="4" stroke={color} strokeWidth="0.9" />
        <circle cx="12" cy="225" r="4" stroke={color} strokeWidth="0.9" />
      </svg>
    </div>
  );
};

export const BotanicalDivider: React.FC<{ light?: boolean; className?: string }> = ({
  light = false,
  className = '',
}) => {
  const stroke = light ? '#FAF6EE' : '#9E4424';
  return (
    <svg viewBox="0 0 180 28" fill="none" aria-hidden="true" className={className}>
      <line x1="20" y1="14" x2="160" y2="14" stroke={stroke} strokeWidth="1" opacity="0.7" />
      {[50, 70, 90, 110, 130].map((x) => (
        <g key={x}>
          <path d={`M${x} 14 C${x - 4} 6, ${x - 10} 5, ${x - 12} 9 C${x - 9} 13, ${x - 3} 14, ${x} 14 Z`} stroke={stroke} strokeWidth="1" />
          <path d={`M${x} 14 C${x - 4} 22, ${x - 10} 23, ${x - 12} 19 C${x - 9} 15, ${x - 3} 14, ${x} 14 Z`} stroke={stroke} strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
};

export const BotanicalCorner: React.FC<{ side?: 'left' | 'right'; className?: string }> = ({
  side = 'left',
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${side === 'right' ? '-scale-x-100' : ''} ${className}`}
    >
      {/* Feuilles d'automne et sauge en arrière-plan */}
      <path
        d="M12 12 C45 35, 85 45, 130 30 C105 55, 75 72, 22 65 Z"
        fill="#D99B72"
        opacity="0.45"
      />
      <path
        d="M25 65 C60 85, 105 88, 152 60 C125 96, 85 112, 30 98 Z"
        fill="#5E715B"
        opacity="0.35"
      />
      {/* Feuille d'érable terracotta */}
      <path
        d="M88 92 L102 74 L112 86 L128 72 L122 92 L138 102 L116 106 L118 124 L102 110 L86 118 L94 102 Z"
        fill="#B85A3A"
        opacity="0.82"
      />
      {/* Tiges eucalyptus */}
      <path d="M5 10 Q90 60 190 45" stroke="#5E715B" strokeWidth="1.8" opacity="0.65" />
      <ellipse cx="122" cy="48" rx="11" ry="6" transform="rotate(-20 122 48)" fill="#7A8F76" opacity="0.7" />
      <ellipse cx="148" cy="46" rx="10" ry="5.5" transform="rotate(15 148 46)" fill="#5E715B" opacity="0.65" />
      <ellipse cx="174" cy="44" rx="9" ry="5" transform="rotate(-10 174 44)" fill="#7A8F76" opacity="0.55" />
      <ellipse cx="136" cy="60" rx="9" ry="5" transform="rotate(28 136 60)" fill="#C99342" opacity="0.5" />

      {/* Rose terracotta principale */}
      <g transform="translate(46, 56)">
        <circle cx="0" cy="0" r="32" fill="#C86D4A" />
        <circle cx="-4" cy="-3" r="24" fill="#B85A3A" />
        <path
          d="M-16 -6 C-12 -18, 12 -18, 16 -4 C18 10, 4 18, -8 14 C-18 10, -20 -2, -10 -10 C-2 -14, 10 -8, 8 2 C6 10, -4 10, -6 4"
          stroke="#F6DFCE"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
      </g>

      {/* Rose blush secondaire */}
      <g transform="translate(26, 114)">
        <circle cx="0" cy="0" r="21" fill="#E6B8AF" />
        <circle cx="2" cy="-2" r="14" fill="#D99B8C" />
        <path
          d="M-8 -3 C-5 -10, 7 -10, 9 -2 C10 6, 1 10, -5 7"
          stroke="#FFFDF9"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
      </g>

      {/* Chardon bleu nuit (clin d'oeil à la palette du mariage) */}
      <g transform="translate(94, 42)">
        <circle cx="0" cy="0" r="16" fill="#1E334B" opacity="0.9" />
        <circle cx="-3" cy="-2" r="10" fill="#3B5B7E" opacity="0.85" />
        <path
          d="M-14 -8 L-19 -14 M0 -16 L0 -23 M14 -8 L20 -13 M15 8 L21 11 M-15 8 L-21 12"
          stroke="#1E334B"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      {/* Petites baies ocre / automne */}
      <circle cx="62" cy="118" r="4.5" fill="#C99342" opacity="0.85" />
      <circle cx="72" cy="130" r="3.5" fill="#B85A3A" opacity="0.75" />
      <circle cx="52" cy="134" r="3" fill="#C99342" opacity="0.7" />
      <path d="M18 135 Q25 168 12 196" stroke="#5E715B" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="22" cy="162" rx="7" ry="4" transform="rotate(-35 22 162)" fill="#7A8F76" opacity="0.6" />
      <ellipse cx="14" cy="180" rx="6" ry="3.5" transform="rotate(20 14 180)" fill="#D99B72" opacity="0.6" />
    </svg>
  );
};

export const DestinationArtwork: React.FC<{ destination: TravelDestination }> = ({ destination }) => {
  const { sceneType, palette } = destination;

  return (
    <svg viewBox="0 0 240 165" className="h-full w-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id={`sky-${destination.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.sky} />
          <stop offset="100%" stopColor="#FAF5EE" />
        </linearGradient>
      </defs>
      <rect width="240" height="165" fill={`url(#sky-${destination.id})`} />
      {/* Soleil doux d'automne */}
      <circle cx="186" cy="42" r="20" fill={palette.detail} opacity="0.28" />

      {sceneType === 'paris' && (
        <>
          {/* La Seine */}
          <path d="M0 132 Q120 122 240 132 L240 165 L0 165 Z" fill="#1E334B" opacity="0.22" />
          {/* Tour Eiffel stylisée */}
          <path
            d="M114 34 L120 26 L126 34 L129 66 L142 128 L128 128 Q120 112 112 128 L98 128 L111 66 Z"
            fill={palette.accent}
          />
          <rect x="111" y="72" width="18" height="3.5" fill="#FAF5EE" opacity="0.7" />
          <rect x="107" y="96" width="26" height="3.5" fill="#FAF5EE" opacity="0.7" />
          {/* Toits parisiens & arbres d'automne */}
          <rect x="24" y="106" width="52" height="24" fill="#E8D5C4" stroke={palette.accent} strokeWidth="1" />
          <rect x="164" y="108" width="52" height="22" fill="#E8D5C4" stroke={palette.accent} strokeWidth="1" />
          <circle cx="48" cy="112" r="10" fill="#C99342" opacity="0.7" />
          <circle cx="190" cy="114" r="9" fill="#B85A3A" opacity="0.65" />
        </>
      )}

      {sceneType === 'barcelona' && (
        <>
          <path d="M0 132 Q60 118 130 128 T240 122 L240 165 L0 165 Z" fill="#1E334B" opacity="0.22" />
          {/* Tours Sagrada */}
          <path d="M72 128 L78 52 L84 128 Z" fill={palette.accent} opacity="0.88" />
          <path d="M92 128 L99 36 L106 128 Z" fill={palette.accent} />
          <path d="M114 128 L120 48 L126 128 Z" fill={palette.accent} opacity="0.9" />
          <path d="M134 128 L139 62 L144 128 Z" fill={palette.accent} opacity="0.8" />
          <rect x="66" y="122" width="84" height="43" fill="#934227" opacity="0.85" />
          <circle cx="99" cy="34" r="3" fill="#C99342" />
        </>
      )}

      {sceneType === 'italy' && (
        <>
          {/* Collines toscanes */}
          <path d="M0 120 Q70 95 150 118 T240 110 L240 165 L0 165 Z" fill="#5E715B" opacity="0.35" />
          {/* Coupole de Florence */}
          <path d="M88 118 C88 76, 152 76, 152 118 Z" fill={palette.accent} />
          <rect x="116" y="64" width="8" height="14" fill="#FFFDF9" />
          <polygon points="115,64 125,64 120,54" fill="#C99342" />
          <rect x="78" y="118" width="84" height="47" fill="#E8D5C4" stroke={palette.accent} strokeWidth="1.5" />
          {/* Cyprès */}
          <ellipse cx="42" cy="112" rx="6" ry="26" fill="#5E715B" />
          <ellipse cx="56" cy="118" rx="5" ry="20" fill="#4B5D48" />
        </>
      )}

      {sceneType === 'london' && (
        <>
          {/* Tamise */}
          <rect x="0" y="128" width="240" height="37" fill="#1E334B" opacity="0.55" />
          {/* Big Ben */}
          <rect x="74" y="54" width="22" height="76" fill="#C99342" opacity="0.85" />
          <polygon points="72,54 85,30 98,54" fill="#1E334B" />
          <circle cx="85" cy="68" r="6" fill="#FFFDF9" />
          {/* Grande roue London Eye stylisée */}
          <circle cx="164" cy="96" r="28" fill="none" stroke="#B85A3A" strokeWidth="2.5" opacity="0.85" />
          <circle cx="164" cy="96" r="4" fill="#B85A3A" />
          {/* Bus rouge terracotta */}
          <rect x="112" y="112" width="32" height="16" rx="3" fill="#B85A3A" />
          <rect x="116" y="115" width="8" height="5" fill="#FAF5EE" />
          <rect x="128" y="115" width="10" height="5" fill="#FAF5EE" />
        </>
      )}

      {sceneType === 'reunion' && (
        <>
          {/* Océan Indien */}
          <rect x="0" y="124" width="240" height="41" fill="#1E334B" opacity="0.32" />
          {/* Pitons & Cirques verdoyants */}
          <path d="M0 126 L56 64 L106 112 L152 54 L215 126 Z" fill="#5E715B" opacity="0.82" />
          <path d="M90 126 L152 54 L240 126 Z" fill="#475A44" opacity="0.7" />
          {/* Volcan lueur chaude */}
          <path d="M148 58 L152 54 L156 58" stroke="#9E4424" strokeWidth="2.5" />
          {/* Cascade */}
          <path d="M56 76 Q58 100 54 124" stroke="#FAF6EE" strokeWidth="2.5" opacity="0.85" fill="none" />
        </>
      )}

      {sceneType === 'corsica' && (
        <>
          {/* Mer Méditerranée */}
          <rect x="0" y="118" width="240" height="47" fill="#1E334B" opacity="0.72" />
          <path d="M20 132 Q60 128 100 134" stroke="#FAF5EE" strokeWidth="1.5" opacity="0.45" fill="none" />
          <path d="M130 144 Q175 139 215 145" stroke="#FAF5EE" strokeWidth="1.5" opacity="0.35" fill="none" />
          {/* Falaises de Bonifacio */}
          <path d="M0 78 L112 82 L138 122 L0 122 Z" fill="#F4EAE0" />
          <path d="M15 84 L110 86 L122 122 L0 122 Z" fill="#DFC5B0" opacity="0.65" />
          <rect x="28" y="64" width="24" height="15" fill={palette.accent} />
          <rect x="56" y="68" width="18" height="12" fill="#C99342" />
        </>
      )}

      {sceneType === 'japan' && (
        <>
          {/* Mont Fuji */}
          <path d="M110 124 L172 56 L234 124 Z" fill="#1E334B" opacity="0.3" />
          <path d="M156 74 L172 56 L188 74 L178 70 L172 75 L165 70 Z" fill="#FFFDF9" opacity="0.88" />
          {/* Torii vermillon */}
          <rect x="54" y="84" width="76" height="7" rx="3" fill={palette.accent} />
          <rect x="62" y="96" width="60" height="5" fill={palette.accent} />
          <rect x="68" y="88" width="7" height="52" fill={palette.accent} />
          <rect x="109" y="88" width="7" height="52" fill={palette.accent} />
          <rect x="0" y="136" width="240" height="29" fill="#934227" opacity="0.22" />
          {/* Feuilles d'érable */}
          <circle cx="32" cy="46" r="14" fill="#B85A3A" opacity="0.7" />
          <circle cx="48" cy="36" r="10" fill="#C99342" opacity="0.7" />
        </>
      )}

      {sceneType === 'korea' && (
        <>
          <path d="M0 130 Q120 108 240 130 L240 165 L0 165 Z" fill="#5E715B" opacity="0.25" />
          {/* Toits de palais coréen */}
          <path d="M46 102 Q120 82 194 102 L182 114 L58 114 Z" fill="#1E334B" />
          <path d="M62 84 Q120 68 178 84 L168 94 L72 94 Z" fill="#1E334B" opacity="0.9" />
          <rect x="68" y="114" width="104" height="32" fill="#B85A3A" />
          <rect x="106" y="122" width="28" height="24" fill="#FAF5EE" opacity="0.85" />
        </>
      )}

      {sceneType === 'taiwan' && (
        <>
          {/* Montagnes brumeuses */}
          <path d="M0 110 Q60 66 130 98 T240 84 L240 165 L0 165 Z" fill="#5E715B" opacity="0.28" />
          {/* Maisons en escalier de Jiufen & lanternes rouges */}
          <rect x="44" y="106" width="60" height="40" fill="#4A372D" opacity="0.85" />
          <rect x="116" y="92" width="70" height="54" fill="#2C211B" opacity="0.8" />
          <line x1="36" y1="68" x2="204" y2="76" stroke="#2C211B" strokeWidth="1.2" opacity="0.6" />
          <ellipse cx="64" cy="78" rx="7" ry="10" fill="#B85A3A" />
          <ellipse cx="96" cy="80" rx="7" ry="10" fill="#C99342" />
          <ellipse cx="130" cy="82" rx="7" ry="10" fill="#B85A3A" />
          <ellipse cx="166" cy="84" rx="7" ry="10" fill="#B85A3A" />
        </>
      )}

      {sceneType === 'thailand' && (
        <>
          <path d="M0 124 Q85 104 160 120 T240 112 L240 165 L0 165 Z" fill="#5E715B" opacity="0.35" />
          {/* Temple Lanna doré */}
          <polygon points="150,126 172,70 194,126" fill="#C99342" />
          <polygon points="158,126 172,86 186,126" fill="#B85A3A" />
          <rect x="142" y="126" width="60" height="22" fill="#E8D5C4" />
          {/* Silhouette éléphant */}
          <g transform="translate(52, 108)" fill="#6B5649">
            <ellipse cx="26" cy="18" rx="22" ry="15" />
            <circle cx="48" cy="14" r="10" />
            <path d="M56 16 Q64 26 57 34" stroke="#6B5649" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <rect x="12" y="26" width="7" height="14" rx="2" />
            <rect x="34" y="26" width="7" height="14" rx="2" />
          </g>
        </>
      )}
    </svg>
  );
};
