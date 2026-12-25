import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MELODY_OPTIONS, type MelodyOption } from '../data/birthdayContent';

interface MusicPlayerBarProps {
  isPlaying: boolean;
  waitingForGesture?: boolean;
  melody: MelodyOption['id'];
  volume: number;
  onTogglePlay: () => void;
  onSelectMelody: (next: MelodyOption['id']) => void;
  onVolumeChange: (next: number) => void;
}

export function MusicPlayerBar({
  isPlaying,
  waitingForGesture = false,
  melody,
  volume,
  onTogglePlay,
  onSelectMelody,
  onVolumeChange,
}: MusicPlayerBarProps) {
  const activeTrack = MELODY_OPTIONS.find((item) => item.id === melody) ?? MELODY_OPTIONS[0];

  return (
    <div
      className="flex flex-col gap-4 rounded-2xl border border-[#D4B8FF]/22 bg-[#23113E]/88 p-4 shadow-[0_18px_40px_rgba(12,4,26,0.42)] backdrop-blur-md md:flex-row md:items-center md:justify-between md:px-6"
      role="region"
      aria-label="Reproductor de música romántica"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#8B5AE3] text-white transition-all duration-200 hover:bg-[#9E70EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6D7FF]"
        >
          {isPlaying ? <Pause className="h-4.5 w-4.5" /> : <Play className="ml-0.5 h-4.5 w-4.5" />}
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-medium text-[#FBF7FF]">
            <Music2 className="h-3.5 w-3.5 shrink-0 text-[#CFAFFF]" />
            <span className="truncate">{activeTrack.label}</span>
          </div>
          <p className="truncate text-xs text-[#CDB5EE]">
            {waitingForGesture && !isPlaying
              ? 'Toca en cualquier parte de la página para escuchar tu canción'
              : activeTrack.description}
          </p>
        </div>
      </div>

      {/* Melody selector segmented control */}
      <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#180B2C]/80 p-1">
        {MELODY_OPTIONS.map((option) => {
          const active = option.id === melody;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectMelody(option.id)}
              className={`cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6D7FF] ${
                active
                  ? 'bg-[#6D3EC7] text-white'
                  : 'text-[#D3BFF2] hover:text-white'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Volume control */}
      <div className="flex items-center gap-2.5 md:w-36 shrink-0">
        <button
          type="button"
          onClick={() => onVolumeChange(volume > 0 ? 0 : 0.42)}
          aria-label={volume > 0 ? 'Silenciar música' : 'Activar sonido'}
          className="cursor-pointer text-[#D3BFF2] transition-colors hover:text-white"
        >
          {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          aria-label="Volumen de la música"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#4A2A7B] accent-[#C6A2FC]"
        />
      </div>
    </div>
  );
}
