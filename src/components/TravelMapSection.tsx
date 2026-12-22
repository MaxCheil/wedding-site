import React, { useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldData from 'world-atlas/countries-50m.json';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Filter,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { TRAVEL_DESTINATIONS, type TravelDestination } from '../data/weddingData';
import { DestinationVisual } from './BotanicalDecor';

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 540;

const VISITED_ISO_SET = new Set(TRAVEL_DESTINATIONS.map((d) => d.isoNumeric));

export const TravelMapSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('corse');
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all');
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showPopover, setShowPopover] = useState(true);

  const mapViewportRef = useRef<HTMLDivElement | null>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const lastPinchDistRef = useRef<number | null>(null);
  const dragMovedRef = useRef(false);

  const clampPan = (x: number, y: number, currentZoom: number) => {
    const rect = mapViewportRef.current?.getBoundingClientRect();
    const maxOffsetX = rect ? (rect.width * (currentZoom - 1)) / 2 + 120 : 280;
    const maxOffsetY = rect ? (rect.height * (currentZoom - 1)) / 2 + 90 : 200;
    return {
      x: Math.min(maxOffsetX, Math.max(-maxOffsetX, x)),
      y: Math.min(maxOffsetY, Math.max(-maxOffsetY, y)),
    };
  };

  useEffect(() => {
    const el = mapViewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      setZoom((prevZoom) => {
        const nextZoom = Math.min(4, Math.max(1, +(prevZoom * factor).toFixed(2)));
        if (nextZoom <= 1) {
          setPan({ x: 0, y: 0 });
        } else {
          setPan((p) => clampPan(p.x, p.y, nextZoom));
        }
        return nextZoom;
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragMovedRef.current = false;
    setIsDragging(true);
    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      lastPinchDistRef.current = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const prev = pointersRef.current.get(e.pointerId);
    if (!prev) return;

    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragMovedRef.current = true;
    }
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (lastPinchDistRef.current && lastPinchDistRef.current > 0) {
        const ratio = dist / lastPinchDistRef.current;
        setZoom((prevZoom) => {
          const nextZoom = Math.min(4, Math.max(1, +(prevZoom * ratio).toFixed(2)));
          if (nextZoom <= 1) setPan({ x: 0, y: 0 });
          return nextZoom;
        });
      }
      lastPinchDistRef.current = dist;
    } else if (pointersRef.current.size === 1) {
      setPan((p) => clampPan(p.x + dx, p.y + dy, zoom));
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      lastPinchDistRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      setIsDragging(false);
    }
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const filteredDestinations = useMemo(() => {
    if (yearFilter === 'all') return TRAVEL_DESTINATIONS;
    return TRAVEL_DESTINATIONS.filter((d) => d.year === yearFilter);
  }, [yearFilter]);

  const activeDestination: TravelDestination = useMemo(() => {
    return (
      filteredDestinations.find((d) => d.id === selectedId) ??
      filteredDestinations[0] ??
      TRAVEL_DESTINATIONS[0]
    );
  }, [filteredDestinations, selectedId]);

  const activeIndex = TRAVEL_DESTINATIONS.findIndex((d) => d.id === activeDestination.id);

  const handleStep = (dir: -1 | 1) => {
    const nextIdx = (activeIndex + dir + TRAVEL_DESTINATIONS.length) % TRAVEL_DESTINATIONS.length;
    setYearFilter('all');
    setSelectedId(TRAVEL_DESTINATIONS[nextIdx].id);
    setShowPopover(true);
  };

  // Projection géographique réelle incluant Paris, Europe, Asie et l'Île de la Réunion
  const { countries, graticulePath, routePaths, projectedPoints } = useMemo(() => {
    const projection = geoNaturalEarth1()
      .center([68, 21])
      .scale(320)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 - 10]);

    const pathGen = geoPath(projection);
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geoCountries = feature(topology, topology.objects.countries);

    const countryPaths = geoCountries.features.map((feat, idx) => ({
      id: String(feat.id ?? idx),
      d: pathGen(feat) ?? '',
    }));

    const grat = pathGen(geoGraticule10()) ?? '';

    const parisDest = TRAVEL_DESTINATIONS.find((d) => d.id === 'paris') ?? TRAVEL_DESTINATIONS[0];
    const routes: { id: string; d: string }[] = [];
    for (const dest of TRAVEL_DESTINATIONS) {
      if (dest.id === parisDest.id) continue;
      const line: GeoJSON.LineString = {
        type: 'LineString',
        coordinates: [parisDest.coordinates, dest.coordinates],
      };
      const dStr = pathGen(line);
      if (dStr) routes.push({ id: dest.id, d: dStr });
    }

    const pts = new Map<string, [number, number]>();
    for (const dest of TRAVEL_DESTINATIONS) {
      const xy = projection(dest.coordinates);
      if (xy) pts.set(dest.id, xy);
    }

    return {
      countries: countryPaths,
      graticulePath: grat,
      routePaths: routes,
      projectedPoints: pts,
    };
  }, []);

  const activeXY = projectedPoints.get(activeDestination.id) ?? [500, 270];
  const popoverLeftPct = Math.min(Math.max((activeXY[0] / MAP_WIDTH) * 100, 22), 76);
  const popoverTopPct = Math.min(Math.max((activeXY[1] / MAP_HEIGHT) * 100, 18), 64);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* En-tête éditorial */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#B85A3A]/20 pb-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B85A3A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#934227]">
            <Compass className="h-3.5 w-3.5" />
            Carnet de Voyage • {TRAVEL_DESTINATIONS.length} Escales
          </span>
          <h1 className="mt-2 font-script text-5xl text-[#9E4424] sm:text-6xl">
            Notre Périple à Deux
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#6B5649] sm:text-base">
            De Barcelone et Londres jusqu’à la Thaïlande en passant par l’Italie, la Corse, le Japon, la Corée du Sud et Taïwan :
            explorez notre carte géographique réelle et nos souvenirs en Polaroid.
          </p>
        </div>

        {/* Navigation rapide par étape */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Destination précédente"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B85A3A]/30 bg-[#FFFDF9] text-[#934227] shadow-sm transition hover:bg-[#B85A3A] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-[96px] text-center text-xs font-semibold uppercase tracking-wider text-[#6B5649]">
            Escale {activeIndex + 1} / {TRAVEL_DESTINATIONS.length}
          </span>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Destination suivante"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B85A3A]/30 bg-[#FFFDF9] text-[#934227] shadow-sm transition hover:bg-[#B85A3A] hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Grille principale Carte (gauche) + Timeline Polaroids (droite) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Colonne Carte Interactive */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="relative overflow-hidden rounded-2xl border-2 border-[#C86D4A]/40 bg-[#F7E9DA] shadow-lg">
            {/* Barre d'outils flottante en haut de la carte */}
            <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2">
              <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-[#B85A3A]/25 bg-[#FFFDF9]/95 px-2.5 py-1.5 text-[11px] font-medium text-[#4A372D] shadow-sm backdrop-blur sm:px-3 sm:text-xs">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B85A3A]" />
                <span className="sm:hidden">Touchez un repère</span>
                <span className="hidden sm:inline">Cliquez sur un repère pour explorer nos souvenirs</span>
              </div>

              <div className="pointer-events-auto relative">
                <button
                  type="button"
                  onClick={() => setShowFilterMenu((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#B85A3A]/25 bg-[#FFFDF9]/95 px-3 py-1.5 text-xs font-semibold text-[#4A372D] shadow-sm backdrop-blur transition hover:border-[#B85A3A]"
                >
                  <Filter className="h-3.5 w-3.5 text-[#B85A3A]" />
                  {yearFilter === 'all' ? 'Filtrer par année' : `Année : ${yearFilter}`}
                </button>

                {showFilterMenu && (
                  <div className="absolute right-0 mt-2 w-44 rounded-xl border border-[#B85A3A]/20 bg-[#FFFDF9] p-1.5 shadow-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setYearFilter('all');
                        setShowFilterMenu(false);
                      }}
                      className={`w-full rounded-lg px-3 py-1.5 text-left text-xs font-medium transition ${
                        yearFilter === 'all'
                          ? 'bg-[#B85A3A] text-white'
                          : 'text-[#4A372D] hover:bg-[#F4EAE0]'
                      }`}
                    >
                      Toutes les années ({TRAVEL_DESTINATIONS.length})
                    </button>
                    {TRAVEL_DESTINATIONS.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => {
                          setYearFilter(dest.year);
                          setSelectedId(dest.id);
                          setShowFilterMenu(false);
                        }}
                        className={`mt-0.5 flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs transition ${
                          yearFilter === dest.year
                            ? 'bg-[#B85A3A] text-white'
                            : 'text-[#4A372D] hover:bg-[#F4EAE0]'
                        }`}
                      >
                        <span>{dest.year}</span>
                        <span className="truncate pl-2 opacity-80">
                          {dest.city === 'Barcelone' || dest.city === 'Londres' ? dest.city : dest.country}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Zone SVG Cartographie Réelle Natural Earth (Pan souris/doigt + Zoom Ctrl+Molette / 2 doigts) */}
            <div
              ref={mapViewportRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
              className={`relative aspect-[4/3] w-full touch-none overflow-hidden bg-[#F8EDE1] sm:aspect-[16/10] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <div
                className={`h-full w-full ${
                  isDragging ? '' : 'transition-transform duration-200 ease-out'
                }`}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transformOrigin: 'center center',
                }}
              >
                <svg
                  viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                  className="h-full w-full select-none"
                  role="img"
                  aria-label="Carte géographique des voyages de Camille et Maxence"
                >
                  {/* Océans couleur parchemin doux */}
                  <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#F9EFE4" />

                  {/* Méridiens & parallèles réels */}
                  <path
                    d={graticulePath}
                    fill="none"
                    stroke="#DFB397"
                    strokeWidth="0.6"
                    opacity="0.45"
                  />

                  {/* Pays réels (Natural Earth 50m) */}
                  <g>
                    {countries.map((country) => {
                      const isVisited = VISITED_ISO_SET.has(country.id);
                      const isActiveCountry = country.id === activeDestination.isoNumeric;
                      return (
                        <path
                          key={country.id}
                          d={country.d}
                          fill={
                            isActiveCountry
                              ? '#D48C66'
                              : isVisited
                              ? '#E2AD8C'
                              : '#EED6C2'
                          }
                          stroke="#B85A3A"
                          strokeWidth={isActiveCountry ? 1.1 : 0.55}
                          strokeOpacity={isActiveCountry ? 0.9 : 0.5}
                          className="transition-colors duration-300"
                        />
                      );
                    })}
                  </g>

                  {/* Routes géodésiques pointillées rayonnant depuis Paris */}
                  <g>
                    {routePaths.map((r) => {
                      const isActiveRoute = r.id === activeDestination.id;
                      return (
                        <path
                          key={`route-${r.id}`}
                          d={r.d}
                          fill="none"
                          stroke={isActiveRoute ? '#9E4424' : '#934227'}
                          strokeWidth={isActiveRoute ? 2.6 : 1.5}
                          strokeDasharray="5 5"
                          opacity={isActiveRoute ? 0.95 : 0.48}
                          className="transition-all duration-300"
                        />
                      );
                    })}
                  </g>

                  {/* Étiquettes des destinations */}
                  {TRAVEL_DESTINATIONS.map((dest) => {
                    const xy = projectedPoints.get(dest.id);
                    if (!xy) return null;
                    const label =
                      dest.city === 'Paris' || dest.city === 'Barcelone' || dest.city === 'Londres'
                        ? dest.city
                        : dest.country;
                    const dy = dest.id === 'paris' || dest.id === 'reunion' ? -14 : 18;
                    return (
                      <text
                        key={`label-${dest.id}`}
                        x={xy[0]}
                        y={xy[1] + dy}
                        textAnchor="middle"
                        className="pointer-events-none fill-[#6D3520] font-serif text-[11px] font-semibold italic"
                      >
                        {label}
                      </text>
                    );
                  })}

                  {/* Marqueurs interactifs aux coordonnées GPS exactes */}
                  {TRAVEL_DESTINATIONS.map((dest) => {
                    const xy = projectedPoints.get(dest.id);
                    if (!xy) return null;
                    const isVisible = yearFilter === 'all' || dest.year === yearFilter;
                    const isActive = dest.id === activeDestination.id;

                    return (
                      <g
                        key={dest.id}
                        transform={`translate(${xy[0]}, ${xy[1]})`}
                        onClick={() => {
                          setSelectedId(dest.id);
                          setShowPopover(true);
                        }}
                        className={`cursor-pointer transition-opacity duration-300 ${
                          isVisible ? 'opacity-100' : 'opacity-25'
                        }`}
                        role="button"
                        tabIndex={0}
                        aria-label={`${dest.city}, ${dest.country} (${dest.year})`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(dest.id);
                          }
                        }}
                      >
                        {isActive && (
                          <circle r="16" fill="#B85A3A" className="animate-pulse-pin" />
                        )}
                        <circle
                          r={isActive ? 9 : 6.5}
                          fill={isActive ? '#934227' : '#B85A3A'}
                          stroke="#FFFDF9"
                          strokeWidth="2.2"
                        />
                        <circle r="2.5" fill="#FFFDF9" />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Popover Polaroid flottant sur la carte (Desktop & Tablette uniquement, fermable) */}
              {showPopover && (
                <div
                  className="absolute z-20 hidden w-72 -translate-x-1/2 rounded-xl border border-[#9E4424]/30 bg-[#FAF6EE]/95 p-3 shadow-xl backdrop-blur transition-all duration-300 md:block"
                  style={{
                    left: `${popoverLeftPct}%`,
                    top: `${popoverTopPct}%`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setShowPopover(false)}
                    aria-label="Masquer l'étiquette"
                    className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-[#9E4424]/30 bg-[#FAF6EE] text-[#785545] shadow-sm transition hover:bg-[#9E4424] hover:text-[#FAF6EE]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  <div className="flex items-start gap-3">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-[#E6D9C7]">
                      <DestinationVisual destination={activeDestination} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E4424]">
                          {activeDestination.dateLabel}
                        </span>
                        <span className="rounded bg-[#F4EDE2] px-1.5 py-0.5 text-[10px] font-semibold text-[#785545]">
                          {activeDestination.stampCode}
                        </span>
                      </div>
                      <h3 className="truncate font-serif text-lg font-bold text-[#4A2B1D]">
                        {activeDestination.city}, {activeDestination.country}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-xs text-[#785545]">
                        {activeDestination.highlight}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Contrôles de zoom en bas à gauche */}
              <div className="absolute bottom-3 left-3 z-20 flex flex-col overflow-hidden rounded-xl border border-[#B85A3A]/25 bg-[#FFFDF9]/95 shadow-sm backdrop-blur">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(4, +(z + 0.4).toFixed(2)))}
                  aria-label="Zoomer"
                  className="flex h-8 w-8 items-center justify-center text-[#4A372D] transition hover:bg-[#F4EAE0]"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <div className="h-px bg-[#E8D5C4]" />
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => {
                      const next = Math.max(1, +(z - 0.4).toFixed(2));
                      if (next <= 1) setPan({ x: 0, y: 0 });
                      return next;
                    })
                  }
                  aria-label="Dézoomer"
                  className="flex h-8 w-8 items-center justify-center text-[#4A372D] transition hover:bg-[#F4EAE0]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                {(zoom > 1 || pan.x !== 0 || pan.y !== 0) && (
                  <>
                    <div className="h-px bg-[#E8D5C4]" />
                    <button
                      type="button"
                      onClick={resetView}
                      aria-label="Réinitialiser la vue"
                      className="flex h-8 w-8 items-center justify-center text-[#B85A3A] transition hover:bg-[#F4EAE0]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Card souvenir dédiée sur mobile (sous la carte pour ne rien écraser) */}
            <div className="border-t border-[#9E4424]/20 bg-[#FAF6EE] p-3.5 md:hidden">
              <div className="flex items-center gap-3.5">
                <div className="h-24 w-28 shrink-0 overflow-hidden rounded-xl border border-[#E6D9C7] shadow-sm">
                  <DestinationVisual key={`mob-${activeDestination.id}`} destination={activeDestination} interactive />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E4424]">
                      {activeDestination.dateLabel}
                    </span>
                    <span className="rounded bg-[#F4EDE2] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#785545]">
                      {activeDestination.stampCode}
                    </span>
                  </div>
                  <h3 className="mt-0.5 font-serif text-lg font-bold leading-snug text-[#4A2B1D]">
                    {activeDestination.city}, {activeDestination.country}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#785545]">
                    {activeDestination.highlight}
                  </p>
                </div>
              </div>
            </div>

            {/* Barre des destinations cliquables sous la carte */}
            <div className="flex flex-wrap items-center gap-2 border-t border-[#C86D4A]/25 bg-[#FFFDF9]/90 px-4 py-3">
              {TRAVEL_DESTINATIONS.map((dest) => {
                const isSelected = dest.id === activeDestination.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => {
                      setYearFilter('all');
                      setSelectedId(dest.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                      isSelected
                        ? 'bg-[#B85A3A] text-white shadow-sm'
                        : 'bg-[#F4EAE0] text-[#4A372D] hover:bg-[#E8D5C4]'
                    }`}
                  >
                    <span>{dest.year}</span>
                    <span>•</span>
                    <span>
                      {dest.city === 'Paris' || dest.city === 'Barcelone' || dest.city === 'Londres'
                        ? dest.city
                        : dest.country}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Détail du souvenir sélectionné avec Carousel photo interactif */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#9E4424]/20 bg-[#FAF6EE] shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="aspect-[4/3] w-full md:col-span-5 md:aspect-auto md:min-h-[240px]">
                <DestinationVisual
                  key={activeDestination.id}
                  destination={activeDestination}
                  interactive
                />
              </div>
              <div className="p-6 md:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9E4424]">
                    <Calendar className="h-4 w-4" />
                    {activeDestination.dateLabel} — {activeDestination.country}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#C66D49]/40 bg-[#9E4424]/10 px-2.5 py-0.5 text-xs font-medium text-[#7E341A]">
                    <Sparkles className="h-3 w-3" />
                    {activeDestination.title}
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#4A2B1D]">
                  {activeDestination.city}
                </h2>
                <p className="mt-2 leading-relaxed text-[#785545]">{activeDestination.memory}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Colonne Ligne du Temps Polaroid */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="rounded-2xl border border-[#B85A3A]/20 bg-[#FFFDF9]/80 p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between border-b border-[#E8D5C4] pb-3">
              <div>
                <h2 className="font-script text-3xl text-[#9E4424]">
                  Notre Ligne du Temps
                </h2>
                <p className="text-xs text-[#6B5649]">
                  Souvenirs &amp; tampons de voyage (2017 – 2026)
                </p>
              </div>
            </div>

            <div className="relative space-y-5 pl-6 before:absolute before:bottom-3 before:left-2.5 before:top-3 before:w-0.5 before:bg-[#DFB397]">
              {TRAVEL_DESTINATIONS.map((dest) => {
                const isActive = dest.id === activeDestination.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => {
                      setYearFilter('all');
                      setSelectedId(dest.id);
                    }}
                    className="group relative block w-full text-left"
                  >
                    <span
                      className={`absolute -left-[21px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#FFFDF9] transition ${
                        isActive
                          ? 'scale-125 bg-[#934227] ring-4 ring-[#B85A3A]/25'
                          : 'bg-[#DFB397] group-hover:bg-[#B85A3A]'
                      }`}
                    />

                    <div
                      className={`polaroid-card relative flex items-center gap-3.5 rounded-xl p-2.5 ${
                        isActive ? 'ring-2 ring-[#B85A3A]' : ''
                      }`}
                      style={{ transform: `rotate(${dest.rotation * 0.5}deg)` }}
                    >
                      <span className="absolute -top-2 left-1/2 h-3.5 w-10 -translate-x-1/2 rotate-1 bg-[#E8D5C4]/80" />

                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md border border-[#E8D5C4]">
                        <DestinationVisual destination={dest} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#B85A3A]">{dest.year}</span>
                          <span className="rounded border border-dashed border-[#B85A3A]/40 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#934227]">
                            {dest.stampCode}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate font-serif text-lg font-semibold text-[#2C211B]">
                          {dest.city}
                        </p>
                        <p className="truncate text-xs text-[#6B5649]">{dest.country}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
