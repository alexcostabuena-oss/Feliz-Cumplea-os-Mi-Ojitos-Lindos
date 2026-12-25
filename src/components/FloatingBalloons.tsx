import { useState, type CSSProperties, type MouseEvent } from 'react';

interface BalloonConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  primary: string;
  highlight: string;
  heart: boolean;
}

const BALLOONS: BalloonConfig[] = [
  { id: 1, left: '3%', size: 58, duration: '19s', delay: '-4s', primary: '#7E47D9', highlight: '#CFAFFF', heart: false },
  { id: 2, left: '11%', size: 46, duration: '23s', delay: '-11s', primary: '#A774F0', highlight: '#EDE0FF', heart: true },
  { id: 3, left: '22%', size: 52, duration: '21s', delay: '-2s', primary: '#6330B8', highlight: '#B992FA', heart: false },
  { id: 4, left: '74%', size: 54, duration: '20s', delay: '-8s', primary: '#9A63EC', highlight: '#E5D3FF', heart: true },
  { id: 5, left: '84%', size: 62, duration: '24s', delay: '-15s', primary: '#743AD1', highlight: '#C9A9FF', heart: false },
  { id: 6, left: '92%', size: 44, duration: '18s', delay: '-6s', primary: '#B385F5', highlight: '#F3EAFF', heart: false },
  { id: 7, left: '48%', size: 40, duration: '26s', delay: '-13s', primary: '#8951E0', highlight: '#D8BFFF', heart: true },
];

const STARS = [
  { left: '8%', top: '14%', size: 3, dur: '3.4s', delay: '0s' },
  { left: '19%', top: '26%', size: 2, dur: '4.1s', delay: '0.8s' },
  { left: '31%', top: '9%', size: 3, dur: '3.8s', delay: '1.5s' },
  { left: '46%', top: '18%', size: 2, dur: '4.6s', delay: '0.4s' },
  { left: '58%', top: '11%', size: 3, dur: '3.2s', delay: '2.1s' },
  { left: '69%', top: '22%', size: 2, dur: '4.4s', delay: '1.1s' },
  { left: '82%', top: '13%', size: 3, dur: '3.7s', delay: '0.2s' },
  { left: '91%', top: '29%', size: 2, dur: '4.0s', delay: '1.7s' },
  { left: '14%', top: '54%', size: 2, dur: '4.8s', delay: '1.3s' },
  { left: '88%', top: '62%', size: 3, dur: '3.5s', delay: '0.6s' },
  { left: '42%', top: '72%', size: 2, dur: '4.2s', delay: '2.4s' },
  { left: '64%', top: '81%', size: 2, dur: '3.9s', delay: '1.9s' },
];

export function FloatingBalloons({
  onBalloonPop,
}: {
  onBalloonPop: (xRatio: number, yRatio: number) => void;
}) {
  const [poppedIds, setPoppedIds] = useState<number[]>([]);

  const handlePop = (event: MouseEvent<HTMLButtonElement>, id: number) => {
    const xRatio = event.clientX / Math.max(window.innerWidth, 1);
    const yRatio = event.clientY / Math.max(window.innerHeight, 1);
    setPoppedIds((prev) => [...prev, id]);
    onBalloonPop(xRatio, yRatio);
    // Respawn softly after a moment so the sky stays festive
    window.setTimeout(() => {
      setPoppedIds((prev) => prev.filter((item) => item !== id));
    }, 3800);
  };

  return (
    <div
      aria-hidden="false"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle twinkling stars */}
      {STARS.map((star, index) => (
        <span
          key={index}
          className="animate-soft-twinkle absolute rounded-full bg-[#EFE4FF]"
          style={
            {
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--twinkle-duration': star.dur,
              '--twinkle-delay': star.delay,
              boxShadow: '0 0 8px rgba(235, 220, 255, 0.75)',
            } as CSSProperties
          }
        />
      ))}

      {/* Interactive rising purple balloons */}
      {BALLOONS.map((balloon) => {
        const isPopped = poppedIds.includes(balloon.id);
        return (
          <div
            key={balloon.id}
            className="animate-balloon-rise absolute bottom-0"
            style={
              {
                left: balloon.left,
                '--duration': balloon.duration,
                '--delay': balloon.delay,
              } as CSSProperties
            }
          >
            {!isPopped && (
              <button
                type="button"
                onClick={(e) => handlePop(e, balloon.id)}
                title="Toca el globo"
                aria-label="Reventar globo morado con confeti"
                className="pointer-events-auto group block cursor-pointer border-0 bg-transparent p-1 transition-transform duration-150 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D7FC]"
              >
                <svg
                  width={balloon.size}
                  height={balloon.size * 1.9}
                  viewBox="0 0 60 114"
                  fill="none"
                  className="drop-shadow-[0_12px_20px_rgba(20,8,36,0.45)]"
                >
                  <defs>
                    <radialGradient
                      id={`balloonGrad-${balloon.id}`}
                      cx="34%"
                      cy="28%"
                      r="72%"
                    >
                      <stop offset="0%" stopColor={balloon.highlight} stopOpacity="0.96" />
                      <stop offset="55%" stopColor={balloon.primary} stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#2D1454" stopOpacity="0.9" />
                    </radialGradient>
                  </defs>
                  {/* Delicate curling string */}
                  <path
                    d="M30 61 C36 74, 22 86, 30 98 C34 104, 27 109, 29 114"
                    stroke="rgba(232,216,255,0.48)"
                    strokeWidth="1.2"
                    fill="none"
                  />
                  {/* Balloon knot */}
                  <path
                    d="M27 59 L33 59 L31 64 L29 64 Z"
                    fill={balloon.primary}
                  />
                  {balloon.heart ? (
                    <>
                      <path
                        d="M30 58 C12 46, 5 30, 12 18 C18 8, 28 12, 30 22 C32 12, 42 8, 48 18 C55 30, 48 46, 30 58 Z"
                        fill={`url(#balloonGrad-${balloon.id})`}
                      />
                      <ellipse
                        cx="20"
                        cy="23"
                        rx="4.2"
                        ry="7.5"
                        transform="rotate(-24 20 23)"
                        fill="rgba(255,255,255,0.34)"
                      />
                    </>
                  ) : (
                    <>
                      <ellipse
                        cx="30"
                        cy="32"
                        rx="22"
                        ry="27"
                        fill={`url(#balloonGrad-${balloon.id})`}
                      />
                      <ellipse
                        cx="22"
                        cy="22"
                        rx="4.6"
                        ry="8.5"
                        transform="rotate(-22 22 22)"
                        fill="rgba(255,255,255,0.34)"
                      />
                    </>
                  )}
                </svg>
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
