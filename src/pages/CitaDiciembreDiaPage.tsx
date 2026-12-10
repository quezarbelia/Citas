import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Palette,
  Clock,
  CheckCircle2,
  CalendarHeart,
  Shirt,
  Smile,
  Sparkles,
  Heart,
  Bath,
  Ticket,
} from 'lucide-react';
import { CoupleConfig, AppRouteId } from '../types';
import {
  RoseFlower,
  DaisyFlower,
  SakuraFlower,
  TulipFlower,
  ScallopDivider,
  SquiggleWave,
} from '../components/FloralIcons';

interface CitaDiciembreDiaPageProps {
  dayId: 'dec-11' | 'dec-12' | 'dec-13';
  coupleConfig: CoupleConfig;
  onBackToHero: () => void;
  onOpenColorPalette: () => void;
  onNavigateDay: (route: Exclude<AppRouteId, 'hero'>) => void;
}

// Custom Minimalist Jacuzzi / Hot Tub SVG Illustration
const JacuzziIllustration: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22 16 C20 12 24 10 22 6"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M32 14 C30 10 34 8 32 4"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M42 16 C40 12 44 10 42 6"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle
      cx="18"
      cy="27"
      r="4.5"
      fill="#FFFDF9"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="1.8"
    />
    <circle
      cx="27"
      cy="25"
      r="5.5"
      fill="#FFFDF9"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="1.8"
    />
    <circle
      cx="37"
      cy="25"
      r="5.5"
      fill="#FFFDF9"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="1.8"
    />
    <circle
      cx="46"
      cy="27"
      r="4.5"
      fill="#FFFDF9"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="1.8"
    />
    <rect
      x="8"
      y="29"
      width="48"
      height="6"
      rx="3"
      fill="#E9C46A"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="2"
    />
    <path
      d="M12 35 H52 L48 51 C47 54 44 56 40 56 H24 C20 56 17 54 16 51 L12 35 Z"
      fill="var(--theme-secondary, #F1B5B8)"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="2"
    />
    <path
      d="M18 44 C23 41 29 47 34 44 C39 41 43 47 46 44"
      stroke="#FFFDF9"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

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

interface DayPlanContent {
  dateHeading: string;
  shortTag: string;
  folio: string;
  title: string;
  subtitle: string;
  timeText: string;
  timeBadge: string;
  description: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  highlights: { emoji: string; title: string; detail: string }[];
  prevRoute: { routeId: 'dec-10' | 'dec-11' | 'dec-12'; label: string };
  nextRoute?: { routeId: 'dec-12' | 'dec-13'; label: string };
}

