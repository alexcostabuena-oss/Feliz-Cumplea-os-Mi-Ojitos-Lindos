import { Heart, Sparkles } from 'lucide-react';
import { IMAGES, MEMORY_NOTES } from '../data/birthdayContent';
import { IllustrationFrame } from './IllustrationFrame';

interface MemoryFlipCardsProps {
  unlockedNotes: string[];
  onFlipNote: (noteId: string, xRatio: number, yRatio: number) => void;
  onScrollToGalaxy: () => void;
}

export function MemoryFlipCards({
  unlockedNotes,
  onFlipNote,
  onScrollToGalaxy,
}: MemoryFlipCardsProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#CDB5FA]">
            Recuerdos ilustrados con Snoopy · Guardados automáticamente
          </p>
          <h2
            className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Cinco cartas llenas de amor para ti
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#DAC6F9] sm:text-base">
            Cada recuadro tiene una ilustración tierna de Snoopy y un mensaje largo escrito especialmente para recordarte cuánto te amo. Toca cualquier tarjeta para leerla.
          </p>
        </div>
        <p className="shrink-0 text-sm tabular-nums text-[#F3D081]">
          {unlockedNotes.length} de {MEMORY_NOTES.length} descubiertas
        </p>
      </div>

      {/* Spacious 3-column grid so every single box features a big moving Snoopy art & generous room for long romantic text */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MEMORY_NOTES.map((note, idx) => {
          const isOpen = unlockedNotes.includes(note.id);
          return (
            <div
              key={note.id}
              className="animate-snoopy-sway flex"
              style={{ animationDelay: `${idx * 0.45}s` }}
            >
              <button
                type="button"
                onClick={(e) => {
                  const xRatio = e.clientX / Math.max(window.innerWidth, 1);
                  const yRatio = e.clientY / Math.max(window.innerHeight, 1);
                  onFlipNote(note.id, xRatio, yRatio);
                }}
                aria-pressed={isOpen}
                className="perspective-1200 group min-h-[420px] w-full cursor-pointer rounded-3xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D081]"
              >
                <div
                  className={`preserve-3d relative h-full min-h-[420px] w-full transition-transform duration-700 ease-out ${
                    isOpen ? 'rotate-y-180' : 'group-hover:-translate-y-1.5'
                  }`}
                >
                  {/* Front face with adorable moving Snoopy watercolor illustration */}
                  <div className="backface-hidden absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-[#DFC9FF]/30 bg-gradient-to-b from-[#3E1F72] via-[#2B1550] to-[#1D0D38] shadow-[0_22px_48px_rgba(10,3,24,0.48)]">
                    <div className="relative h-64 w-full overflow-hidden bg-[#F1E7FD] p-2">
                      <IllustrationFrame
                        src={note.image}
                        alt={note.alt}
                        fallbackTitle={note.title}
                        className="h-full w-full rounded-[18px]"
                        imgClassName="animate-snoopy-kenburns h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div className="flex items-center justify-between text-xs text-[#D5BFFF]">
                        <span className="font-mono tabular-nums">{note.number}</span>
                        <Heart
                          className="h-4 w-4 text-[#CFAFFF] transition-transform duration-200 group-hover:scale-125 group-hover:fill-[#CFAFFF]"
                          strokeWidth={1.6}
                        />
                      </div>

                      <div className="mt-3">
                        <h3 className="font-display text-2xl font-semibold text-[#FCF9FF]">
                          {note.title}
                        </h3>
                        <p className="mt-2 text-xs text-[#D4BCF8]">
                          {note.frontHint}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Back face with full long romantic letter & mini Snoopy thumbnail */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-3xl border border-[#E4D1FF] bg-[#FAF6FE] p-6 text-[#281542] shadow-[0_24px_52px_rgba(10,3,24,0.52)]">
                    <div>
                      <div className="flex items-center gap-3 border-b border-[#E3D3FA] pb-3.5">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#CFAFFF] bg-[#EFE6FD]">
                          <img
                            src={note.image}
                            alt={note.alt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="block text-[11px] font-medium text-[#7B4EC4]">
                            Carta {note.number}
                          </span>
                          <h3 className="truncate font-display text-lg font-semibold text-[#361965]">
                            {note.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-[14px] leading-relaxed text-[#351D58]">
                        {note.message}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E6D8FB] pt-3.5">
                      <p className="font-display text-sm italic text-[#6332B8]">
                        — {note.signoff}
                      </p>
                      <span className="text-[11px] text-[#7D5AA8]">Ver a Snoopy</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          );
        })}

        {/* 6th keepsake card balancing the 3x2 grid with animated Snoopy dancing & Galaxy invitation */}
        <div
          className="animate-snoopy-sway flex"
          style={{ animationDelay: '1.1s' }}
        >
          <div className="flex min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#F3D081]/35 bg-gradient-to-b from-[#492282] via-[#2F1559] to-[#1A0A35] p-6 shadow-[0_24px_52px_rgba(10,3,24,0.5)]">
            <div className="overflow-hidden rounded-2xl border border-[#E7D4FF]/28 bg-[#F0E6FD] p-1.5">
              <IllustrationFrame
                src={IMAGES.cardLaugh}
                alt="Snoopy haciendo su baile feliz por tu cumpleaños"
                fallbackTitle="Feliz cumpleaños"
                className="h-44 w-full rounded-[14px]"
                imgClassName="animate-snoopy-dance h-full w-full object-cover object-center"
              />
            </div>

            <div className="mt-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5D687]">
                <Sparkles className="h-3.5 w-3.5" />
                Hay una sorpresa más
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Explora tu galaxia de estrellas
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E0CEFB]">
                Preparé 12 estrellas brillantes en un cielo morado lleno de estrellas fugaces. Cada una guarda un mensaje distinto sobre cuánto te amo.
              </p>
            </div>

            <button
              type="button"
              onClick={onScrollToGalaxy}
              className="mt-5 w-full cursor-pointer rounded-xl bg-[#905CE8] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A373F2]"
            >
              Ir a nuestra galaxia
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
