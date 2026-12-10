import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Lock,
  Unlock,
  ArrowLeft,
  Palette,
  Gift,
  Sparkles,
  Clock,
  Heart,
  CalendarHeart,
  ArrowRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Download,
  Volume2,
  FlaskConical,
  PartyPopper,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CoupleConfig, AppRouteId } from '../types';
import {
  RoseFlower,
  DaisyFlower,
  ScallopDivider,
  SquiggleWave,
} from '../components/FloralIcons';
import { GerberaDaisy } from '../components/GerberaDaisy';
import { getDec10UnlockDate } from '../data/storyData';

interface Cita10DiciembrePageProps {
  coupleConfig: CoupleConfig;
  onBackToHero: () => void;
  onOpenColorPalette: () => void;
  onNavigateDay: (route: Exclude<AppRouteId, 'hero'>) => void;
}

const DECEMBER_DAYS_NAV: {
  routeId: 'dec-10' | 'dec-11' | 'dec-12' | 'dec-13';
  shortDay: string;
  label: string;
  emoji: string;
}[] = [
  { routeId: 'dec-10', shortDay: 'Jue 10', label: 'Cumple', emoji: '🎂' },
  { routeId: 'dec-11', shortDay: 'Vie 11', label: 'Masaje', emoji: '🌸' },
  { routeId: 'dec-12', shortDay: 'Sáb 12', label: 'Manicure', emoji: '💅' },
  { routeId: 'dec-13', shortDay: 'Dom 13', label: 'Jacuzzi', emoji: '🛁' },
];

const BIRTHDAY_COVER_SRC = '/cover-cumple-21.jpg';
const BIRTHDAY_COVER_FALLBACK =
  'https://lh3.googleusercontent.com/d/1yU7Jd3xOjKkpcCSPuOI_qK32vA9YmHWe';
const BIRTHDAY_AUDIO_SRC = '/cancion-cumple-21.wav';