const DAY_PLANS: Record<'dec-11' | 'dec-12' | 'dec-13', DayPlanContent> = {
  'dec-11': {
    dateHeading: 'Viernes 11 de Diciembre, 2026',
    shortTag: 'Día 1 • Paquete Consentida',
    folio: 'AG-11DIC-SPA',
    title: 'Masaje Descontracturante',
    subtitle: 'Alivio profundo, paz y descanso para tu cuerpo',
    timeText: 'Viernes 11 a las 4:00 de la tarde',
    timeBadge: '⏰ 4:00 PM Confirmado',
    description:
      'Tu primer regalo del fin de semana de cumpleaños: una sesión de masaje descontracturante pensada para soltar toda la tensión de espalda, cuello y hombros y dejarte renovada.',
    accentBg: '#F7EAE4',
    accentBorder: '#F1B5B8',
    accentText: 'var(--theme-primary, #682832)',
    highlights: [
      {
        emoji: '🌸',
        title: 'Masaje Descontracturante Elegido',
        detail: 'Confirmado especialmente según tu elección.',
      },
      {
        emoji: '⏰',
        title: 'Horario: 4:00 PM',
        detail: 'Viernes 11 de diciembre a las 4:00 de la tarde.',
      },
      {
        emoji: '✨',
        title: 'Desconexión total',
        detail: 'Solo déjate consentir y disfruta cada minuto.',
      },
    ],
    prevRoute: { routeId: 'dec-10', label: 'Jue 10: Cumple' },
    nextRoute: { routeId: 'dec-12', label: 'Sáb 12: Manicure 4:00 PM' },
  },
  'dec-12': {
    dateHeading: 'Sábado 12 de Diciembre, 2026',
    shortTag: 'Día 2 • Paquete Consentida',
    folio: 'AG-12DIC-MANI',
    title: 'Cita de Manicure 💅',
    subtitle: 'Para que tus manos luzcan hermosas y radiantes',
    timeText: 'Sábado 12 a las 4:00 de la tarde',
    timeBadge: '⏰ 4:00 PM Confirmado',
    description:
      'Segundo día para consentirte: tu cita de manicure confirmada para que elijas el color y diseño que más te enamore y disfrutes una tarde tranquila.',
    accentBg: '#EDF3EC',
    accentBorder: '#B2CBB3',
    accentText: '#48634E',
    highlights: [
      {
        emoji: '💅',
        title: 'Manicure Especial',
        detail: 'Cuidado y diseño hermoso para tus manos.',
      },
      {
        emoji: '⏰',
        title: 'Horario: 4:00 PM',
        detail: 'Sábado 12 de diciembre a las 4:00 de la tarde.',
      },
      {
        emoji: '💖',
        title: 'Tiempo para ti',
        detail: 'Un ratito bonito para lucir espectacular en tu fin de semana.',
      },
    ],
    prevRoute: { routeId: 'dec-11', label: 'Vie 11: Masaje' },
    nextRoute: { routeId: 'dec-13', label: 'Dom 13: Salida al Jacuzzi' },
  },
  'dec-13': {
    dateHeading: 'Domingo 13 de Diciembre, 2026',
    shortTag: 'Día 3 • Cierre Especial',
    folio: 'AG-13DIC-JACUZZI',
    title: 'Salida al Jacuzzi',
    subtitle: '"Tarde relajante" • Jacuzzi, velas y muchos besos',
    timeText: 'Domingo 13 • Tarde relajante',
    timeBadge: '🛁 Salida Confirmada',
    description:
      'El cierre perfecto de tu cumpleaños: una escapadita especial para nosotros dos con jacuzzi calientito, velas, abrazos y muchos besos.',
    accentBg: '#F7EAE4',
    accentBorder: '#E9C46A',
    accentText: 'var(--theme-primary, #682832)',
    highlights: [
      {
        emoji: '🛁',
        title: 'Salida al Jacuzzi',
        detail: 'Agua tibia, burbujas y descanso total juntos.',
      },
      {
        emoji: '🕯️',
        title: 'Velas & Ambiente Íntimo',
        detail: 'Luz cálida y un momento tranquilo solo para los dos.',
      },
      {
        emoji: '💋',
        title: 'Muchos besos',
        detail: 'Abrazaditos y consintiéndote toda la tarde.',
      },
    ],
    prevRoute: { routeId: 'dec-12', label: 'Sáb 12: Manicure' },
  },
};

