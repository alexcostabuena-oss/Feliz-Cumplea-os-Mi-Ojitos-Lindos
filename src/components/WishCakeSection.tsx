import { useState } from 'react';
import { Check, Flame, RotateCcw, Wind } from 'lucide-react';
import { IMAGES } from '../data/birthdayContent';
import { formatSpanishDate } from '../utils/storage';
import { IllustrationFrame } from './IllustrationFrame';

interface WishCakeSectionProps {
  candlesBlown: boolean;
  savedWish: string;
  wishTimestamp: string | null;
  herReply: string;
  replyTimestamp: string | null;
  onBlowCandles: (wishText: string) => void;
  onRelightCandles: () => void;
  onSaveReply: (replyText: string) => void;
}

const CANDLE_COLORS = ['#C69DFD', '#9B65EE', '#F3D081', '#B788FA', '#7F44DB'];

export function WishCakeSection({
  candlesBlown,
  savedWish,
  wishTimestamp,
  herReply,
  replyTimestamp,
  onBlowCandles,
  onRelightCandles,
  onSaveReply,
}: WishCakeSectionProps) {
  const [wishDraft, setWishDraft] = useState(savedWish);
  const [replyDraft, setReplyDraft] = useState(herReply);

  const handleBlow = () => {
    onBlowCandles(wishDraft.trim());
  };

  const handleSaveReply = () => {
    onSaveReply(replyDraft.trim());
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-[#CDB5FA]">
          Pide un deseo · Tu mensaje queda guardado
        </p>
        <h2
          className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Sopla las velas de tu pastel
        </h2>
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        {/* Cake & interactive candles card */}
        <div className="flex flex-col overflow-hidden rounded-3xl border border-[#DEC8FF]/22 bg-[#251242]/92 lg:col-span-7">
          <div className="relative h-72 sm:h-80">
            <IllustrationFrame
              src={IMAGES.birthdayCake}
              alt="Ilustración en acuarela de un perrito blanco con moño morado presentando un pastel de cumpleaños color lavanda con moras y velas encendidas"
              fallbackTitle="Tu pastel de cumpleaños"
              className="h-full w-full"
              imgClassName="animate-snoopy-kenburns h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#251242] via-[#251242]/45 to-transparent" />
          </div>

          <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
            {/* Interactive SVG Birthday Candles */}
            <div>
              <div className="mb-6 flex items-end justify-center gap-5 rounded-2xl bg-[#1A0B31]/75 px-4 pb-5 pt-9">
                {CANDLE_COLORS.map((color, idx) => (
                  <div key={idx} className="relative flex flex-col items-center">
                    {!candlesBlown ? (
                      <div className="animate-candle-flicker mb-0.5 flex flex-col items-center">
                        <div className="h-6 w-3.5 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#F59E0B] via-[#FDE68A] to-[#FFFFFF] shadow-[0_0_16px_rgba(253,216,120,0.9)]" />
                      </div>
                    ) : (
                      <div
                        className="animate-smoke-drift mb-1 h-4 w-2 rounded-full bg-[#E5D7FC]/65 blur-[2px]"
                        aria-hidden="true"
                      />
                    )}
                    {/* Wick */}
                    <div className="h-1.5 w-0.5 bg-[#E9DCF9]/75" />
                    {/* Candle body */}
                    <div
                      className="h-12 w-3 rounded-t-sm rounded-b-sm shadow-inner"
                      style={{
                        background: `linear-gradient(180deg, ${color}, #3F1C72)`,
                      }}
                    />
                  </div>
                ))}
              </div>

              <label
                htmlFor="birthday-wish-input"
                className="block text-sm font-medium text-[#EFE6FF]"
              >
                {candlesBlown ? 'Tu deseo guardado' : 'Escribe tu deseo antes de soplar'}
              </label>
              <textarea
                id="birthday-wish-input"
                rows={3}
                value={wishDraft}
                onChange={(e) => setWishDraft(e.target.value)}
                placeholder="Hoy deseo que este nuevo año esté lleno de..."
                className="mt-2 w-full rounded-xl border border-[#D4B8FF]/22 bg-[#180A2D]/85 px-4 py-3 text-sm leading-relaxed text-[#FCF8FF] placeholder-[#9B82C5] focus:border-[#B68DF8] focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {!candlesBlown ? (
                  <button
                    type="button"
                    onClick={handleBlow}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#8A56E2] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9D6CED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D081]"
                  >
                    <Wind className="h-4 w-4" />
                    Soplar las velas
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleBlow}
                      className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#6D3EC7] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#7F4FD9]"
                    >
                      <Check className="h-4 w-4" />
                      Actualizar deseo
                    </button>
                    <button
                      type="button"
                      onClick={onRelightCandles}
                      className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#D4B8FF]/25 px-4 py-2.5 text-sm font-medium text-[#E9DCFF] transition-colors hover:bg-[#3A1B6D]"
                    >
                      <Flame className="h-4 w-4 text-[#F3D081]" />
                      Encender de nuevo
                    </button>
                  </>
                )}
              </div>

              {candlesBlown && wishTimestamp && (
                <p className="text-xs text-[#CDB5FA]">
                  Guardado el {formatSpanishDate(wishTimestamp)}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Her reply keepsake journal */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#DEC8FF]/22 bg-[#251242]/92 p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#CDB5FA]">
              Libreta de recuerdos
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
              Déjame un mensajito
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#D7C2F6]">
              Cada palabra que escribas aquí se quedará guardada en este navegador para que vuelvas a leerla cuando quieras.
            </p>

            <label
              htmlFor="her-reply-input"
              className="mt-6 block text-sm font-medium text-[#EFE6FF]"
            >
              Tu nota para mí
            </label>
            <textarea
              id="her-reply-input"
              rows={7}
              value={replyDraft}
              onChange={(e) => setReplyDraft(e.target.value)}
              placeholder="Escribe lo que te hizo sonreír hoy o lo que quieras recordar de este cumpleaños..."
              className="mt-2 w-full rounded-xl border border-[#D4B8FF]/22 bg-[#180A2D]/85 px-4 py-3 text-sm leading-relaxed text-[#FCF8FF] placeholder-[#9B82C5] focus:border-[#B68DF8] focus:outline-none"
            />
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSaveReply}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#8A56E2] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9D6CED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D081]"
              >
                <Check className="h-4 w-4" />
                Guardar respuesta
              </button>
              {replyDraft && (
                <button
                  type="button"
                  onClick={() => {
                    setReplyDraft('');
                    onSaveReply('');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl px-3 py-2.5 text-sm text-[#CDB5FA] transition-colors hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Limpiar
                </button>
              )}
            </div>

            {herReply.trim().length > 0 && replyTimestamp && (
              <p className="text-xs text-[#F3D081]">
                Último guardado · {formatSpanishDate(replyTimestamp)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
