import { useState } from 'react';
import { Check, Download, Heart, MailOpen, Pencil, RotateCcw } from 'lucide-react';
import { DEFAULT_LETTER, IMAGES } from '../data/birthdayContent';
import { IllustrationFrame } from './IllustrationFrame';

interface EnvelopeCardProps {
  isOpen: boolean;
  customGreeting: string;
  customBody: string;
  customSender: string;
  onToggleOpen: () => void;
  onSaveCustomLetter: (greeting: string, body: string, sender: string) => void;
  onResetCustomLetter: () => void;
  onDownloadHtml: () => void;
}

export function EnvelopeCard({
  isOpen,
  customGreeting,
  customBody,
  customSender,
  onToggleOpen,
  onSaveCustomLetter,
  onResetCustomLetter,
  onDownloadHtml,
}: EnvelopeCardProps) {
  const [editing, setEditing] = useState(false);
  const [draftGreeting, setDraftGreeting] = useState(
    customGreeting || DEFAULT_LETTER.greeting
  );
  const [draftBody, setDraftBody] = useState(
    customBody || DEFAULT_LETTER.body.join('\n\n')
  );
  const [draftSender, setDraftSender] = useState(
    customSender || DEFAULT_LETTER.sender
  );

  const displayGreeting = customGreeting || DEFAULT_LETTER.greeting;
  const displayParagraphs = customBody.trim()
    ? customBody.trim().split(/\n\s*\n/)
    : DEFAULT_LETTER.body;
  const displaySender = customSender || DEFAULT_LETTER.sender;

  const startEditing = () => {
    setDraftGreeting(displayGreeting);
    setDraftBody(customBody || DEFAULT_LETTER.body.join('\n\n'));
    setDraftSender(displaySender);
    setEditing(true);
  };

  const handleSave = () => {
    onSaveCustomLetter(
      draftGreeting.trim() || DEFAULT_LETTER.greeting,
      draftBody.trim(),
      draftSender.trim() || DEFAULT_LETTER.sender
    );
    setEditing(false);
  };

  return (
    <div className="mx-auto max-w-5xl">
      {/* Sealed / Interactive 3D Envelope */}
      <div className="perspective-1200 mx-auto max-w-xl">
        <div
          className={`relative mx-auto w-full rounded-2xl border border-[#DFC9FF]/25 bg-gradient-to-b from-[#442179] via-[#341862] to-[#27114A] shadow-[0_28px_70px_rgba(8,2,18,0.55)] transition-transform duration-500 ${
            isOpen ? 'pb-5' : 'hover:-translate-y-1'
          }`}
        >
          {/* Decorative triangular flap */}
          <div className="relative h-48 w-full overflow-hidden rounded-t-2xl sm:h-56">
            {/* Inner letter peeking when open */}
            <div
              className={`absolute inset-x-8 bottom-0 h-28 rounded-t-xl bg-[#FAF6FE] shadow-inner transition-all duration-700 ease-out ${
                isOpen ? 'translate-y-2 opacity-100' : 'translate-y-14 opacity-0'
              }`}
            >
              <div className="px-6 pt-5 text-center">
                <p className="font-display text-lg italic text-[#5B2DA8]">
                  Para mi Ojitos Lindos
                </p>
                <div className="mx-auto mt-2 h-px w-20 bg-[#D7C0F8]" />
              </div>
            </div>

            {/* Top flap with CSS 3D rotation */}
            <svg
              viewBox="0 0 600 240"
              preserveAspectRatio="none"
              className={`absolute inset-x-0 top-0 h-40 w-full origin-top transition-transform duration-700 ease-out sm:h-48 ${
                isOpen ? 'envelope-flap-open opacity-65' : ''
              }`}
              style={{ transformStyle: 'preserve-3d' }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6536B5" />
                  <stop offset="100%" stopColor="#4A2488" />
                </linearGradient>
              </defs>
              <polygon points="0,0 600,0 300,210" fill="url(#flapGrad)" />
              <polyline
                points="0,0 300,210 600,0"
                fill="none"
                stroke="rgba(232,214,255,0.28)"
                strokeWidth="2"
              />
            </svg>

            {/* Wax heart seal trigger */}
            <button
              type="button"
              onClick={onToggleOpen}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Cerrar sobre de cumpleaños' : 'Abrir sobre de cumpleaños'}
              className="group absolute left-1/2 top-[58%] z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#F4DFB0]/55 bg-gradient-to-br from-[#9D6CE8] via-[#763EC9] to-[#4E238E] text-white shadow-[0_12px_30px_rgba(12,4,26,0.55)] transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D081]"
            >
              {isOpen ? (
                <MailOpen className="h-7 w-7 text-[#F8E7B9]" strokeWidth={1.7} />
              ) : (
                <Heart
                  className="animate-heartbeat-soft h-7 w-7 fill-[#F8E7B9] text-[#F8E7B9]"
                  strokeWidth={1.5}
                />
              )}
            </button>
          </div>

          {/* Envelope bottom caption */}
          <div className="px-6 pb-6 pt-3 text-center">
            <p className="font-display text-xl text-[#FCF9FF]">
              {isOpen ? 'Tu carta está abierta' : 'Tienes una carta sellada'}
            </p>
            <p className="mt-1 text-sm text-[#D6C1F5]">
              {isOpen
                ? 'Tu lectura queda guardada automáticamente cada vez que vuelves.'
                : 'Toca el sello de corazón para abrir tu sorpresa especial.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onToggleOpen}
                className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#8A56E2] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#9D6CED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D081]"
              >
                {isOpen ? 'Guardar en el sobre' : 'Abrir tu tarjeta'}
              </button>
              <button
                type="button"
                onClick={onDownloadHtml}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#DFC9FF]/28 px-4 py-2.5 text-sm font-medium text-[#EFE6FF] transition-colors duration-200 hover:bg-[#522A94]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D7FC]"
              >
                <Download className="h-4 w-4" />
                Descargar HTML
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unfolded Illustrated Keepsake Letter Card */}
      {isOpen && (
        <article
          className="animate-card-reveal mt-10 overflow-hidden rounded-3xl border border-[#E2D0FD]/75 bg-[#FAF6FE] text-[#281542] shadow-[0_32px_80px_rgba(9,2,20,0.5)]"
          aria-label="Carta especial de cumpleaños"
        >
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Left illustrated panel */}
            <div className="flex flex-col bg-[#EDE2FC] lg:col-span-5">
              <IllustrationFrame
                src={IMAGES.doghouseRose}
                alt="Ilustración en acuarela de un perrito beagle estilo Snoopy dormido sobre su casita morada con una rosa lavanda y luces cálidas"
                fallbackTitle="Dulce noche bajo la luna"
                className="h-72 w-full lg:h-full"
                imgClassName="animate-snoopy-kenburns h-full w-full object-cover object-center"
              />
            </div>

            {/* Right letter body */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              {!editing ? (
                <>
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B489E]">
                      <span>Carta especial · Edición cumpleaños</span>
                      <button
                        type="button"
                        onClick={startEditing}
                        className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 font-medium text-[#5A2FA5] transition-colors hover:text-[#3A1B6E]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Personalizar texto
                      </button>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-[#391B6B] sm:text-4xl">
                      {displayGreeting}
                    </h3>

                    <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#382157] sm:text-base">
                      {displayParagraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-[#E0D0F8] pt-5">
                    <p className="font-display text-lg italic text-[#5B329B]">
                      {DEFAULT_LETTER.closing}
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-[#2E1457]">
                      {displaySender}
                    </p>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-semibold text-[#391B6B]">
                      Personalizar la carta
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        onResetCustomLetter();
                        setEditing(false);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#6B489E] hover:text-[#391B6B]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Usar original
                    </button>
                  </div>

                  <div>
                    <label
                      htmlFor="letter-greeting"
                      className="mb-1.5 block text-xs font-medium text-[#512E85]"
                    >
                      Saludo
                    </label>
                    <input
                      id="letter-greeting"
                      type="text"
                      value={draftGreeting}
                      onChange={(e) => setDraftGreeting(e.target.value)}
                      className="w-full rounded-xl border border-[#D4BDF5] bg-white px-4 py-2.5 text-sm text-[#281542] focus:border-[#7B43D6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="letter-body"
                      className="mb-1.5 block text-xs font-medium text-[#512E85]"
                    >
                      Mensaje (separa párrafos con una línea en blanco)
                    </label>
                    <textarea
                      id="letter-body"
                      rows={6}
                      value={draftBody}
                      onChange={(e) => setDraftBody(e.target.value)}
                      className="w-full rounded-xl border border-[#D4BDF5] bg-white px-4 py-2.5 text-sm leading-relaxed text-[#281542] focus:border-[#7B43D6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="letter-sender"
                      className="mb-1.5 block text-xs font-medium text-[#512E85]"
                    >
                      Firma
                    </label>
                    <input
                      id="letter-sender"
                      type="text"
                      value={draftSender}
                      onChange={(e) => setDraftSender(e.target.value)}
                      className="w-full rounded-xl border border-[#D4BDF5] bg-white px-4 py-2.5 text-sm text-[#281542] focus:border-[#7B43D6] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleSave}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6D3EC7] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5A2FA8]"
                    >
                      <Check className="h-4 w-4" />
                      Guardar carta
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-[#5C3A8F] hover:bg-[#EFE6FC]"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
