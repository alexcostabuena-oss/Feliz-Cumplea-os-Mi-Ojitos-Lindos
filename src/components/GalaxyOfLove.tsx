import { useMemo, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Heart, Sparkles } from 'lucide-react';
import { GALAXY_STARS, IMAGES, type GalaxyStar } from '../data/birthdayContent';
import { IllustrationFrame } from './IllustrationFrame';

interface GalaxyOfLoveProps {
  discoveredStars: string[];
  onSelectStar: (starId: string, xRatio: number, yRatio: number) => void;
}

const CONSTELLATION_LINKS: [number, number][] = [
  [0, 1],
  [1, 3],
  [0, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [3, 5],
  [5, 6],
  [5, 7],
  [5, 8],
  [7, 9],
  [7, 10],
  [8, 10],
  [8, 11],
  [10, 11],
];

const STAR_TONE_COLOR: Record<GalaxyStar['tone'], { core: string; glow: string }> = {
  gold: { core: '#FDE7A3', glow: 'rgba(250, 214, 117, 0.85)' },
  lavender: { core: '#E4D0FF', glow: 'rgba(182, 134, 255, 0.9)' },
  lilac: { core: '#F0D9FF', glow: 'rgba(216, 168, 255, 0.88)' },
  pearl: { core: '#FFFFFF', glow: 'rgba(235, 224, 255, 0.92)' },
};

const DUST_STARS = Array.from({ length: 68 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const seed2 = ((i + 17) * 9301 + 49297) % 233280;
  return {
    left: `${(seed / 233280) * 100}%`,
    top: `${(seed2 / 233280) * 100}%`,
    size: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
    dur: `${2.8 + (i % 6) * 0.55}s`,
    delay: `${(i % 9) * 0.35}s`,
  };
});

export function GalaxyOfLove({ discoveredStars, onSelectStar }: GalaxyOfLoveProps) {
  const [activeId, setActiveId] = useState<string>(() => {
    if (discoveredStars.length > 0) {
      return discoveredStars[discoveredStars.length - 1];
    }
    return 'st-suenos';
  });

  const activeIndex = useMemo(
    () => Math.max(0, GALAXY_STARS.findIndex((s) => s.id === activeId)),
    [activeId]
  );
  const activeStar = GALAXY_STARS[activeIndex] ?? GALAXY_STARS[0];

  const handleStarClick = (
    star: GalaxyStar,
    xRatio: number,
    yRatio: number
  ) => {
    setActiveId(star.id);
    onSelectStar(star.id, xRatio, yRatio);
  };

  const stepStar = (delta: number) => {
    const nextIdx = (activeIndex + delta + GALAXY_STARS.length) % GALAXY_STARS.length;
    const nextStar = GALAXY_STARS[nextIdx];
    setActiveId(nextStar.id);
    onSelectStar(nextStar.id, 0.5, 0.45);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#D5BFFF]">
            Galaxia interactiva · 12 estrellas con un mensaje para ti
          </p>
          <h2
            className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Toca cada estrella de nuestra galaxia
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#DAC6F9] sm:text-base">
            Cada punto luminoso guarda una promesa, un recuerdo o una razón por la que amo celebrar tu vida. Las estrellas que enciendas quedarán guardadas cada vez que vuelvas.
          </p>
        </div>
        <p className="shrink-0 text-sm tabular-nums text-[#F3D081]">
          {discoveredStars.length} de {GALAXY_STARS.length} estrellas encendidas
        </p>
      </div>

      {/* Interactive Star Map Canvas */}
      <div className="relative overflow-hidden rounded-3xl border border-[#DFC9FF]/25 bg-[radial-gradient(ellipse_at_25%_20%,#3B186B_0%,#1A0A33_50%,#0D041B_100%)] shadow-[0_32px_90px_rgba(6,2,16,0.7)]">
        {/* Moving nebula aura blobs */}
        <div
          aria-hidden="true"
          className="animate-aurora-shift pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#7A3FE0]/28 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-aurora-shift pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#B278FF]/22 blur-3xl"
          style={{ animationDelay: '-6s' }}
        />
        <div
          aria-hidden="true"
          className="animate-aurora-shift pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F3D081]/10 blur-3xl"
          style={{ animationDelay: '-3s' }}
        />

        {/* Subtle twinkling background starfield */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {DUST_STARS.map((s, idx) => (
            <span
              key={idx}
              className="animate-soft-twinkle absolute rounded-full bg-[#F5ECFF]"
              style={
                {
                  left: s.left,
                  top: s.top,
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  '--twinkle-duration': s.dur,
                  '--twinkle-delay': s.delay,
                } as CSSProperties
              }
            />
          ))}

          {/* Shooting stars */}
          <span
            className="animate-shooting-star absolute right-[10%] top-[12%] h-[2px] w-24 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#D8B9FF] to-transparent"
            style={{ '--shoot-dur': '7s', '--shoot-delay': '0.5s' } as CSSProperties}
          />
          <span
            className="animate-shooting-star absolute right-[28%] top-[24%] h-[2px] w-20 rounded-full bg-gradient-to-r from-white via-[#CFAFFF] to-transparent"
            style={{ '--shoot-dur': '9.5s', '--shoot-delay': '3.8s' } as CSSProperties}
          />
          <span
            className="animate-shooting-star absolute right-[4%] top-[46%] h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#FBE2A0] via-[#E5CEFF] to-transparent"
            style={{ '--shoot-dur': '8.2s', '--shoot-delay': '5.6s' } as CSSProperties}
          />
        </div>

        {/* Interactive Constellation Area */}
        <div className="relative h-[360px] w-full sm:h-[430px] lg:h-[460px]">
          {/* SVG connecting lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {CONSTELLATION_LINKS.map(([aIdx, bIdx], idx) => {
              const a = GALAXY_STARS[aIdx];
              const b = GALAXY_STARS[bIdx];
              const bothLit =
                discoveredStars.includes(a.id) && discoveredStars.includes(b.id);
              return (
                <line
                  key={idx}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={bothLit ? 'rgba(249, 221, 140, 0.55)' : 'rgba(206, 177, 255, 0.24)'}
                  strokeWidth={bothLit ? 0.35 : 0.22}
                  strokeDasharray={bothLit ? undefined : '0.8 0.8'}
                />
              );
            })}
          </svg>

          {/* 12 clickable stars */}
          {GALAXY_STARS.map((star, idx) => {
            const isDiscovered = discoveredStars.includes(star.id);
            const isActive = star.id === activeStar.id;
            const tone = STAR_TONE_COLOR[star.tone];

            return (
              <button
                key={star.id}
                type="button"
                onClick={(e) => {
                  const xRatio = e.clientX / Math.max(window.innerWidth, 1);
                  const yRatio = e.clientY / Math.max(window.innerHeight, 1);
                  handleStarClick(star, xRatio, yRatio);
                }}
                aria-label={`Leer estrella: ${star.name}`}
                aria-pressed={isActive}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE7A3] rounded-full"
              >
                <span className="relative flex items-center justify-center">
                  {/* Outer halo ring when active or discovered */}
                  {(isActive || isDiscovered) && (
                    <span
                      className={`absolute rounded-full border ${
                        isActive
                          ? 'animate-halo-ring h-11 w-11 border-[#FDE7A3]/80'
                          : 'h-8 w-8 border-[#D7BCFF]/40'
                      }`}
                    />
                  )}
                  <svg
                    width={isActive ? star.size + 10 : star.size + 4}
                    height={isActive ? star.size + 10 : star.size + 4}
                    viewBox="0 0 24 24"
                    className="animate-star-glow transition-transform duration-200 group-hover:scale-125"
                    style={
                      {
                        filter: `drop-shadow(0 0 ${isActive ? 14 : 9}px ${tone.glow})`,
                        '--star-dur': `${2.6 + (idx % 4) * 0.45}s`,
                        '--star-delay': `${(idx % 5) * 0.3}s`,
                      } as CSSProperties
                    }
                  >
                    <path
                      d="M12 1.5 L14.4 9.2 L22.5 12 L14.4 14.8 L12 22.5 L9.6 14.8 L1.5 12 L9.6 9.2 Z"
                      fill={isActive ? '#FFF6D1' : tone.core}
                    />
                  </svg>
                </span>
                {/* Subtle label visible on desktop / when active */}
                <span
                  className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium transition-opacity duration-200 ${
                    isActive
                      ? 'text-[#FDE7A3] opacity-100'
                      : isDiscovered
                        ? 'hidden text-[#E5D2FF] opacity-85 sm:block'
                        : 'hidden text-[#C7B0ED] opacity-65 group-hover:opacity-100 lg:block'
                  }`}
                >
                  {star.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Star Message Reader Panel */}
        <div
          key={activeStar.id}
          className="animate-card-reveal border-t border-[#E0CCFF]/18 bg-[#190A30]/88 backdrop-blur-md"
        >
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Animated Snoopy stargazing art */}
            <div className="overflow-hidden bg-[#231040] lg:col-span-5">
              <IllustrationFrame
                src={IMAGES.starryNight}
                alt="Snoopy y su pajarito amarillo envueltos en una manta morada contemplando la luna y la galaxia"
                fallbackTitle="Bajo el mismo cielo morado"
                className="h-56 w-full lg:h-full"
                imgClassName="animate-snoopy-kenburns h-full w-full object-cover object-center"
              />
            </div>

            {/* Deep romantic star message */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D5BEFA]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#F5D687]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {activeStar.name}
                  </span>
                  <span className="tabular-nums">
                    Estrella {activeIndex + 1} de {GALAXY_STARS.length}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {activeStar.title}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-[#EBDCFF] sm:text-base">
                  {activeStar.message}
                </p>

                <p className="mt-4 inline-flex items-center gap-2 font-display text-base italic text-[#F8E2A5]">
                  <Heart className="h-4 w-4 fill-[#F8E2A5] text-[#F8E2A5]" />
                  {activeStar.whisper}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8BFFF]/15 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepStar(-1)}
                    className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-[#DFC9FF]/24 px-3.5 py-2 text-xs font-medium text-[#EFE6FF] transition-colors hover:bg-[#3A1C6B]/70"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => stepStar(1)}
                    className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-[#8A56E2] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9D6CED]"
                  >
                    Siguiente estrella
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <span className="text-xs text-[#C7B0EE]">
                  Guardada en tu galaxia
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
