import React, { useState, useEffect, useRef } from 'react';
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
} from 'lucide-react';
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

export const Cita10DiciembrePage: React.FC<Cita10DiciembrePageProps> = ({
  coupleConfig,
  onBackToHero,
  onOpenColorPalette,
  onNavigateDay,
}) => {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    return Date.now() >= getDec10UnlockDate().getTime();
  });

  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  const confettiFiredRef = useRef(false);

  useEffect(() => {
    const targetTime = getDec10UnlockDate().getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        setIsUnlocked(true);
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });

        if (!confettiFiredRef.current) {
          confettiFiredRef.current = true;
          confetti({
            particleCount: 110,
            spread: 90,
            origin: { y: 0.55 },
            colors: ['#682832', '#F1B5B8', '#E9C46A', '#6E8B74', '#FFFDF9'],
          });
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

  return (
    <div className="min-h-screen bg-nectar-grid flex flex-col justify-between transition-opacity duration-500">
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
                  🎂 ¡Feliz Cumpleaños!
                </span>
              </div>
            </div>

            <button
              onClick={onOpenColorPalette}
              className="w-9 h-9 rounded-full bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center transition shadow-xs active:scale-90 cursor-pointer touch-manipulation"
              title="Personalizar Paleta de Colores"
            >
              <Palette className="w-4 h-4" />
            </button>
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

      {/* 2. MAIN COUNTDOWN & UNLOCK STAGE */}
      <main className="w-full max-w-2xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-10 pb-20 pb-safe relative z-20 flex-1 flex flex-col justify-center space-y-6">
        <div className="animate-fade-in-slide relative rounded-[2.2rem] bg-[#FFFDF9] border-2 border-[var(--theme-primary)] shadow-2xl overflow-hidden">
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
              {isUnlocked ? (
                <>
                  <Unlock className="w-3.5 h-3.5" />
                  <span>¡Liberado! • 10 de Diciembre</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Cuenta Regresiva • 10 de Diciembre</span>
                </>
              )}
            </span>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold mt-3 text-[#FFFDF9]">
              {isUnlocked
                ? '¡Feliz Cumpleaños, Mi Amor!'
                : 'Falta muy poquito para tu cumpleaños'}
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
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] ${
                isUnlocked
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-[#F7EAE4] text-[var(--theme-primary)] border border-[var(--theme-secondary)]'
              }`}
            >
              {isUnlocked ? 'Desbloqueado ✨' : 'Bloqueado 🔒'}
            </span>
          </div>

          {/* LOCKED STATE (COUNTDOWN TO 12:00) vs UNLOCKED STATE */}
          <div className="p-6 sm:p-8 space-y-6">
            {!isUnlocked ? (
              <div className="text-center space-y-5">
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
                    <div
                      key={unit.label}
                      className="rounded-2xl bg-[#FAF5EC] border-2 border-[var(--theme-secondary)] p-3 sm:p-4 shadow-xs flex flex-col items-center justify-center"
                    >
                      <span className="font-serif text-2xl sm:text-4xl font-bold text-[var(--theme-primary)] leading-none tabular-nums">
                        {unit.value}
                      </span>
                      <span className="text-[9.5px] sm:text-[10.5px] uppercase tracking-widest font-bold text-stone-500 mt-1.5">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Soft Clay Notice Pill */}
                <div className="p-3.5 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-secondary)] text-xs text-[#2E1A1E] font-medium flex items-center justify-center gap-2">
                  <Gift className="w-4 h-4 text-[var(--theme-primary)] shrink-0" />
                  <span>
                    Mientras llegan las 12, puedes ver tus citas ya confirmadas
                    del Viernes 11, Sábado 12 y Domingo 13 abajo.
                  </span>
                </div>
              </div>
            ) : (
              /* UNLOCKED PLACEHOLDER READY FOR THE BIRTHDAY RELEASE CONTENT */
              <div className="text-center space-y-5 animate-fade-in-slide">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#E9C46A] border-2 border-[var(--theme-primary)] flex items-center justify-center shadow-lg">
                  <Sparkles className="w-8 h-8 text-[var(--theme-primary)]" />
                </div>

                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-widest bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <Heart className="w-3 h-3 fill-current" />
                    ¡Llegaron las 12! • Sorpresa Liberada
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2E1A1E]">
                    ¡Feliz Cumpleaños, Mi Niña Hermosa! 🎂
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                    Hoy empieza tu celebración del 10 de diciembre. Ya se liberó
                    tu día especial — prepárate para todo el fin de semana que
                    elegiste para consentirte.
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-[#FAF5EC] border-2 border-dashed border-[var(--theme-primary)]/40 space-y-2">
                  <p className="font-script text-3xl text-[var(--theme-primary)]">
                    Te amo con todo mi corazón
                  </p>
                  <p className="text-xs text-stone-600">
                    Tu fin de semana de cumpleaños está confirmado y separado
                    día por día para ti.
                  </p>
                </div>
              </div>
            )}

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
        </div>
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
              Siempre pensando en hacerte feliz
            </p>
            <SquiggleWave
              className="w-14 h-2.5 text-[#F1B5B8]"
              color="#F1B5B8"
            />
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#F1B5B8]/80 font-semibold">
            Feliz Cumpleaños • 10 de Diciembre • {coupleConfig.initials}
          </p>
        </div>
      </footer>
    </div>
  );
};
