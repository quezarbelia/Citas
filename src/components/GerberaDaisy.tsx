import React, { useState, useMemo, useEffect } from 'react';

interface GerberaDaisyProps {
  isBloomed?: boolean;
  bloomProgress?: number; // 0 (closed bud) to 1 (full open radiant blossom)
  onTap?: (e?: React.MouseEvent | React.TouchEvent) => void;
  className?: string;
  showStem?: boolean;
  interactiveSparks?: boolean;
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  color: string;
  symbol: string;
  dx: number;
}

const LOVE_WHISPERS = [
  'Te amo ♥',
  'Feliz cumpleaños ✨',
  'Mi niña hermosa 🌸',
  'Siempre juntos ♥',
  'Para ti, mi amor ✨',
];

export const GerberaDaisy: React.FC<GerberaDaisyProps> = ({
  isBloomed = true,
  bloomProgress,
  onTap,
  className = 'w-64 h-64',
  showStem = true,
  interactiveSparks = true,
}) => {
  const baseProgress =
    bloomProgress !== undefined
      ? Math.max(0, Math.min(1, bloomProgress))
      : isBloomed
      ? 1
      : 0.15;

  // Interactive state: tapping makes the flower spin, bloom-pulse, and release floating hearts + whisper
  const [tapCount, setTapCount] = useState(0);
  const [isDancing, setIsDancing] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);
  const [whisperText, setWhisperText] = useState<string | null>(null);
  const [breathPhase, setBreathPhase] = useState(0);

  // Continuous gentle breathing + petal wave animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setBreathPhase((p) => (p + 1) % 360);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  // 16 outer minimalist sculpted petals
  const outerPetals = useMemo(
    () => Array.from({ length: 16 }, (_, i) => (i * 360) / 16),
    []
  );
  // 16 middle blush petals interleaved
  const innerPetals = useMemo(
    () => Array.from({ length: 16 }, (_, i) => (i * 360) / 16 + 11.25),
    []
  );
  // 12 core cream petals
  const collarPetals = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i * 360) / 12 + 15),
    []
  );
  // 12 golden pollen dots
  const pollenDots = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const rad = ((i * 360) / 12) * (Math.PI / 180);
        return {
          id: i,
          cx: Math.cos(rad) * 19,
          cy: Math.sin(rad) * 19,
        };
      }),
    []
  );

  const handleInteraction = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>
  ) => {
    e.stopPropagation();
    const nextTap = tapCount + 1;
    setTapCount(nextTap);
    setSpinAngle((prev) => prev + 45);
    setIsDancing(true);
    setWhisperText(LOVE_WHISPERS[nextTap % LOVE_WHISPERS.length]);

    setTimeout(() => {
      setIsDancing(false);
    }, 700);

    setTimeout(() => {
      setWhisperText(null);
    }, 1800);

    if (interactiveSparks) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clientX =
        'touches' in e && e.touches[0]
          ? e.touches[0].clientX
          : 'clientX' in e
          ? e.clientX
          : rect.left + rect.width / 2;
      const clientY =
        'touches' in e && e.touches[0]
          ? e.touches[0].clientY
          : 'clientY' in e
          ? e.clientY
          : rect.top + rect.height / 2;

      const relX = clientX - rect.left;
      const relY = clientY - rect.top;
      const colors = ['#682832', '#F1B5B8', '#E9C46A', '#6E8B74'];
      const symbols = ['♥', '✨', '🌸', '♥'];

      const burst: FloatingHeart[] = Array.from({ length: 4 }, (_, idx) => ({
        id: Date.now() + Math.random() + idx,
        x: relX + (idx - 1.5) * 16,
        y: relY - 10,
        color: colors[idx % colors.length],
        symbol: symbols[idx % symbols.length],
        dx: (idx - 1.5) * 18,
      }));

      setFloatingHearts((prev) => [...prev.slice(-8), ...burst]);
      setTimeout(() => {
        setFloatingHearts((prev) =>
          prev.filter((h) => !burst.some((b) => b.id === h.id))
        );
      }, 1100);
    }

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate?.([20, 30, 20]);
      } catch {
        // ignore
      }
    }

    onTap?.(e);
  };

  // Breathing scale calculation
  const breathScale = 1 + Math.sin((breathPhase * Math.PI) / 30) * 0.035;
  const activeScale = isDancing ? 1.12 : breathScale;
  const continuousRotation = (breathPhase * 0.25) % 360;

  return (
    <div
      onClick={handleInteraction}
      className={`relative flex items-center justify-center cursor-pointer select-none touch-manipulation group ${className}`}
      title="Toca la Gerbera para verla florecer y girar"
    >
      {/* Floating Romantic Whisper Pill on Tap */}
      {whisperText && (
        <div
          key={`whisper-${tapCount}`}
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 px-3 py-1 rounded-full bg-[var(--theme-primary)] text-[#FFFDF9] text-[11px] font-bold shadow-lg border border-[#E9C46A] whitespace-nowrap animate-bounce pointer-events-none"
        >
          {whisperText}
        </div>
      )}

      {/* Floating Hearts & Sparkles on Tap */}
      {floatingHearts.map((h) => (
        <span
          key={h.id}
          className="absolute pointer-events-none z-30 font-bold text-sm transition-all duration-1000 ease-out animate-ping"
          style={{
            left: h.x,
            top: h.y - 24,
            color: h.color,
            transform: `translateX(${h.dx}px)`,
          }}
        >
          {h.symbol}
        </span>
      ))}

      {/* Soft Clay Pulsing Aura Behind the Flower */}
      <div
        className="absolute rounded-full pointer-events-none transition-all duration-700 -z-10"
        style={{
          width: isDancing ? '88%' : '74%',
          height: isDancing ? '88%' : '74%',
          background:
            'radial-gradient(circle, var(--theme-secondary, #F1B5B8) 0%, var(--theme-surface, #F7EAE4) 60%, transparent 78%)',
          filter: 'blur(12px)',
          opacity: isDancing ? 0.95 : 0.65,
          transform: `scale(${activeScale})`,
        }}
      />

      {/* Expanding Ripple Ring on Tap */}
      <div
        key={`ring-${tapCount}`}
        className="absolute rounded-full pointer-events-none border-2 border-[var(--theme-primary)]/40 -z-10 animate-aura-ring"
        style={{
          width: '72%',
          height: '72%',
        }}
      />

      {/* Minimalist Botanical Gerbera SVG */}
      <svg
        viewBox="0 0 280 310"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-md transition-transform duration-500 ease-out"
        style={{
          transform: `scale(${activeScale})`,
        }}
      >
        {/* 1. MINIMALIST SAGE STEM & LEAVES */}
        {showStem && (
          <g className="animate-stem-sway">
            {/* Clean arched stem */}
            <path
              d="M140 135 C139 190 142 242 140 296"
              stroke="var(--theme-accent-dark, #48634E)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M138.5 140 C137.5 190 140.5 242 138.5 294"
              stroke="#B2CBB3"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Left Minimalist Leaf */}
            <g
              style={{
                transformOrigin: '139px 224px',
                transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transform: `scale(${baseProgress}) rotate(${
                  isDancing ? -8 : Math.sin(breathPhase * 0.1) * 3
                }deg)`,
              }}
            >
              <path
                d="M139 224 C108 218 80 194 74 166 C104 168 128 192 139 224 Z"
                fill="var(--theme-accent, #6E8B74)"
                stroke="var(--theme-accent-dark, #48634E)"
                strokeWidth="1.5"
              />
              <path
                d="M136 221 C116 206 98 190 82 174"
                stroke="#FAF5EC"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.75"
              />
            </g>

            {/* Right Minimalist Leaf */}
            <g
              style={{
                transformOrigin: '141px 242px',
                transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transform: `scale(${baseProgress}) rotate(${
                  isDancing ? 8 : -Math.sin(breathPhase * 0.1) * 3
                }deg)`,
              }}
            >
              <path
                d="M141 242 C172 236 200 212 206 184 C176 186 152 210 141 242 Z"
                fill="var(--theme-accent-dark, #48634E)"
                stroke="#2F4433"
                strokeWidth="1.5"
              />
              <path
                d="M144 239 C164 224 182 208 198 192"
                stroke="#FAF5EC"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.75"
              />
            </g>
          </g>
        )}

        {/* 2. MINIMALIST BLOSSOM HEAD (Centered at 140, 126) */}
        <g transform="translate(140, 126)">
          {/* LAYER 1: OUTER SCULPTED PETALS (Rotates smoothly + reacts to taps) */}
          <g
            style={{
              transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
              transform: `rotate(${spinAngle + continuousRotation}deg) scale(${
                0.25 + baseProgress * 0.75
              })`,
            }}
          >
            {outerPetals.map((angle, i) => {
              const individualPulse =
                1 + Math.sin((breathPhase + i * 15) * 0.12) * 0.03;
              return (
                <g
                  key={`outer-${angle}`}
                  transform={`rotate(${angle}) scale(1, ${individualPulse})`}
                >
                  <path
                    d="M 0 -14 C -11.5 -36 -13.5 -76 0 -88 C 13.5 -76 11.5 -36 0 -14 Z"
                    fill="var(--theme-primary, #682832)"
                    stroke="#FAF5EC"
                    strokeWidth="1.3"
                  />
                </g>
              );
            })}
          </g>

          {/* LAYER 2: MIDDLE BLUSH PETALS (Counter-rotates on tap for dynamic parallax bloom) */}
          <g
            style={{
              transition: 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
              transform: `rotate(${
                -spinAngle * 0.65 - continuousRotation * 0.8
              }deg) scale(${0.3 + baseProgress * 0.7})`,
            }}
          >
            {innerPetals.map((angle, i) => {
              const individualPulse =
                1 + Math.cos((breathPhase + i * 18) * 0.12) * 0.035;
              return (
                <g
                  key={`inner-${angle}`}
                  transform={`rotate(${angle}) scale(1, ${individualPulse})`}
                >
                  <path
                    d="M 0 -12 C -9.5 -30 -10.5 -63 0 -73 C 10.5 -63 9.5 -30 0 -12 Z"
                    fill="var(--theme-secondary, #F1B5B8)"
                    stroke="var(--theme-primary, #682832)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 0 -22 L 0 -55"
                    stroke="var(--theme-primary, #682832)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.38"
                  />
                </g>
              );
            })}
          </g>

          {/* LAYER 3: INNER CREAM COLLAR PETALS */}
          <g
            style={{
              transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
              transform: `rotate(${
                spinAngle * 1.2 + continuousRotation * 1.2
              }deg) scale(${
                (0.35 + baseProgress * 0.65) * (isDancing ? 1.08 : 1)
              })`,
            }}
          >
            {collarPetals.map((angle) => (
              <g key={`collar-${angle}`} transform={`rotate(${angle})`}>
                <path
                  d="M 0 -8 C -6 -20 -6.5 -39 0 -46 C 6.5 -39 6 -20 0 -8 Z"
                  fill="var(--theme-surface, #F7EAE4)"
                  stroke="var(--theme-primary, #682832)"
                  strokeWidth="1.1"
                />
              </g>
            ))}
          </g>

          {/* LAYER 4: CENTER DISC (Minimalist Ceramic Sunburst Core) */}
          <g
            style={{
              transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
              transform: `scale(${
                (0.45 + baseProgress * 0.55) * (isDancing ? 1.14 : 1)
              })`,
            }}
          >
            {/* Outer warm gold ring */}
            <circle
              cx="0"
              cy="0"
              r="24"
              fill="#E9C46A"
              stroke="var(--theme-primary, #682832)"
              strokeWidth="2"
            />

            {/* Deep cocoa burgundy center button */}
            <circle
              cx="0"
              cy="0"
              r="14.5"
              fill="var(--theme-primary, #682832)"
            />

            {/* Rotating pollen crown dots */}
            <g transform={`rotate(${-continuousRotation * 2})`}>
              {pollenDots.map((dot) => (
                <circle
                  key={dot.id}
                  cx={dot.cx}
                  cy={dot.cy}
                  r="2.2"
                  fill="#FFFDF9"
                />
              ))}
            </g>

            {/* Inner warm cream heart / core */}
            <circle cx="0" cy="0" r="5.2" fill="#F7EAE4" />
          </g>
        </g>
      </svg>
    </div>
  );
};
