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
  Compass,
  Gift,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GerberaDaisy } from './GerberaDaisy';
import {
  RoseFlower,
  DaisyFlower,
  Sunflower,
  ScallopDivider,
  SquiggleWave,
} from './FloralIcons';
import { CoupleConfig, SpecialDatePageInfo } from '../types';
import {
  specialDatesCatalog,
  getNextOrClosestSpecialDate,
} from '../data/storyData';
import { loadDec10BookingCache } from '../utils/emailService';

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
  // Get ONLY the next upcoming special date (or closest one if none)
  const featuredNextDate = getNextOrClosestSpecialDate();

  const [bloomProgress, setBloomProgress] = useState(0.25);
  const [isOpeningCinematic, setIsOpeningCinematic] = useState(false);

  // Calendar defaults to the featured next date's month & year (Diciembre 2026 -> 10 de Diciembre)
  const [currentYear, setCurrentYear] = useState<number>(featuredNextDate.year);
  const [currentMonth, setCurrentMonth] = useState<number>(
    featuredNextDate.month
  );
  const [selectedDay, setSelectedDay] = useState<number | null>(
    featuredNextDate.day
  );
  const [selectedDateInfo, setSelectedDateInfo] =
    useState<SpecialDatePageInfo | null>(featuredNextDate);

  const cachedBooking = loadDec10BookingCache();

  useEffect(() => {
    const timer = setTimeout(() => {
      setBloomProgress(1.0);
    }, 250);
    return () => clearTimeout(timer);
  }, []);

  const handleFlowerTap = () => {
    confetti({
      particleCount: 35,
      spread: 65,
      origin: { y: 0.35 },
      colors: ['#682832', '#F1B5B8', '#E9C46A', '#6E8B74', '#FAF5EC'],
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
  const nextMonthLeadingDays = Array.from(
    { length: nextMonthLeadingCount },
    (_, i) => i + 1
  );

  const getSpecialDateForDay = (
    day: number
  ): SpecialDatePageInfo | undefined => {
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

  const handlePrevYear = () => setCurrentYear((y) => y - 1);
  const handleNextYear = () => setCurrentYear((y) => y + 1);

  const handleJumpToSpecialDate = (info: SpecialDatePageInfo) => {
    setCurrentYear(info.year);
    setCurrentMonth(info.month);
    setSelectedDay(info.day);
    setSelectedDateInfo(info);
  };

  const triggerNavigateToDate = (info: SpecialDatePageInfo) => {
    setIsOpeningCinematic(true);
    setBloomProgress(1.0);

    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#682832', '#F1B5B8', '#6E8B74', '#E9C46A', '#FFFDF9'],
    });

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate?.([25, 35, 25]);
      } catch {
        // ignore
      }
    }

    setTimeout(() => {
      onSelectDateRoute(info);
    }, 380);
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
      className="min-h-[100dvh] w-full flex flex-col justify-between bg-nectar-grid select-none overflow-x-hidden pb-safe transition-all duration-500 touch-manipulation relative"
    >
      {/* 1. EDITORIAL TOP BAR WITH SCALLOPED PINK HEADER */}
      <div className="relative z-30">
        <header className="w-full bg-[var(--theme-surface)] pt-safe px-4 sm:px-8 py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
            {/* Left Studio Brand */}
            <div className="flex items-center gap-2">
              <DaisyFlower className="w-5 h-5" />
              <span className="font-serif font-bold text-xs sm:text-sm tracking-widest uppercase text-[var(--theme-primary)]">
                {coupleConfig?.initials || 'A&G'} • Nuestras Citas
              </span>
            </div>

            {/* Center Featured Next Date Shortcut */}
            <div className="hidden sm:flex items-center gap-4 text-xs font-semibold text-[var(--theme-primary)]">
              <button
                onClick={() => triggerNavigateToDate(featuredNextDate)}
                className="hover:opacity-80 transition cursor-pointer flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDF9] border border-[var(--theme-secondary)] shadow-2xs"
              >
                <Gift className="w-3.5 h-3.5 text-[var(--theme-primary)]" />
                <span>
                  Próxima cita: {featuredNextDate.displayDate} (
                  {featuredNextDate.badgeText})
                </span>
              </button>
            </div>

            {/* Right Palette Button */}
            {onOpenColorPalette && (
              <button
                onClick={onOpenColorPalette}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--theme-primary)] text-[#FFFDF9] text-xs font-semibold shadow-xs hover:opacity-95 active:scale-95 transition cursor-pointer touch-manipulation"
                title="Personalizar paleta de colores"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Colores</span>
              </button>
            )}
          </div>
        </header>
        <ScallopDivider
          className="w-full h-3.5 sm:h-4 -mt-px"
          fill="var(--theme-surface, #F7EAE4)"
        />
      </div>

      {/* 2. MAIN RESPONSIVE CONTENT */}
      <main className="w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-10 flex-1 flex flex-col justify-center z-10 space-y-6 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column (7 cols on Desktop): Soft Clay Burgundy Hero Card + ONLY Next Upcoming Date */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            {/* Deep Burgundy Editorial Card with Interactive Minimalist Gerbera */}
            <div className="relative rounded-[2rem] overflow-hidden shadow-lg border-2 border-[var(--theme-primary)] bg-[var(--theme-primary)] text-[#FFFDF9]">
              <div className="absolute top-4 left-4 opacity-90 pointer-events-none">
                <DaisyFlower className="w-7 h-7 sm:w-9 sm:h-9" />
              </div>
              <div className="absolute top-4 right-4 opacity-90 pointer-events-none">
                <RoseFlower className="w-7 h-7 sm:w-9 sm:h-9" />
              </div>

              <div className="p-6 sm:p-8 lg:p-9 flex flex-col sm:flex-row items-center gap-5 sm:gap-7">
                {/* Minimalist Animated Gerbera inside Arch Pedestal */}
                <div className="relative shrink-0">
                  <div
                    className={`w-48 h-52 sm:w-52 sm:h-56 rounded-t-full rounded-b-3xl bg-[#FAF5EC] border-2 border-[#F1B5B8] flex items-center justify-center p-2 shadow-inner transition-transform duration-500 ${
                      isOpeningCinematic ? 'scale-105' : ''
                    }`}
                  >
                    <GerberaDaisy
                      bloomProgress={bloomProgress}
                      onTap={handleFlowerTap}
                      className="w-44 h-44 sm:w-48 sm:h-48"
                    />
                  </div>
                  <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#E9C46A] text-[#2E1A1E] text-[10px] font-bold uppercase tracking-wider shadow-xs whitespace-nowrap">
                    Tócame para girar ✨
                  </span>
                </div>

                {/* Editorial Copy */}
                <div className="text-center sm:text-left space-y-3 flex-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold bg-[#FFFDF9]/15 text-[#F7EAE4] border border-[#FFFDF9]/25">
                    <Sparkles className="w-3 h-3 text-[#E9C46A]" />
                    Una Gerbera Para Ti
                  </span>

                  <h1 className="font-serif text-2xl sm:text-4xl font-bold leading-tight text-[#FFFDF9]">
                    ¡Feliz Cumpleaños, Mi Amor!
                  </h1>

                  <SquiggleWave
                    className="w-24 h-3 mx-auto sm:mx-0 text-[#E9C46A]"
                    color="#E9C46A"
                  />

                  <p className="text-xs sm:text-sm text-[#F7EAE4]/90 leading-relaxed">
                    Para celebrar tu cumpleaños este{' '}
                    <strong className="text-[#E9C46A]">10 de Diciembre</strong>,
                    preparé una experiencia especial donde tú eliges cómo
                    quieres que te consienta.
                  </p>

                  {/* Single Primary CTA for the Next Date */}
                  <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                    <button
                      type="button"
                      onClick={() => triggerNavigateToDate(featuredNextDate)}
                      className="px-5 py-2.5 rounded-full bg-[#E9C46A] hover:bg-[#f0ce77] text-[#2E1A1E] text-xs sm:text-sm font-bold shadow-md transition active:scale-95 cursor-pointer flex items-center gap-2"
                    >
                      <Gift className="w-4 h-4" />
                      <span>Abrir Cita • {featuredNextDate.displayDate}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* SOFT CLAY ARCH FEATURE: ONLY THE NEXT UPCOMING DATE (OR CLOSEST) */}
            <div className="bg-[#FFFDF9] rounded-[2rem] p-5 sm:p-6 border-2 border-[#E6D7C8] shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-accent-dark)] block">
                    Próxima Cita Programada
                  </span>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--theme-primary)]">
                    Tu Cita Más Cercana
                  </h2>
                </div>
                <SquiggleWave className="w-16 h-3 text-[var(--theme-primary)] opacity-60" />
              </div>

              <div
                onClick={() => triggerNavigateToDate(featuredNextDate)}
                className="group rounded-3xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md"
                style={{
                  backgroundColor: 'var(--theme-surface, #F7EAE4)',
                  borderColor: 'var(--theme-primary, #682832)',
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white flex items-center gap-1"
                        style={{
                          backgroundColor: 'var(--theme-primary, #682832)',
                        }}
                      >
                        <Gift className="w-3 h-3" />
                        {featuredNextDate.badgeText}
                      </span>
                      <span className="text-xs font-bold text-[var(--theme-primary)]">
                        {featuredNextDate.displayDate}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2E1A1E]">
                      {featuredNextDate.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed max-w-lg">
                      {featuredNextDate.shortDescription}
                    </p>

                    {featuredNextDate.routeId === 'dec-10' &&
                      cachedBooking.confirmed && (
                        <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[var(--theme-primary)] text-xs font-bold text-[var(--theme-primary)] shadow-2xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>
                            Ticket Confirmado:{' '}
                            {cachedBooking.packageType === 'consentida'
                              ? `Paquete Consentida (${cachedBooking.spaTreatment})`
                              : `Paquete Velada (${cachedBooking.restaurantPlace})`}
                          </span>
                        </div>
                      )}
                  </div>

                  <div className="shrink-0 flex items-center gap-2 self-end sm:self-center">
                    <Sunflower className="w-8 h-8" />
                    <span className="px-4 py-2.5 rounded-2xl bg-[var(--theme-primary)] text-[#FFFDF9] text-xs font-bold flex items-center gap-1.5 shadow-sm group-hover:translate-x-0.5 transition">
                      <span>
                        {cachedBooking.confirmed
                          ? 'Ver mi Ticket'
                          : 'Elegir mi regalo'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols on Desktop): Nectar Spiral-Notebook Inspired Interactive Calendar */}
          <div className="lg:col-span-5 flex flex-col">
            <section
              id="hero-interactive-calendar"
              className="w-full h-full bg-[#FFFDF9] rounded-[2rem] p-4 sm:p-6 shadow-xl border-2 border-[var(--theme-primary)] relative overflow-hidden flex flex-col justify-between"
            >
              {/* Nectar Spiral Notebook Holes Top Bar */}
              <div className="flex items-center justify-around pb-3 mb-3 border-b-2 border-dashed border-[#E6D7C8]">
                {Array.from({ length: 9 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[var(--theme-primary)] shadow-inner"
                  />
                ))}
              </div>

              <div>
                {/* Header & Next Date Shortcut */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-200/80">
                  <div className="flex items-center gap-1.5">
                    <CalendarHeart className="w-4 h-4 text-[var(--theme-primary)]" />
                    <span className="text-[11px] uppercase tracking-widest text-[var(--theme-primary)] font-bold">
                      Calendario
                    </span>
                  </div>

                  <button
                    onClick={() => handleJumpToSpecialDate(featuredNextDate)}
                    className="px-3 py-1 rounded-full text-[10px] font-bold transition flex items-center gap-1 cursor-pointer bg-[var(--theme-primary)] text-white shadow-2xs"
                  >
                    <Heart className="w-2.5 h-2.5 fill-current text-[#E9C46A]" />
                    <span>
                      Próxima: {featuredNextDate.day}{' '}
                      {MONTH_NAMES[featuredNextDate.month].slice(0, 3)} •{' '}
                      {featuredNextDate.badgeText}
                    </span>
                  </button>
                </div>

                {/* Year & Month Navigation Controls */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 bg-[#FAF5EC] border border-[#E6D7C8] rounded-2xl p-1 flex-1 justify-between">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="w-8 h-8 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center shadow-2xs transition active:scale-90 cursor-pointer"
                      title="Mes anterior"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-serif font-bold text-sm sm:text-base text-[#2E1A1E] px-2">
                      {MONTH_NAMES[currentMonth]}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="w-8 h-8 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center shadow-2xs transition active:scale-90 cursor-pointer"
                      title="Mes siguiente"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1 bg-[#FAF5EC] border border-[#E6D7C8] rounded-2xl p-1">
                    <button
                      type="button"
                      onClick={handlePrevYear}
                      className="w-7 h-8 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center shadow-2xs transition active:scale-90 cursor-pointer"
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
                      className="w-7 h-8 rounded-xl bg-white hover:bg-[var(--theme-surface)] text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center shadow-2xs transition active:scale-90 cursor-pointer"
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

                {/* Days Grid - ONLY marks the special date itself (e.g. Dec 10 "Feliz cumpleaños", NOT 11, 12, 13) */}
                <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center text-xs">
                  {prevMonthTrailingDays.map((d) => (
                    <div
                      key={`prev-${d}`}
                      className="p-2 text-stone-300 rounded-xl select-none"
                    >
                      {d}
                    </div>
                  ))}

                  {currentMonthDays.map((day) => {
                    const specialDate = getSpecialDateForDay(day);
                    const isSelected = selectedDay === day;

                    if (specialDate) {
                      const isBirthdayDec10 =
                        specialDate.month === 11 && specialDate.day === 10;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleDayClick(day)}
                          className={`relative p-1.5 sm:p-2 font-bold rounded-2xl flex flex-col items-center justify-center shadow-md transition-all cursor-pointer touch-manipulation ${
                            isSelected ? 'ring-2 scale-105' : 'hover:scale-105'
                          }`}
                          style={{
                            backgroundColor: 'var(--theme-primary, #682832)',
                            color: '#FFFDF9',
                            borderColor: '#E9C46A',
                            borderWidth: '2px',
                            borderStyle: 'solid',
                          }}
                          title={`${specialDate.displayDate}: ${specialDate.badgeText}`}
                        >
                          <span className="absolute -top-1.5 -right-1 flex h-4 w-4">
                            <span
                              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                              style={{ backgroundColor: '#E9C46A' }}
                            />
                            <span className="relative inline-flex rounded-full h-4 w-4 items-center justify-center bg-[#E9C46A] text-[#2E1A1E] text-[8px] font-bold">
                              {isBirthdayDec10 ? '🎂' : '♥'}
                            </span>
                          </span>
                          <span className="text-xs sm:text-sm font-bold leading-none">
                            {day}
                          </span>
                          <span className="text-[6px] sm:text-[6.5px] leading-tight tracking-tighter uppercase font-bold mt-0.5 text-[#E9C46A] text-center">
                            {isBirthdayDec10 ? 'Feliz Cumple' : 'Cita'}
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
                            : 'text-stone-600 hover:bg-stone-100'
                        }`}
                        title={`Día ${day} de ${MONTH_NAMES[currentMonth]}`}
                      >
                        <span>{day}</span>
                      </button>
                    );
                  })}

                  {nextMonthLeadingDays.map((d) => (
                    <div
                      key={`next-${d}`}
                      className="p-2 text-stone-300 rounded-xl select-none"
                    >
                      {d}
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Date Info Banner & Direct Entry Button */}
              <div className="mt-4 pt-3.5 border-t border-stone-200/80">
                {selectedDateInfo ? (
                  <div
                    className="p-3.5 rounded-2xl border-2 flex flex-col gap-3 transition-all"
                    style={{
                      backgroundColor: 'var(--theme-surface, #F7EAE4)',
                      borderColor: 'var(--theme-secondary, #F1B5B8)',
                    }}
                  >
                    <div className="flex items-start gap-2.5 text-left">
                      <div className="w-9 h-9 rounded-full bg-white shadow-2xs flex items-center justify-center text-[var(--theme-primary)] shrink-0 border border-[var(--theme-secondary)]">
                        {selectedDateInfo.routeId === 'dec-10' ? (
                          <Gift className="w-4 h-4 text-[var(--theme-primary)]" />
                        ) : (
                          <Compass className="w-4 h-4 text-[var(--theme-primary)]" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[9.5px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[var(--theme-primary)] text-[#E9C46A]">
                            🎂 {selectedDateInfo.badgeText}
                          </span>
                          <span className="text-xs font-serif font-bold text-[#2E1A1E]">
                            {selectedDateInfo.displayDate}
                          </span>
                        </div>
                        <p className="text-[11.5px] text-stone-600 mt-1">
                          {selectedDateInfo.shortDescription}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => triggerNavigateToDate(selectedDateInfo)}
                      className="w-full py-2.5 px-4 rounded-xl text-white text-xs font-bold shadow-md hover:opacity-95 active:scale-98 transition flex items-center justify-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--theme-primary, #682832)',
                      }}
                    >
                      <span>
                        Abrir {selectedDateInfo.badgeText} (
                        {selectedDateInfo.displayDate})
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="p-3 rounded-2xl bg-[#FAF5EC] border border-[#E6D7C8] text-center space-y-1.5">
                    <p className="text-xs text-stone-600 font-medium">
                      Nuestra próxima cita es el{' '}
                      <strong className="text-[var(--theme-primary)]">
                        {featuredNextDate.displayDate} (
                        {featuredNextDate.badgeText})
                      </strong>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => handleJumpToSpecialDate(featuredNextDate)}
                      className="text-xs font-bold text-[var(--theme-primary)] underline cursor-pointer"
                    >
                      Ir al {featuredNextDate.displayDate}
                    </button>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* 3. EDITORIAL FOOTER */}
      <footer className="w-full bg-[var(--theme-primary)] text-[#FFFDF9] mt-4">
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
              Para ti, con todo mi amor
            </p>
            <SquiggleWave
              className="w-14 h-2.5 text-[#F1B5B8]"
              color="#F1B5B8"
            />
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#F1B5B8]/80 font-semibold">
            {coupleConfig?.initials || 'A&G'} • Hecho a mano para nuestras citas
          </p>
        </div>
      </footer>
    </div>
  );
};
