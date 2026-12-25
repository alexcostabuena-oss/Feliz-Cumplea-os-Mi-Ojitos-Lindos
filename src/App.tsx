import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Music2, PartyPopper, RotateCcw, Sparkles, VolumeX } from 'lucide-react';
import { ConfettiCanvas, type ConfettiBurstEvent } from './components/ConfettiCanvas';
import { EnvelopeCard } from './components/EnvelopeCard';
import { FloatingBalloons } from './components/FloatingBalloons';
import { GalaxyOfLove } from './components/GalaxyOfLove';
import { IllustrationFrame } from './components/IllustrationFrame';
import { MemoryFlipCards } from './components/MemoryFlipCards';
import { MusicPlayerBar } from './components/MusicPlayerBar';
import { WishCakeSection } from './components/WishCakeSection';
import {
  GALAXY_STARS,
  IMAGES,
  MEMORY_NOTES,
  type MelodyOption,
} from './data/birthdayContent';
import { downloadStandaloneHtml } from './utils/exportHtml';
import { musicEngine } from './utils/musicEngine';
import {
  calculateProgressCount,
  clearProgress,
  loadProgress,
  saveProgress,
  type BirthdayProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<BirthdayProgress>(() => loadProgress());
  const [isPlaying, setIsPlaying] = useState(false);
  const [waitingForGesture, setWaitingForGesture] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [burstEvent, setBurstEvent] = useState<ConfettiBurstEvent | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetEpoch, setResetEpoch] = useState(0);

  const burstCounterRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const triggerBurst = useCallback((originX = 0.5, originY = 0.38, count = 85) => {
    burstCounterRef.current += 1;
    setBurstEvent({ id: burstCounterRef.current, originX, originY, count });
  }, []);

  const updateProgress = useCallback(
    (updater: (prev: BirthdayProgress) => BirthdayProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveProgress(next);
        return next;
      });
    },
    []
  );

  useEffect(() => {
    musicEngine.setVolume(volume);
  }, [volume]);

  // Auto-launch celebratory confetti AND attempt automatic music playback immediately on page entry
  useEffect(() => {
    const t1 = window.setTimeout(() => triggerBurst(0.5, 0.32, 120), 120);
    const t2 = window.setTimeout(() => triggerBurst(0.22, 0.45, 70), 550);
    const t3 = window.setTimeout(() => triggerBurst(0.78, 0.42, 70), 820);

    const initialState = musicEngine.start(progress.preferredMelody);
    if (initialState === 'running') {
      setIsPlaying(true);
      setWaitingForGesture(false);
    } else if (initialState === 'suspended') {
      // Browser autoplay policy pauses audio until the very first gesture anywhere on the page
      setWaitingForGesture(true);
    }

    const unlockOnFirstGesture = () => {
      if (userPausedRef.current) return;
      const state = musicEngine.start(progress.preferredMelody);
      if (state === 'running') {
        setIsPlaying(true);
        setWaitingForGesture(false);
        window.removeEventListener('pointerdown', unlockOnFirstGesture);
        window.removeEventListener('touchstart', unlockOnFirstGesture);
        window.removeEventListener('keydown', unlockOnFirstGesture);
      }
    };

    window.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
    window.addEventListener('touchstart', unlockOnFirstGesture, { passive: true });
    window.addEventListener('keydown', unlockOnFirstGesture, { passive: true });

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('pointerdown', unlockOnFirstGesture);
      window.removeEventListener('touchstart', unlockOnFirstGesture);
      window.removeEventListener('keydown', unlockOnFirstGesture);
      musicEngine.stop();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
    // Run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isPlaying) {
      userPausedRef.current = true;
      musicEngine.stop();
      setIsPlaying(false);
      setWaitingForGesture(false);
      showToast('Música en pausa');
    } else {
      userPausedRef.current = false;
      const state = musicEngine.start(progress.preferredMelody);
      if (state === 'running' || state === 'suspended') {
        setIsPlaying(true);
        setWaitingForGesture(false);
        showToast('Sonando música romántica');
      } else {
        showToast('Tu navegador no permitió reproducir audio');
      }
    }
  }, [isPlaying, progress.preferredMelody, showToast]);

  const handleSelectMelody = useCallback(
    (melody: MelodyOption['id']) => {
      userPausedRef.current = false;
      updateProgress((prev) => ({ ...prev, preferredMelody: melody }));
      musicEngine.setMelody(melody);
      const state = musicEngine.start(melody);
      if (state === 'running') {
        setIsPlaying(true);
        setWaitingForGesture(false);
      }
    },
    [updateProgress]
  );

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    musicEngine.setVolume(nextVolume);
  }, []);

  const handleBalloonPop = useCallback(
    (xRatio: number, yRatio: number) => {
      musicEngine.playChime('pop');
      triggerBurst(xRatio, yRatio, 46);
      updateProgress((prev) => ({ ...prev, poppedBalloons: prev.poppedBalloons + 1 }));
    },
    [triggerBurst, updateProgress]
  );

  const handleToggleEnvelope = useCallback(() => {
    const willOpen = !progress.envelopeOpened;
    updateProgress((prev) => ({ ...prev, envelopeOpened: willOpen }));
    if (willOpen) {
      musicEngine.playChime('open');
      triggerBurst(0.5, 0.45, 110);
      showToast('Carta abierta y guardada en tu progreso');
    } else {
      showToast('Carta guardada en el sobre');
    }
  }, [progress.envelopeOpened, triggerBurst, updateProgress, showToast]);

  const handleOpenFromHero = useCallback(() => {
    if (!progress.envelopeOpened) {
      updateProgress((prev) => ({ ...prev, envelopeOpened: true }));
      musicEngine.playChime('open');
      triggerBurst(0.5, 0.42, 110);
      showToast('Carta abierta y guardada en tu progreso');
    }
    const target = document.getElementById('tarjeta');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [progress.envelopeOpened, triggerBurst, updateProgress, showToast]);

  const handleScrollToGalaxy = useCallback(() => {
    const target = document.getElementById('galaxia');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSaveCustomLetter = useCallback(
    (greeting: string, body: string, sender: string) => {
      updateProgress((prev) => ({
        ...prev,
        customGreeting: greeting,
        customBody: body,
        customSender: sender,
      }));
      showToast('Carta personalizada guardada');
    },
    [updateProgress, showToast]
  );

  const handleResetCustomLetter = useCallback(() => {
    updateProgress((prev) => ({
      ...prev,
      customGreeting: '',
      customBody: '',
      customSender: '',
    }));
    showToast('Se restauró la carta original');
  }, [updateProgress, showToast]);

  const handleFlipNote = useCallback(
    (noteId: string, xRatio: number, yRatio: number) => {
      const alreadyOpen = progress.unlockedNotes.includes(noteId);
      updateProgress((prev) => ({
        ...prev,
        unlockedNotes: alreadyOpen
          ? prev.unlockedNotes.filter((id) => id !== noteId)
          : [...prev.unlockedNotes, noteId],
      }));
      if (!alreadyOpen) {
        musicEngine.playChime('pop');
        triggerBurst(xRatio, yRatio, 44);
        showToast('Carta de Snoopy abierta y guardada');
      }
    },
    [progress.unlockedNotes, triggerBurst, updateProgress, showToast]
  );

  const handleSelectStar = useCallback(
    (starId: string, xRatio: number, yRatio: number) => {
      const isNew = !progress.discoveredStars.includes(starId);
      if (isNew) {
        updateProgress((prev) => ({
          ...prev,
          discoveredStars: prev.discoveredStars.includes(starId)
            ? prev.discoveredStars
            : [...prev.discoveredStars, starId],
        }));
        musicEngine.playChime('open');
        triggerBurst(xRatio, yRatio, 38);
        showToast('Estrella encendida y guardada en tu galaxia');
      } else {
        musicEngine.playChime('pop');
      }
    },
    [progress.discoveredStars, triggerBurst, updateProgress, showToast]
  );

  const handleBlowCandles = useCallback(
    (wishText: string) => {
      updateProgress((prev) => ({
        ...prev,
        candlesBlown: true,
        savedWish: wishText,
        wishTimestamp: new Date().toISOString(),
      }));
      musicEngine.playChime('wish');
      triggerBurst(0.42, 0.5, 130);
      showToast('Velas sopladas y deseo guardado');
    },
    [triggerBurst, updateProgress, showToast]
  );

  const handleRelightCandles = useCallback(() => {
    updateProgress((prev) => ({ ...prev, candlesBlown: false }));
    showToast('Velas encendidas otra vez');
  }, [updateProgress, showToast]);

  const handleSaveReply = useCallback(
    (replyText: string) => {
      updateProgress((prev) => ({
        ...prev,
        herReply: replyText,
        replyTimestamp: replyText ? new Date().toISOString() : null,
      }));
      showToast(replyText ? 'Tu mensajito quedó guardado' : 'Nota limpiada');
    },
    [updateProgress, showToast]
  );

  const handleDownloadHtml = useCallback(() => {
    downloadStandaloneHtml(progress);
    showToast('Archivo HTML animado descargado');
  }, [progress, showToast]);

  const handleResetAll = useCallback(() => {
    const fresh = clearProgress();
    setProgress(fresh);
    setConfirmReset(false);
    setResetEpoch((n) => n + 1);
    showToast('Progreso reiniciado para volver a empezar');
  }, [showToast]);

  const stats = calculateProgressCount(
    progress,
    MEMORY_NOTES.length,
    GALAXY_STARS.length
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[radial-gradient(ellipse_at_top,#4C248A_0%,#251042_44%,#130724_100%)] text-[#F8F3FC]">
      {/* Moving purple aurora glow layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="animate-aurora-shift absolute -left-32 top-0 h-[520px] w-[520px] rounded-full bg-[#8743EA]/26 blur-[110px]" />
        <div
          className="animate-aurora-shift absolute -right-24 top-1/3 h-[560px] w-[560px] rounded-full bg-[#B575FF]/20 blur-[120px]"
          style={{ animationDelay: '-5s' }}
        />
        <div
          className="animate-aurora-shift absolute bottom-0 left-1/3 h-[480px] w-[480px] rounded-full bg-[#6B2FD1]/24 blur-[110px]"
          style={{ animationDelay: '-9s' }}
        />
      </div>

      {/* Ambient floating purple balloons + twinkling stars */}
      <FloatingBalloons onBalloonPop={handleBalloonPop} />

      {/* Falling confetti & interactive celebration bursts */}
      <ConfettiCanvas burstEvent={burstEvent} />

      {/* Fixed 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#DCC7FF]/15 bg-[#1B0C31]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#inicio"
            className="whitespace-nowrap shrink-0 font-display text-xl italic font-semibold tracking-tight text-[#FAF5FF]"
          >
            Ojitos Lindos
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 text-sm font-medium text-[#D8C4F7] md:flex"
          >
            <a
              href="#inicio"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Inicio
            </a>
            <a
              href="#tarjeta"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Tarjeta
            </a>
            <a
              href="#recuerdos"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Recuerdos
            </a>
            <a
              href="#galaxia"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Galaxia
            </a>
            <a
              href="#deseo"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Deseo
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={handleToggleMusic}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#8A56E2] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#9D6CED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D081]"
            >
              {isPlaying ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  Pausar
                </>
              ) : (
                <>
                  <Music2 className="h-3.5 w-3.5" />
                  Música
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20">
        {/* Hero Split Section */}
        <section
          id="inicio"
          className="mx-auto max-w-6xl px-6 pb-12 pt-10 sm:pt-14 lg:pb-16 lg:pt-16"
        >
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left typographic column */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#DCC6FA]">
                <span>Edición especial morada</span>
                <span aria-hidden="true">·</span>
                <span>Visita #{progress.visitCount}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{stats.percent}% guardado</span>
              </div>

              <h1
                className="hero-title-gradient mt-4 font-display text-[clamp(2.7rem,6vw,4.9rem)] font-bold leading-[1.05] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Feliz Cumpleaños Mi Ojitos Lindos
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E7D8FC] sm:text-lg">
                Preparé un universo morado lleno de Snoopy en movimiento, globos flotantes, lluvia de confeti, música romántica y una galaxia interactiva donde cada estrella guarda un mensaje de amor solo para ti.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleOpenFromHero}
                  className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#905CE8] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(124,69,219,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A373F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D081]"
                >
                  Abrir tu tarjeta
                </button>
                <button
                  type="button"
                  onClick={handleScrollToGalaxy}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#F3D081]/45 bg-[#3A1B6D]/55 px-5 py-3 text-sm font-medium text-[#FCEBC0] transition-colors duration-200 hover:bg-[#4D248E]/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D081]"
                >
                  <Sparkles className="h-4 w-4" />
                  Ver tu galaxia
                </button>
                <button
                  type="button"
                  onClick={() => {
                    musicEngine.playChime('open');
                    triggerBurst(0.5, 0.35, 110);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#DFC9FF]/28 px-4 py-3 text-sm font-medium text-[#F4ECFF] transition-colors duration-200 hover:bg-[#3A1C6B]/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D7FC]"
                >
                  <PartyPopper className="h-4 w-4 text-[#F3D081]" />
                  Más confeti
                </button>
              </div>

              {/* Clean quiet progress bar */}
              <div className="mt-10 max-w-md">
                <div className="mb-2 flex items-center justify-between text-xs text-[#D5BEF7]">
                  <span>Tu progreso guardado automáticamente</span>
                  <span className="tabular-nums font-medium text-[#F3D081]">
                    {stats.completed} de {stats.total} momentos
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#3A1E66]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#A472F2] via-[#D4B4FE] to-[#F3D081] transition-all duration-500 ease-out"
                    style={{ width: `${Math.max(stats.percent, 6)}%` }}
                  />
                </div>
                {progress.poppedBalloons > 0 && (
                  <p className="mt-2.5 text-xs text-[#C8B0EE]">
                    Has reventado {progress.poppedBalloons}{' '}
                    {progress.poppedBalloons === 1 ? 'globo' : 'globos'} con confeti.
                  </p>
                )}
              </div>
            </div>

            {/* Right animated Snoopy hero illustration with lively dance float */}
            <div className="lg:col-span-5">
              <div className="animate-snoopy-dance h-full overflow-hidden rounded-3xl border border-[#E6D4FF]/38 bg-[#F0E6FD] p-2.5 shadow-[0_32px_80px_rgba(9,2,22,0.58)]">
                <IllustrationFrame
                  src={IMAGES.heroBirthday}
                  alt="Ilustración en acuarela de un perrito beagle estilo Snoopy con gorrito de fiesta lavanda sosteniendo globos morados en forma de corazón junto a un pajarito amarillo"
                  fallbackTitle="Feliz Cumpleaños"
                  className="h-80 w-full rounded-[18px] sm:h-96 lg:h-full lg:min-h-[420px]"
                  imgClassName="animate-snoopy-kenburns h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Full-width romantic music bar directly beneath hero split */}
          <div className="mt-10">
            <MusicPlayerBar
              isPlaying={isPlaying}
              waitingForGesture={waitingForGesture}
              melody={progress.preferredMelody}
              volume={volume}
              onTogglePlay={handleToggleMusic}
              onSelectMelody={handleSelectMelody}
              onVolumeChange={handleVolumeChange}
            />
          </div>
        </section>

        {/* Divider */}
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#CFAFFF]/32 to-transparent" />
        </div>

        {/* Section 2: Interactive 3D Envelope & Special Long Love Letter */}
        <section id="tarjeta" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="mb-10 text-center">
            <p className="text-xs font-medium tracking-wide text-[#CDB5FA]">
              Carta interactiva · Se guarda al abrirla
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Un mensaje especial solo para ti
            </h2>
          </div>

          <EnvelopeCard
            isOpen={progress.envelopeOpened}
            customGreeting={progress.customGreeting}
            customBody={progress.customBody}
            customSender={progress.customSender}
            onToggleOpen={handleToggleEnvelope}
            onSaveCustomLetter={handleSaveCustomLetter}
            onResetCustomLetter={handleResetCustomLetter}
            onDownloadHtml={handleDownloadHtml}
          />
        </section>

        {/* Divider */}
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#CFAFFF]/28 to-transparent" />
        </div>

        {/* Section 3: 5 Cute Moving Snoopy Cards with Long Romantic Messages */}
        <section id="recuerdos" className="px-6 py-20 sm:py-24">
          <MemoryFlipCards
            unlockedNotes={progress.unlockedNotes}
            onFlipNote={handleFlipNote}
            onScrollToGalaxy={handleScrollToGalaxy}
          />
        </section>

        {/* Divider */}
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#CFAFFF]/28 to-transparent" />
        </div>

        {/* Section 4: Interactive Galaxy of 12 Stars */}
        <section id="galaxia" className="px-6 py-20 sm:py-24">
          <GalaxyOfLove
            discoveredStars={progress.discoveredStars}
            onSelectStar={handleSelectStar}
          />
        </section>

        {/* Divider */}
        <div className="mx-auto max-w-6xl px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#CFAFFF]/28 to-transparent" />
        </div>

        {/* Section 5: Interactive Birthday Cake & Saved Reply */}
        <section id="deseo" className="px-6 py-20 sm:py-24">
          <WishCakeSection
            key={resetEpoch}
            candlesBlown={progress.candlesBlown}
            savedWish={progress.savedWish}
            wishTimestamp={progress.wishTimestamp}
            herReply={progress.herReply}
            replyTimestamp={progress.replyTimestamp}
            onBlowCandles={handleBlowCandles}
            onRelightCandles={handleRelightCandles}
            onSaveReply={handleSaveReply}
          />
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-20 border-t border-[#DCC7FF]/12 bg-[#140823]/80 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg italic text-[#F4ECFF]">
              Feliz Cumpleaños, Mi Ojitos Lindos
            </p>
            <p className="mt-1 text-xs text-[#C6AEEB]">
              Todo tu progreso, cartas, estrellas y deseos se guardan automáticamente en este dispositivo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#DFC9FF]/24 px-4 py-2 text-xs font-medium text-[#EFE6FF] transition-colors hover:bg-[#3A1C6B]/60"
            >
              <Download className="h-3.5 w-3.5" />
              Descargar HTML
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl px-3 py-2 text-xs font-medium text-[#C8B0EE] transition-colors hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reiniciar progreso
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl bg-[#7D44D9] px-3 py-2 text-xs font-semibold text-white hover:bg-[#915AE8]"
                >
                  Confirmar reinicio
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer whitespace-nowrap shrink-0 rounded-xl px-2.5 py-2 text-xs text-[#C8B0EE] hover:text-white"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* Subtle Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-xl border border-[#E2CFFF]/30 bg-[#281249]/95 px-5 py-2.5 text-sm font-medium text-[#FCF8FF] shadow-[0_14px_34px_rgba(10,3,22,0.55)] backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