export const Cita10DiciembrePage: React.FC<Cita10DiciembrePageProps> = ({
  coupleConfig,
  onBackToHero,
  onOpenColorPalette,
  onNavigateDay,
}) => {
  const [isTimeUnlocked, setIsTimeUnlocked] = useState<boolean>(() => {
    return Date.now() >= getDec10UnlockDate().getTime();
  });

  // Test button state so user can preview the 12:00 reveal anytime
  const [testPreviewUnlocked, setTestPreviewUnlocked] = useState<boolean>(false);

  const isUnlocked = isTimeUnlocked || testPreviewUnlocked;

  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  // Audio player states
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [coverSrc, setCoverSrc] = useState(BIRTHDAY_COVER_SRC);

  const confettiFiredRef = useRef(false);

  // Floating celebratory particles for the unlocked Birthday 21 view
  const floatingElements = useMemo(
    () => [
      { id: 1, emoji: '💗', left: '6%', delay: 0, dur: 5.5, size: 'text-xl' },
      { id: 2, emoji: '✨', left: '16%', delay: 1.1, dur: 4.8, size: 'text-lg' },
      { id: 3, emoji: '🎈', left: '26%', delay: 0.6, dur: 6.2, size: 'text-2xl' },
      { id: 4, emoji: '🌸', left: '42%', delay: 1.9, dur: 5.8, size: 'text-lg' },
      { id: 5, emoji: '💗', left: '60%', delay: 0.3, dur: 5.2, size: 'text-xl' },
      { id: 6, emoji: '🎈', left: '74%', delay: 1.4, dur: 6.4, size: 'text-2xl' },
      { id: 7, emoji: '✨', left: '84%', delay: 0.8, dur: 4.6, size: 'text-lg' },
      { id: 8, emoji: '🎂', left: '92%', delay: 2.1, dur: 5.9, size: 'text-xl' },
    ],
    []
  );

  // Multi-cannon fireworks confetti celebration
  const fireBirthdayFireworks = () => {
    const colors = ['#682832', '#F1B5B8', '#E9C46A', '#FF6B9D', '#FFFDF9'];
    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.55 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 65,
        origin: { x: 0.05, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 65,
        origin: { x: 0.95, y: 0.65 },
        colors,
      });
    }, 260);
    setTimeout(() => {
      confetti({
        particleCount: 65,
        spread: 110,
        origin: { y: 0.35 },
        colors,
      });
    }, 620);
  };

  // Countdown tick
  useEffect(() => {
    const targetTime = getDec10UnlockDate().getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        setIsTimeUnlocked(true);
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });

        if (!confettiFiredRef.current) {
          confettiFiredRef.current = true;
          fireBirthdayFireworks();
        }
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  // Pause audio if user toggles back to locked countdown in test mode
  useEffect(() => {
    if (!isUnlocked && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [isUnlocked]);

  const handleToggleTestMode = () => {
    const next = !testPreviewUnlocked;
    setTestPreviewUnlocked(next);
    if (next) {
      fireBirthdayFireworks();
    }
  };

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          confetti({
            particleCount: 35,
            spread: 65,
            origin: { y: 0.7 },
            colors: ['#F1B5B8', '#E9C46A', '#FF6B9D', '#682832'],
          });
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = pct * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (secs: number) => {
    if (!secs || Number.isNaN(secs)) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="min-h-screen bg-nectar-grid flex flex-col justify-between transition-opacity duration-500 overflow-x-hidden">
      {/* 1. STICKY SCALLOPED TOP NAVIGATION BAR */}
      <div className="sticky top-0 z-40">
        <header className="backdrop-blur-md bg-[var(--theme-surface)]/95 px-3.5 sm:px-8 py-2.5 pt-safe transition-all">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <button
                onClick={onBackToHero}
                className="w-9 h-9 rounded-full bg-[#FFFDF9] flex items-center justify-center border-2 border-[var(--theme-primary)] text-[var(--theme-primary)] shadow-2xs hover:scale-105 active:scale-95 transition cursor-pointer touch-manipulation"
                title="Volver al calendario principal"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="leading-tight">
                <span className="font-serif text-xs sm:text-base font-bold text-[#2E1A1E] tracking-tight block">
                  Jueves 10 de Diciembre
                </span>
                <span className="text-[9.5px] sm:text-[10.5px] text-[var(--theme-primary)] uppercase tracking-widest block font-bold">
                  🎂 Feliz cumpleaños💗 • 21
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* TEST BUTTON TO PREVIEW THE 12:00 UNLOCKED REVEAL */}
              {!isTimeUnlocked && (
                <button
                  type="button"
                  onClick={handleToggleTestMode}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 border-2 shadow-xs transition active:scale-95 cursor-pointer touch-manipulation ${
                    testPreviewUnlocked
                      ? 'bg-[#E9C46A] text-[#2E1A1E] border-[var(--theme-primary)]'
                      : 'bg-[#FFFDF9] text-[var(--theme-primary)] border-[var(--theme-primary)] hover:bg-[var(--theme-surface)]'
                  }`}
                  title="Botón de prueba para ver la vista liberada de las 12:00"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>
                    {testPreviewUnlocked ? 'Ver contador' : 'Probar 12:00'}
                  </span>
                </button>
              )}

              <button
                onClick={onOpenColorPalette}
                className="w-9 h-9 rounded-full bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center transition shadow-xs active:scale-90 cursor-pointer touch-manipulation"
                title="Personalizar Paleta de Colores"
              >
                <Palette className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Day-by-Day Switcher Strip (10, 11, 12, 13) */}
          <div className="max-w-5xl mx-auto mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {DECEMBER_DAYS_NAV.map((item) => {
              const isCurrent = item.routeId === 'dec-10';
              return (
                <button
                  key={item.routeId}
                  type="button"
                  onClick={() => onNavigateDay(item.routeId)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition flex items-center gap-1.5 cursor-pointer border ${
                    isCurrent
                      ? 'bg-[var(--theme-primary)] text-[#FFFDF9] border-[var(--theme-primary)] shadow-2xs'
                      : 'bg-[#FFFDF9] text-[#2E1A1E] border-[#E6D7C8] hover:border-[var(--theme-secondary)]'
                  }`}
                >
                  <span>{item.emoji}</span>
                  <span>
                    {item.shortDay} • {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </header>
        <ScallopDivider
          className="w-full h-3 -mt-px"
          fill="var(--theme-surface, #F7EAE4)"
        />
      </div>

      {/* 2. MAIN ANIMATED STAGE: LOCKED COUNTDOWN vs UNLOCKED BIRTHDAY 21 REVEAL */}
      <main className="w-full max-w-2xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-8 pb-20 pb-safe relative z-20 flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            /* ============================================================= */
            /* LOCKED STATE: COUNTDOWN TO 12:00 EN PUNTO                     */
            /* ============================================================= */
            <motion.div
              key="locked-countdown-card"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative rounded-[2.2rem] bg-[#FFFDF9] border-2 border-[var(--theme-primary)] shadow-2xl overflow-hidden"
            >
              {/* Top Deep Burgundy Editorial Header */}
              <div className="bg-[var(--theme-primary)] text-[#FFFDF9] p-6 sm:p-9 text-center relative">
                <div className="absolute top-4 left-4 opacity-90 pointer-events-none">
                  <DaisyFlower className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <div className="absolute top-4 right-4 opacity-90 pointer-events-none">
                  <RoseFlower className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>

                {/* Perforated Cutouts */}
                <div className="w-7 h-7 rounded-full bg-[var(--theme-bg)] border-2 border-[var(--theme-primary)] absolute -bottom-3.5 -left-3.5 z-20" />
                <div className="w-7 h-7 rounded-full bg-[var(--theme-bg)] border-2 border-[var(--theme-primary)] absolute -bottom-3.5 -right-3.5 z-20" />

                <div className="w-24 h-28 rounded-t-full rounded-b-2xl bg-[#FAF5EC] border-2 border-[#E9C46A] mx-auto flex items-center justify-center mb-3 shadow-md">
                  <GerberaDaisy
                    showStem={false}
                    className="w-20 h-20"
                    interactiveSparks={true}
                  />
                </div>

                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] uppercase tracking-widest font-bold bg-[#E9C46A] text-[#2E1A1E] shadow-2xs">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Cuenta Regresiva • 10 de Diciembre</span>
                </span>

                <h1 className="font-serif text-2xl sm:text-4xl font-bold mt-3 text-[#FFFDF9]">
                  Falta muy poquito para tu cumpleaños
                </h1>

                <SquiggleWave
                  className="w-24 h-3 mx-auto mt-2 text-[#E9C46A]"
                  color="#E9C46A"
                />
              </div>

              {/* Perforated Divider */}
              <div className="border-b-2 border-dashed border-[var(--theme-primary)]/30 bg-[#FAF5EC] px-6 py-2.5 flex items-center justify-between text-[11px] font-bold text-[var(--theme-primary)]">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>LIBERACIÓN: 12:00 EN PUNTO</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-[#F7EAE4] text-[var(--theme-primary)] border border-[var(--theme-secondary)]">
                  Bloqueado 🔒
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-6 text-center">
                {/* Pulsing Lock Emblem */}
                <div className="relative w-16 h-16 mx-auto rounded-full bg-[var(--theme-surface)] border-2 border-[var(--theme-primary)] flex items-center justify-center shadow-md">
                  <Lock className="w-7 h-7 text-[var(--theme-primary)] animate-pulse" />
                  <div className="absolute inset-0 rounded-full border-2 border-[var(--theme-primary)] animate-ping opacity-30" />
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2E1A1E]">
                    Esta sorpresa se libera cuando sean las 12:00
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                    El candado se abrirá automáticamente en punto de las{' '}
                    <strong className="text-[var(--theme-primary)]">
                      12:00 del 10 de diciembre
                    </strong>
                    . ¡Quédate cerquita cuando llegue a cero!
                  </p>
                </div>

                {/* Big Editorial Countdown Tiles */}
                <div className="grid grid-cols-4 gap-2 sm:gap-3.5 max-w-md mx-auto pt-1">
                  {[
                    { label: 'Días', value: timeLeft.days },
                    { label: 'Horas', value: timeLeft.hours },
                    { label: 'Mins', value: timeLeft.minutes },
                    { label: 'Segs', value: timeLeft.seconds },
                  ].map((unit) => (
                    <motion.div
                      key={unit.label}
                      whileHover={{ y: -3, scale: 1.03 }}
                      className="rounded-2xl bg-[#FAF5EC] border-2 border-[var(--theme-secondary)] p-3 sm:p-4 shadow-xs flex flex-col items-center justify-center"
                    >
                      <span className="font-serif text-2xl sm:text-4xl font-bold text-[var(--theme-primary)] leading-none tabular-nums">
                        {unit.value}
                      </span>
                      <span className="text-[9.5px] sm:text-[10.5px] uppercase tracking-widest font-bold text-stone-500 mt-1.5">
                        {unit.label}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Preview Test CTA inside the card */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleToggleTestMode}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF5EC] hover:bg-[var(--theme-surface)] text-[var(--theme-primary)] border border-dashed border-[var(--theme-primary)] text-xs font-bold transition active:scale-95 cursor-pointer"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>Botón de prueba: Simular las 12:00 ✨</span>
                  </button>
                </div>

                {/* Quick Link to Day 1 (Viernes 11) & Calendar */}
                <div className="pt-4 border-t border-[#E6D7C8] flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onBackToHero}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#FAF5EC] border border-[#E6D7C8] text-[#2E1A1E] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[var(--theme-surface)] transition cursor-pointer"
                  >
                    <CalendarHeart className="w-4 h-4 text-[var(--theme-primary)]" />
                    <span>Volver al Calendario</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigateDay('dec-11')}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] text-xs font-bold shadow-md hover:opacity-95 transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Ver Viernes 11: Masaje 4:00 PM</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ============================================================= */
            /* UNLOCKED STATE (12:00 EN PUNTO):                              */
            /* CARTEL "Feliz cumpleaños💗" + 21 EN GRANDE + PORTADA + CANCIÓN */
            /* ============================================================= */
            <motion.div
              key="unlocked-birthday-21"
              initial={{ opacity: 0, scale: 0.85, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', stiffness: 130, damping: 16 }}
              className="relative rounded-[2.4rem] bg-[#FFFDF9] border-2 border-[var(--theme-primary)] shadow-2xl overflow-hidden"
            >
              {/* Floating Animated Balloons, Hearts & Sparkles Background Layer */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
                {floatingElements.map((item) => (
                  <motion.span
                    key={item.id}
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{
                      y: ['105%', '-15%'],
                      x: [0, 14, -14, 0],
                      opacity: [0, 0.85, 0.85, 0],
                    }}
                    transition={{
                      duration: item.dur,
                      delay: item.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`absolute ${item.size} select-none`}
                    style={{ left: item.left }}
                  >
                    {item.emoji}
                  </motion.span>
                ))}
              </div>

              {/* TOP CELEBRATORY HEADER: HANGING CARTEL "Feliz cumpleaños💗" + GIANT "21" */}
              <div className="relative bg-gradient-to-b from-[var(--theme-primary)] via-[#7A2334] to-[var(--theme-primary)] text-[#FFFDF9] px-5 pt-7 pb-10 sm:px-10 sm:pt-9 sm:pb-12 text-center overflow-hidden">
                {/* Ambient Golden Sunburst Glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.18, 1],
                    opacity: [0.35, 0.65, 0.35],
                    rotate: [0, 20, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(233,196,106,0.45) 0%, rgba(241,181,184,0.22) 45%, transparent 72%)',
                    filter: 'blur(18px)',
                  }}
                />

                {/* Top Festive Pennant Flags / Bunting Garland */}
                <div className="absolute top-0 left-0 right-0 flex justify-between px-4 opacity-90 pointer-events-none">
                  {['#E9C46A', '#F1B5B8', '#FFFDF9', '#E9C46A', '#F1B5B8', '#FFFDF9', '#E9C46A'].map(
                    (flagColor, idx) => (
                      <motion.div
                        key={idx}
                        animate={{ rotate: [-4, 4, -4] }}
                        transition={{
                          duration: 2.6 + idx * 0.15,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{
                          width: 0,
                          height: 0,
                          borderLeft: '14px solid transparent',
                          borderRight: '14px solid transparent',
                          borderTop: `22px solid ${flagColor}`,
                          transformOrigin: 'top center',
                        }}
                      />
                    )
                  )}
                </div>

                {/* Test Preview Mode Pill (if viewing early via test button) */}
                {testPreviewUnlocked && !isTimeUnlocked && (
                  <div className="relative z-20 mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 backdrop-blur-xs border border-[#E9C46A]/60 text-[10.5px] font-bold text-[#E9C46A]">
                    <FlaskConical className="w-3 h-3" />
                    <span>Vista previa de prueba (se libera a las 12:00)</span>
                  </div>
                )}

                {/* 1. CARTEL DE "Feliz cumpleaños💗" */}
                <motion.div
                  initial={{ y: -35, opacity: 0, rotate: -3 }}
                  animate={{
                    y: 0,
                    opacity: 1,
                    rotate: [-1.4, 1.4, -1.4],
                  }}
                  transition={{
                    y: { type: 'spring', stiffness: 150, damping: 14 },
                    opacity: { duration: 0.4 },
                    rotate: {
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                  }}
                  className="relative z-20 mx-auto max-w-md mt-2"
                >
                  <div className="relative inline-block w-full px-6 py-4 sm:px-8 sm:py-5 rounded-[1.8rem] bg-[#FAF5EC] text-[var(--theme-primary)] border-4 border-[#E9C46A] shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
                    {/* Corner decorative pins */}
                    <span className="absolute top-2.5 left-3 w-2.5 h-2.5 rounded-full bg-[#E9C46A] border border-[var(--theme-primary)]" />
                    <span className="absolute top-2.5 right-3 w-2.5 h-2.5 rounded-full bg-[#E9C46A] border border-[var(--theme-primary)]" />

                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-[#E9C46A] animate-pulse" />
                      <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[var(--theme-primary)]/80">
                        10 de Diciembre
                      </span>
                      <Sparkles className="w-4 h-4 text-[#E9C46A] animate-pulse" />
                    </div>

                    <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--theme-primary)] drop-shadow-2xs">
                      Feliz cumpleaños💗
                    </h1>
                  </div>
                </motion.div>

                {/* 2. UN 21 EN GRANDE CON MUCHAS ANIMACIONES (Toca para lanzar confeti) */}
                <div className="relative z-20 mt-6 sm:mt-8 flex flex-col items-center justify-center">
                  <motion.button
                    type="button"
                    onClick={fireBirthdayFireworks}
                    initial={{ scale: 0.2, opacity: 0, rotate: -14 }}
                    animate={{
                      scale: [1, 1.06, 1],
                      opacity: 1,
                      rotate: [0, -2, 2, 0],
                    }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{
                      scale: {
                        duration: 3.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      rotate: {
                        duration: 5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      opacity: { duration: 0.6 },
                    }}
                    className="relative cursor-pointer select-none focus:outline-none group"
                    title="¡Toca el 21 para lanzar más confeti!"
                  >
                    {/* Orbiting Sparkles around the Giant 21 */}
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="absolute -inset-6 rounded-full border-2 border-dashed border-[#E9C46A]/45 pointer-events-none"
                    />
                    <motion.span
                      animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-3 -left-6 text-2xl sm:text-3xl pointer-events-none"
                    >
                      ✨
                    </motion.span>
                    <motion.span
                      animate={{ scale: [1.2, 0.8, 1.2], opacity: [1, 0.6, 1] }}
                      transition={{ duration: 2.3, repeat: Infinity }}
                      className="absolute -top-2 -right-7 text-2xl sm:text-3xl pointer-events-none"
                    >
                      💗
                    </motion.span>
                    <motion.span
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="absolute -bottom-2 -right-6 text-xl sm:text-2xl pointer-events-none"
                    >
                      🎉
                    </motion.span>
                    <motion.span
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 2.8, repeat: Infinity }}
                      className="absolute -bottom-2 -left-6 text-xl sm:text-2xl pointer-events-none"
                    >
                      🌸
                    </motion.span>

                    {/* Giant Sculptural 21 */}
                    <span
                      className="block font-serif font-black text-[7.5rem] sm:text-[9.5rem] leading-none tracking-tighter bg-gradient-to-tr from-[#E9C46A] via-[#FFF6D6] to-[#F1B5B8] bg-clip-text text-transparent animate-gold-shimmer drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
                      style={{
                        WebkitTextStroke: '2px rgba(255, 253, 249, 0.5)',
                      }}
                    >
                      21
                    </span>
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={fireBirthdayFireworks}
                    whileTap={{ scale: 0.94 }}
                    className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFDF9]/15 hover:bg-[#FFFDF9]/25 border border-[#FFFDF9]/30 text-[11px] font-bold text-[#F7EAE4] cursor-pointer transition"
                  >
                    <PartyPopper className="w-3.5 h-3.5 text-[#E9C46A]" />
                    <span>Toca el 21 para celebrar ✨</span>
                  </motion.button>
                </div>

                {/* Perforated Ticket Cutouts */}
                <div className="w-7 h-7 rounded-full bg-[var(--theme-bg)] border-2 border-[var(--theme-primary)] absolute -bottom-3.5 -left-3.5 z-20" />
                <div className="w-7 h-7 rounded-full bg-[var(--theme-bg)] border-2 border-[var(--theme-primary)] absolute -bottom-3.5 -right-3.5 z-20" />
              </div>

              {/* 3. PORTADA + REPRODUCTOR ANIMADO DE TU CANCIÓN */}
              <div className="relative z-20 p-6 sm:p-8 space-y-6 bg-[#FFFDF9]">
                {/* Cover Artwork with Animated Vinyl Record behind it */}
                <motion.div
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.55 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative flex items-center justify-center my-2">
                    {/* Animated Spinning Vinyl Record peeking from the right */}
                    <motion.div
                      animate={{
                        x: isPlaying ? 46 : 22,
                      }}
                      transition={{ type: 'spring', stiffness: 110, damping: 16 }}
                      className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-gradient-to-tr from-[#1B1114] via-[#3A2229] to-[#120A0C] border-4 border-[#E9C46A]/60 shadow-xl flex items-center justify-center"
                    >
                      <div
                        className={`w-full h-full rounded-full flex items-center justify-center ${
                          isPlaying ? 'animate-vinyl-spin' : ''
                        }`}
                      >
                        {/* Vinyl Grooves */}
                        <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-white/10 flex items-center justify-center">
                          <div className="w-28 h-28 sm:w-34 sm:h-34 rounded-full border border-white/10 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-[var(--theme-primary)] border-2 border-[#E9C46A] flex items-center justify-center text-[#E9C46A] font-serif font-bold text-lg">
                              21
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Main Cover Image Card */}
                    <motion.div
                      animate={
                        isPlaying
                          ? { scale: [1, 1.025, 1] }
                          : { scale: 1 }
                      }
                      transition={{
                        duration: 2.2,
                        repeat: isPlaying ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                      onClick={handleTogglePlay}
                      className="relative z-10 w-52 h-52 sm:w-60 sm:h-60 rounded-[2rem] overflow-hidden border-4 border-[var(--theme-primary)] shadow-2xl cursor-pointer bg-[#FAF5EC] group"
                    >
                      <img
                        src={coverSrc}
                        alt="Portada Feliz Cumpleaños 21"
                        onError={() => {
                          if (coverSrc !== BIRTHDAY_COVER_FALLBACK) {
                            setCoverSrc(BIRTHDAY_COVER_FALLBACK);
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Subtle Play Overlay Pill */}
                      <div className="absolute bottom-3 right-3 w-11 h-11 rounded-full bg-[var(--theme-primary)]/90 text-[#FFFDF9] border-2 border-[#E9C46A] shadow-lg flex items-center justify-center group-hover:scale-110 transition">
                        {isPlaying ? (
                          <Pause className="w-5 h-5 fill-current" />
                        ) : (
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        )}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Animated Music Player Card */}
                <motion.div
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.55 }}
                  className="rounded-3xl bg-[#FAF5EC] border-2 border-[var(--theme-secondary)] p-4 sm:p-5 shadow-md space-y-4"
                >
                  {/* Song Title + Animated Soundwave Equalizer */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-2xl bg-[var(--theme-primary)] text-[#E9C46A] flex items-center justify-center shrink-0 shadow-xs">
                        <Volume2 className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                          Tu Canción de Cumpleaños
                        </span>
                        <h3 className="font-serif font-bold text-base sm:text-lg text-[#2E1A1E] truncate">
                          Feliz cumpleaños💗 • 21
                        </h3>
                      </div>
                    </div>

                    {/* Dancing Audio Equalizer Bars + Heart Button */}
                    <div className="flex items-center gap-2.5 shrink-0">
                      <div className="flex items-end gap-1 h-5">
                        {[0.5, 1, 0.7, 0.9, 0.6].map((h, i) => (
                          <motion.span
                            key={i}
                            animate={
                              isPlaying
                                ? {
                                    height: [
                                      `${Math.round(h * 7)}px`,
                                      `${Math.round(h * 20)}px`,
                                      `${Math.round(h * 9)}px`,
                                    ],
                                  }
                                : { height: '5px' }
                            }
                            transition={{
                              duration: 0.55 + i * 0.1,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="w-1 rounded-full bg-[var(--theme-primary)]"
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setIsFavorite((f) => !f);
                          confetti({
                            particleCount: 24,
                            spread: 55,
                            origin: { y: 0.7 },
                            colors: ['#FF6B9D', '#682832', '#F1B5B8'],
                          });
                        }}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition active:scale-90 cursor-pointer ${
                          isFavorite
                            ? 'bg-[var(--theme-primary)] text-[#F1B5B8] border-[var(--theme-primary)]'
                            : 'bg-white text-stone-400 border-[#E6D7C8] hover:text-[var(--theme-primary)]'
                        }`}
                        title="Me encanta"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isFavorite ? 'fill-current' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Hidden HTML5 Audio Element */}
                  <audio
                    ref={audioRef}
                    src={BIRTHDAY_AUDIO_SRC}
                    preload="metadata"
                    onTimeUpdate={() => {
                      if (audioRef.current) {
                        setCurrentTime(audioRef.current.currentTime);
                      }
                    }}
                    onLoadedMetadata={() => {
                      if (audioRef.current && audioRef.current.duration) {
                        setDuration(audioRef.current.duration);
                      }
                    }}
                    onEnded={() => setIsPlaying(false)}
                  />

                  {/* Seekable Progress Bar */}
                  <div className="space-y-1">
                    <div
                      onClick={handleSeek}
                      className="w-full py-2 cursor-pointer touch-manipulation"
                      title="Adelantar / Retroceder"
                    >
                      <div className="w-full h-2.5 bg-[#E6D7C8] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-150"
                          style={{
                            width: `${progressPercent}%`,
                            background:
                              'linear-gradient(to right, var(--theme-secondary, #F1B5B8), var(--theme-primary, #682832))',
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 font-semibold">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Playback Controls */}
                  <div className="flex items-center justify-center gap-6">
                    <button
                      type="button"
                      onClick={() => {
                        if (audioRef.current) {
                          audioRef.current.currentTime = 0;
                        }
                        setCurrentTime(0);
                      }}
                      className="p-2 text-stone-500 hover:text-[var(--theme-primary)] transition active:scale-90 cursor-pointer"
                      title="Reiniciar canción"
                    >
                      <SkipBack className="w-5 h-5" />
                    </button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.07 }}
                      whileTap={{ scale: 0.93 }}
                      onClick={handleTogglePlay}
                      className="relative w-14 h-14 rounded-full bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shadow-lg border-2 border-[#E9C46A] cursor-pointer"
                      title={isPlaying ? 'Pausar' : 'Reproducir canción'}
                    >
                      {isPlaying && (
                        <span className="absolute inset-0 rounded-full border-2 border-[#E9C46A] animate-ping opacity-40" />
                      )}
                      {isPlaying ? (
                        <Pause className="w-6 h-6 fill-current" />
                      ) : (
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      )}
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => {
                        if (audioRef.current && duration) {
                          const next = Math.min(duration, currentTime + 15);
                          audioRef.current.currentTime = next;
                          setCurrentTime(next);
                        }
                      }}
                      className="p-2 text-stone-500 hover:text-[var(--theme-primary)] transition active:scale-90 cursor-pointer"
                      title="Adelantar 15s"
                    >
                      <SkipForward className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Download Song Button */}
                  <div className="pt-2 border-t border-[#E6D7C8]">
                    <a
                      href={BIRTHDAY_AUDIO_SRC}
                      download="Feliz_Cumpleanos_21.wav"
                      className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-[var(--theme-primary)] border border-[var(--theme-secondary)] text-xs font-bold flex items-center justify-center gap-2 transition shadow-2xs"
                    >
                      <Download className="w-4 h-4" />
                      <span>Descargar tu canción de cumpleaños</span>
                    </a>
                  </div>
                </motion.div>

                {/* Navigation Footer */}
                <div className="pt-2 border-t border-[#E6D7C8] flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onBackToHero}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#FAF5EC] border border-[#E6D7C8] text-[#2E1A1E] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[var(--theme-surface)] transition cursor-pointer"
                  >
                    <CalendarHeart className="w-4 h-4 text-[var(--theme-primary)]" />
                    <span>Volver al Calendario</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigateDay('dec-11')}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] text-xs font-bold shadow-md hover:opacity-95 transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Ver Viernes 11: Masaje 4:00 PM</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. EDITORIAL SCALLOPED FOOTER */}
      <footer className="w-full bg-[var(--theme-primary)] text-[#FFFDF9] mt-6">
        <ScallopDivider
          className="w-full h-3.5 sm:h-4"
          fill="var(--theme-bg, #FAF5EC)"
        />
        <div className="max-w-6xl mx-auto px-4 py-5 text-center space-y-1">
          <div className="flex items-center justify-center gap-3">
            <SquiggleWave
              className="w-14 h-2.5 text-[#F1B5B8]"
              color="#F1B5B8"
            />
            <p className="font-script text-2xl sm:text-3xl text-[#F7EAE4]">
              Feliz cumpleaños💗
            </p>
            <SquiggleWave
              className="w-14 h-2.5 text-[#F1B5B8]"
              color="#F1B5B8"
            />
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#F1B5B8]/80 font-semibold">
            21 Años • 10 de Diciembre • {coupleConfig.initials}
          </p>
        </div>
      </footer>
    </div>
  );
};