export const CitaDiciembreDiaPage: React.FC<CitaDiciembreDiaPageProps> = ({
  dayId,
  coupleConfig,
  onBackToHero,
  onOpenColorPalette,
  onNavigateDay,
}) => {
  const plan = DAY_PLANS[dayId];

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
                  {plan.dateHeading}
                </span>
                <span className="text-[9.5px] sm:text-[10.5px] text-[var(--theme-primary)] uppercase tracking-widest block font-bold">
                  {plan.shortTag}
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
              const isCurrent = item.routeId === dayId;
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

      {/* 2. DEDICATED DAY TICKET & DETAILS */}
      <main className="w-full max-w-2xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-10 pb-20 pb-safe relative z-20 flex-1 flex flex-col justify-center">
        <div
          key={dayId}
          className="animate-fade-in-slide relative rounded-[2.2rem] bg-[#FFFDF9] border-2 border-[var(--theme-primary)] shadow-2xl overflow-hidden"
        >
          {/* Top Deep Burgundy Editorial Header */}
          <div className="bg-[var(--theme-primary)] text-[#FFFDF9] p-6 sm:p-8 text-center relative">
            <div className="absolute top-4 left-4 opacity-90 pointer-events-none">
              <DaisyFlower className="w-7 h-7" />
            </div>
            <div className="absolute top-4 right-4 opacity-90 pointer-events-none">
              <RoseFlower className="w-7 h-7" />
            </div>

            {/* Perforated Ticket Cutouts */}
            <div className="w-7 h-7 rounded-full bg-[var(--theme-bg)] border-2 border-[var(--theme-primary)] absolute -bottom-3.5 -left-3.5 z-20" />
            <div className="w-7 h-7 rounded-full bg-[var(--theme-bg)] border-2 border-[var(--theme-primary)] absolute -bottom-3.5 -right-3.5 z-20" />

            {/* Soft Clay Arch Center Emblem */}
            <div className="w-24 h-24 rounded-t-full rounded-b-2xl bg-[#FAF5EC] border-2 border-[#E9C46A] mx-auto flex items-center justify-center mb-3 shadow-md">
              {dayId === 'dec-11' && <TulipFlower className="w-12 h-12" />}
              {dayId === 'dec-12' && <SakuraFlower className="w-12 h-12" />}
              {dayId === 'dec-13' && (
                <JacuzziIllustration className="w-14 h-14" />
              )}
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold bg-[#E9C46A] text-[#2E1A1E] shadow-2xs">
              <Ticket className="w-3.5 h-3.5" />
              Cita Confirmada • #{plan.folio}
            </span>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-2.5 text-[#FFFDF9]">
              {plan.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#F7EAE4]/90 mt-1">
              {plan.subtitle}
            </p>
          </div>

          {/* Perforated Strip */}
          <div className="border-b-2 border-dashed border-[var(--theme-primary)]/30 bg-[#FAF5EC] px-6 py-2.5 flex items-center justify-between text-[11px] font-bold text-[var(--theme-primary)]">
            <span>{plan.dateHeading.toUpperCase()}</span>
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Confirmado
            </span>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-5">
            {/* Confirmed Schedule Callout */}
            <div
              className="p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                backgroundColor: plan.accentBg,
                borderColor: plan.accentBorder,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-2xl text-[#FFFDF9] flex items-center justify-center shrink-0 shadow-xs"
                  style={{
                    backgroundColor:
                      dayId === 'dec-12'
                        ? '#48634E'
                        : 'var(--theme-primary, #682832)',
                  }}
                >
                  {dayId === 'dec-13' ? (
                    <Bath className="w-5 h-5 text-[#E9C46A]" />
                  ) : (
                    <Clock className="w-5 h-5 text-[#E9C46A]" />
                  )}
                </div>
                <div>
                  <span
                    className="text-[10px] uppercase tracking-widest font-bold block"
                    style={{ color: plan.accentText }}
                  >
                    Horario Reservado
                  </span>
                  <h2 className="font-serif text-base sm:text-lg font-bold text-[#2E1A1E]">
                    {plan.timeText}
                  </h2>
                </div>
              </div>
              <span className="self-start sm:self-center px-3 py-1 rounded-full bg-white text-xs font-bold text-[var(--theme-primary)] border border-[#E6D7C8] shadow-2xs">
                {plan.timeBadge}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {plan.description}
            </p>

            {/* Highlights List */}
            <div className="space-y-2.5">
              {plan.highlights.map((h) => (
                <div
                  key={h.title}
                  className="p-3.5 rounded-2xl bg-[#FAF5EC] border border-[#E6D7C8] flex items-start gap-3"
                >
                  <span className="text-lg leading-none mt-0.5">{h.emoji}</span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#2E1A1E]">
                      {h.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-stone-600 mt-0.5">
                      {h.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Requisitos & Código de Vestimenta */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-[#F7EAE4] border border-[var(--theme-secondary)] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white text-[var(--theme-primary)] flex items-center justify-center shrink-0 border border-[var(--theme-secondary)]">
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9.5px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                    Requisitos
                  </span>
                  <span className="font-serif font-bold text-sm text-[#2E1A1E]">
                    Ganas de relajarse ✨
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F7EAE4] border border-[var(--theme-secondary)] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shrink-0">
                  <Shirt className="w-5 h-5 text-[#E9C46A]" />
                </div>
                <div>
                  <span className="text-[9.5px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                    Código de Vestimenta
                  </span>
                  <span className="font-serif font-bold text-sm text-[#2E1A1E]">
                    Ropa sexy y cómoda 👗
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation Footer Between Days */}
            <div className="pt-4 border-t border-[#E6D7C8] flex flex-col sm:flex-row items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => onNavigateDay(plan.prevRoute.routeId)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#FAF5EC] border border-[#E6D7C8] text-[#2E1A1E] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[var(--theme-surface)] transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[var(--theme-primary)]" />
                <span>{plan.prevRoute.label}</span>
              </button>

              {plan.nextRoute ? (
                <button
                  type="button"
                  onClick={() => onNavigateDay(plan.nextRoute!.routeId)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] text-xs font-bold shadow-md hover:opacity-95 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{plan.nextRoute.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToHero}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] text-xs font-bold shadow-md hover:opacity-95 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CalendarHeart className="w-3.5 h-3.5 text-[#E9C46A]" />
                  <span>Volver al Calendario</span>
                </button>
              )}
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
          <p className="text-[11px] uppercase tracking-widest text-[#F1B5B8]/80 font-semibold flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#E9C46A]" />
            <span>
              {plan.dateHeading} • {coupleConfig.initials}
            </span>
            <Heart className="w-3 h-3 fill-current text-[#F1B5B8]" />
          </p>
        </div>
      </footer>
    </div>
  );
};
