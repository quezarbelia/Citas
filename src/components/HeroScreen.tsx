import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  Palette,
  ChevronLeft,
  ChevronRight,
  CalendarHeart,
  Heart,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GerberaDaisy } from './GerberaDaisy';
import {
  SakuraFlower,
  RoseFlower,
  DaisyFlower,
  LavenderFlower,
  TulipFlower,
  Sunflower,
} from './FloralIcons';
import { CoupleConfig, SpecialDatePageInfo } from '../types';
import { specialDatesCatalog } from '../data/storyData';

interface HeroScreenProps {
  coupleConfig?: CoupleConfig;
  onSelectDateRoute: (dateInfo: SpecialDatePageInfo) => void;
  onOpenColorPalette?: () => void;
}

const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

const WEEK_DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

export const HeroScreen: React.FC<HeroScreenProps> = ({
  coupleConfig,
  onSelectDateRoute,
  onOpenColorPalette,
}) => {
  // Automatic gentle entrance bloom from bud to full blossom
  const [bloomProgress, setBloomProgress] = useState(0.18);
  const [isOpeningCinematic, setIsOpeningCinematic] = useState(false);

  // Calendar navigation state (Defaults to Septiembre 2026 or Diciembre 2026)
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(8); // 8 = Septiembre, 11 = Diciembre
  const [selectedDay, setSelectedDay] = useState<number | null>(14);
  const [selectedDateInfo, setSelectedDateInfo] = useState<SpecialDatePageInfo | null>(
    specialDatesCatalog[0]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setBloomProgress(1.0);
    }, 380);
    return () => clearTimeout(timer);
  }, []);

  // Touch flower to trigger soft sparkle effect
  const handleFlowerTap = () => {
    confetti({
      particleCount: 32,
      spread: 60,
      origin: { y: 0.35 },
      colors: ['#6C0820', '#F2AEBC', '#F2DCDB', '#5A86CB', '#D4AF37'],
    });
  };

  // Calendar helpers
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  const prevMonthDaysCount = new Date(currentYear, currentMonth, 0).getDate();

  const prevMonthTrailingDays = Array.from(
    { length: firstDayOfWeek },
    (_, i) => prevMonthDaysCount - firstDayOfWeek + i + 1
  );

  const currentMonthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const totalCellsSoFar = prevMonthTrailingDays.length + currentMonthDays.length;
  const nextMonthLeadingCount = (7 - (totalCellsSoFar % 7)) % 7;
  const nextMonthLeadingDays = Array.from({ length: nextMonthLeadingCount }, (_, i) => i + 1);

  // Find if a given day in currentMonth/currentYear has a special landing page
  const getSpecialDateForDay = (day: number): SpecialDatePageInfo | undefined => {
    return specialDatesCatalog.find(
      (item) => item.month === currentMonth && item.day === day
    );
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDay(null);
    setSelectedDateInfo(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDay(null);
    setSelectedDateInfo(null);
  };

  const handlePrevYear = () => {
    setCurrentYear((y) => y - 1);
  };

  const handleNextYear = () => {
    setCurrentYear((y) => y + 1);
  };

  const handleJumpToSpecialDate = (info: SpecialDatePageInfo) => {
    setCurrentYear(info.year);
    setCurrentMonth(info.month);
    setSelectedDay(info.day);
    setSelectedDateInfo(info);
  };

  // Grand cinematic opening when user clicks a day with landing page or the CTA button
  const triggerNavigateToDate = (info: SpecialDatePageInfo) => {
    setIsOpeningCinematic(true);
    setBloomProgress(1.0);

    confetti({
      particleCount: 85,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#6C0820', '#F2AEBC', '#5A86CB', '#3D5D91', '#D4AF37', '#FFFFFF'],
    });

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate?.([30, 40, 30, 50]);
      } catch {
        // Fallback
      }
    }

    setTimeout(() => {
      onSelectDateRoute(info);
    }, 520);
  };

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
    const specialInfo = getSpecialDateForDay(day);
    if (specialInfo) {
      setSelectedDateInfo(specialInfo);
      triggerNavigateToDate(specialInfo);
    } else {
      setSelectedDateInfo(null);
    }
  };

  return (
    <div
      id="hero-entry-container"
      className="min-h-[100dvh] w-full flex flex-col justify-between p-3.5 sm:p-6 bg-gradient-to-b from-[#FFFDFC] via-[#FAF4F4] to-[#F5ECEE] select-none overflow-y-auto pb-safe pt-safe transition-all duration-700 ease-out touch-manipulation relative"
    >
      {/* Decorative Botanical Corners */}
      <div className="fixed top-2 left-2 opacity-25 pointer-events-none z-10">
        <SakuraFlower className="w-9 h-9 text-[var(--theme-primary)] animate-spin" style={{ animationDuration: '28s' }} />
      </div>
      <div className="fixed top-2 right-2 opacity-25 pointer-events-none z-10">
        <RoseFlower className="w-9 h-9 text-[var(--theme-primary)] animate-pulse" />
      </div>

      {/* Floating Gentle Flowers in Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute top-14 left-[10%] animate-float-gentle text-rose-300">
          <DaisyFlower className="w-6 h-6" />
        </div>
        <div
          className="absolute top-28 right-[10%] animate-float-gentle text-pink-300"
          style={{ animationDelay: '1.5s' }}
        >
          <LavenderFlower className="w-5 h-5" />
        </div>
        <div
          className="absolute bottom-36 left-[8%] animate-float-gentle text-rose-300"
          style={{ animationDelay: '2.4s' }}
        >
          <TulipFlower className="w-5 h-5" />
        </div>
        <div
          className="absolute bottom-28 right-[9%] animate-float-gentle text-amber-300"
          style={{ animationDelay: '0.9s' }}
        >
          <Sunflower className="w-5 h-5" />
        </div>
      </div>

      {/* 1. TOP STATUS & CONTROLS BAR */}
      <header className="relative pt-1 w-full max-w-md mx-auto flex items-center justify-between z-20 px-1 shrink-0">
        <div
          id="hero-badge"
          className="inline-flex items-center gap-1.5 px-3.5 py-1 text-[11px] tracking-wider uppercase rounded-full font-semibold border shadow-xs backdrop-blur-md"
          style={{
            backgroundColor: 'var(--theme-surface, #F2DCDB)',
            color: 'var(--theme-primary, #6C0820)',
            borderColor: 'var(--theme-secondary, #F2AEBC)',
          }}
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
          <span>{coupleConfig?.initials || 'A&G'} • Nuestras Citas</span>
        </div>

        {onOpenColorPalette && (
          <button
            onClick={onOpenColorPalette}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-stone-700 hover:text-[var(--theme-primary)] text-xs font-semibold border border-stone-200 shadow-xs hover:shadow-sm active:scale-95 transition cursor-pointer touch-manipulation"
            title="Personalizar paleta de colores"
          >
            <Palette className="w-3.5 h-3.5 text-[var(--theme-accent)]" />
            <span className="font-medium">Paleta</span>
          </button>
        )}
      </header>

      {/* 2. CENTER STAGE: ANIMATED BOTANICAL GERBERA + TITLE */}
      <main
        id="hero-flower-wrapper"
        className="relative flex flex-col items-center justify-center z-10 w-full max-w-md mx-auto pt-2 pb-1"
      >
        <div
          className={`relative flex items-center justify-center transition-all duration-700 ${
            isOpeningCinematic
              ? 'scale-110 rotate-3'
              : 'hover:scale-105 active:scale-95 animate-float-gentle'
          }`}
        >
          <GerberaDaisy
            bloomProgress={bloomProgress}
            onTap={handleFlowerTap}
            className="w-52 h-52 xs:w-56 xs:h-56 sm:w-64 sm:h-64"
          />
        </div>

        <div className="text-center -mt-2 mb-3">
          <h1
            id="hero-title"
            className="font-serif text-2xl sm:text-3xl font-bold text-stone-800 tracking-tight"
          >
            Una Gerbera...
          </h1>
          <p className="text-xs sm:text-[13px] text-stone-600 mt-0.5">
            Selecciona una fecha marcada en nuestro calendario para abrir nuestra cita
          </p>
        </div>

        {/* 3. INTERACTIVE CALENDAR BELOW THE GERBERA (MONTH & YEAR NAVIGATION) */}
        <section
          id="hero-interactive-calendar"
          className="w-full bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-5 shadow-xl shadow-stone-200/70 border border-[var(--theme-secondary)]/40 relative overflow-hidden"
        >
          {/* Botanical Garland Header */}
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-stone-100">
            <div className="flex items-center gap-1.5">
              <CalendarHeart className="w-4 h-4 text-[var(--theme-primary)]" />
              <span className="text-[10.5px] uppercase tracking-widest text-[var(--theme-primary)] font-bold">
                Calendario de Citas
              </span>
            </div>

            {/* Quick Shortcuts for Marked Dates */}
            <div className="flex items-center gap-1.5">
              {specialDatesCatalog.map((sd) => {
                const isCurrentSelected =
                  currentMonth === sd.month && selectedDay === sd.day;
                return (
                  <button
                    key={sd.dateKey}
                    onClick={() => handleJumpToSpecialDate(sd)}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition flex items-center gap-1 cursor-pointer border ${
                      isCurrentSelected
                        ? 'text-white shadow-xs'
                        : 'bg-[var(--theme-surface)]/60 text-[var(--theme-primary)] border-[var(--theme-secondary)]/40 hover:bg-[var(--theme-surface)]'
                    }`}
                    style={
                      isCurrentSelected
                        ? {
                            backgroundColor: 'var(--theme-primary, #6C0820)',
                            borderColor: 'var(--theme-primary, #6C0820)',
                          }
                        : {}
                    }
                  >
                    <Heart className="w-2.5 h-2.5 fill-current" />
                    <span>
                      {sd.day} {MONTH_NAMES[sd.month].slice(0, 3)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Year & Month Navigation Controls */}
          <div className="flex items-center justify-between gap-2 mb-3.5">
            {/* Month Selector */}
            <div className="flex items-center gap-1 bg-stone-50 border border-stone-200/80 rounded-2xl p-1 flex-1 justify-between">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="w-7 h-7 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center shadow-2xs transition active:scale-90 cursor-pointer"
                title="Mes anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-serif font-bold text-sm sm:text-base text-stone-800 px-1">
                {MONTH_NAMES[currentMonth]}
              </span>
              <button
                type="button"
                onClick={handleNextMonth}
                className="w-7 h-7 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center shadow-2xs transition active:scale-90 cursor-pointer"
                title="Mes siguiente"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Year Selector */}
            <div className="flex items-center gap-1 bg-stone-50 border border-stone-200/80 rounded-2xl p-1">
              <button
                type="button"
                onClick={handlePrevYear}
                className="w-7 h-7 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center shadow-2xs transition active:scale-90 cursor-pointer"
                title="Año anterior"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono font-bold text-xs sm:text-sm text-[var(--theme-primary)] px-1.5">
                {currentYear}
              </span>
              <button
                type="button"
                onClick={handleNextYear}
                className="w-7 h-7 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center shadow-2xs transition active:scale-90 cursor-pointer"
                title="Año siguiente"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-stone-400 mb-1.5">
            {WEEK_DAYS.map((d, i) => (
              <span key={`${d}-${i}`}>{d}</span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center text-xs">
            {/* Previous Month Offset */}
            {prevMonthTrailingDays.map((d) => (
              <div
                key={`prev-${d}`}
                className="p-1.5 sm:p-2 text-stone-300 rounded-xl select-none"
              >
                {d}
              </div>
            ))}

            {/* Current Month Days */}
            {currentMonthDays.map((day) => {
              const specialDate = getSpecialDateForDay(day);
              const isSelected = selectedDay === day;
              const isSongUnlockDay = currentMonth === 8 && day === 13;

              if (specialDate) {
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleDayClick(day)}
                    className={`relative p-1.5 sm:p-2 font-bold rounded-2xl flex flex-col items-center justify-center shadow-md transition-all cursor-pointer touch-manipulation group ${
                      isSelected ? 'ring-2 scale-105' : 'hover:scale-105'
                    }`}
                    style={{
                      backgroundColor: 'var(--theme-surface, #F2DCDB)',
                      color: 'var(--theme-primary, #6C0820)',
                      borderColor: 'var(--theme-primary, #6C0820)',
                      borderWidth: '2px',
                      borderStyle: 'solid',
                    }}
                    title={`${specialDate.displayDate}: Toca para abrir nuestra cita`}
                  >
                    {/* Animated pulsing heart badge */}
                    <span className="absolute -top-1.5 -right-1 flex h-4 w-4">
                      <span
                        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                        style={{ backgroundColor: 'var(--theme-primary, #6C0820)' }}
                      />
                      <span
                        className="relative inline-flex rounded-full h-4 w-4 items-center justify-center text-white text-[8px] font-bold"
                        style={{ backgroundColor: 'var(--theme-primary, #6C0820)' }}
                      >
                        ♥
                      </span>
                    </span>
                    <span className="text-xs sm:text-sm font-bold leading-none">{day}</span>
                    <span className="text-[7px] sm:text-[7.5px] tracking-tighter uppercase font-bold mt-0.5">
                      Cita
                    </span>
                  </button>
                );
              }

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleDayClick(day)}
                  className={`p-1.5 sm:p-2 rounded-xl transition cursor-pointer flex flex-col items-center justify-center ${
                    isSelected
                      ? 'bg-stone-800 text-white font-bold shadow-xs'
                      : isSongUnlockDay
                      ? 'bg-amber-50 text-amber-900 font-bold border border-amber-200'
                      : 'text-stone-600 hover:bg-stone-100'
                  }`}
                  title={
                    isSongUnlockDay
                      ? 'Desbloqueo de tu canción (4:20 PM)'
                      : `Día ${day} de ${MONTH_NAMES[currentMonth]}`
                  }
                >
                  <span>{day}</span>
                </button>
              );
            })}

            {/* Next Month Offset */}
            {nextMonthLeadingDays.map((d) => (
              <div
                key={`next-${d}`}
                className="p-1.5 sm:p-2 text-stone-300 rounded-xl select-none"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Selected Date Info Banner & Direct Entry Button */}
          <div className="mt-3.5 pt-3 border-t border-stone-100">
            {selectedDateInfo ? (
              <div
                className="p-3 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-2.5 transition-all"
                style={{
                  background:
                    'linear-gradient(to right, var(--theme-surface, #F2DCDB), #FFFFFF, var(--theme-surface, #F2DCDB))',
                  borderColor: 'var(--theme-secondary, #F2AEBC)',
                }}
              >
                <div className="flex items-center gap-2.5 text-left w-full sm:w-auto">
                  <div className="w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center text-[var(--theme-primary)] shrink-0 border border-[var(--theme-secondary)]/40">
                    <CheckCircle2 className="w-4 h-4 text-[var(--theme-primary)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9.5px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[var(--theme-primary)] text-white">
                        {selectedDateInfo.badgeText}
                      </span>
                      <span className="text-xs font-serif font-bold text-stone-800 truncate">
                        {selectedDateInfo.displayDate}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-600 mt-0.5">
                      {selectedDateInfo.shortDescription}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => triggerNavigateToDate(selectedDateInfo)}
                  className="w-full sm:w-auto shrink-0 px-4 py-2.5 rounded-full text-white text-xs font-semibold shadow-md hover:shadow-lg active:scale-95 transition flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--theme-primary, #6C0820) 0%, var(--theme-accent-dark, #3D5D91) 100%)',
                  }}
                >
                  <span>Ir a nuestra cita</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="p-2.5 rounded-2xl bg-stone-50 border border-stone-200/70 text-center">
                <p className="text-[11.5px] text-stone-600 font-medium">
                  {selectedDay
                    ? `El ${selectedDay} de ${MONTH_NAMES[currentMonth]} no tiene una página de cita asignada aún.`
                    : 'Selecciona un día marcado con ♥ en el calendario para dirigirte a esa cita.'}
                </p>
                <div className="flex items-center justify-center gap-2 mt-1.5">
                  <span className="text-[10.5px] text-stone-500">Fechas disponibles:</span>
                  {specialDatesCatalog.map((sd) => (
                    <button
                      key={`footer-jump-${sd.dateKey}`}
                      type="button"
                      onClick={() => handleJumpToSpecialDate(sd)}
                      className="text-[10.5px] font-bold text-[var(--theme-primary)] underline hover:opacity-80 cursor-pointer"
                    >
                      {sd.day} de {MONTH_NAMES[sd.month]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer note */}
      <footer className="relative w-full max-w-md mx-auto pt-2 pb-1 text-center z-20 shrink-0">
        <p className="font-script text-xl text-[var(--theme-primary)]">
          Para ti, con todo mi amor
        </p>
      </footer>
    </div>
  );
};
