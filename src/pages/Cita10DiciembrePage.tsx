import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Utensils,
  Heart,
  Check,
  ArrowLeft,
  Palette,
  Clock,
  RefreshCw,
  CheckCircle2,
  MapPin,
  Gift,
  Ticket,
  Calendar,
  Stars,
  Bath,
  Download,
  Shirt,
  Smile,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  CoupleConfig,
  Dec10BookingCache,
  Dec10PackageType,
  SpaTreatmentType,
  DinnerPlaceType,
} from '../types';
import {
  RoseFlower,
  SakuraFlower,
  DaisyFlower,
  TulipFlower,
  Sunflower,
  ScallopDivider,
  SquiggleWave,
} from '../components/FloralIcons';
import { GerberaDaisy } from '../components/GerberaDaisy';
import {
  loadDec10BookingCache,
  saveDec10BookingCache,
  sendBookingEmails,
  getTicketFolio,
  generateTicketImageBlob,
  downloadTicketImageToDevice,
} from '../utils/emailService';

interface Cita10DiciembrePageProps {
  coupleConfig: CoupleConfig;
  onBackToHero: () => void;
  onOpenColorPalette: () => void;
}

// Custom Minimalist Jacuzzi / Hot Tub SVG Illustration with Bubbles & Steam
const JacuzziIllustration: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12',
}) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Rising warm steam waves */}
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
    {/* Jacuzzi foam bubbles */}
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
    {/* Jacuzzi Tub Rim */}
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
    {/* Jacuzzi Tub Body */}
    <path
      d="M12 35 H52 L48 51 C47 54 44 56 40 56 H24 C20 56 17 54 16 51 L12 35 Z"
      fill="var(--theme-secondary, #F1B5B8)"
      stroke="var(--theme-primary, #682832)"
      strokeWidth="2"
    />
    {/* Water wave inside tub */}
    <path
      d="M18 44 C23 41 29 47 34 44 C39 41 43 47 46 44"
      stroke="#FFFDF9"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const SPA_TREATMENTS: {
  id: SpaTreatmentType;
  title: string;
  subtitle: string;
  archBg: string;
}[] = [
  {
    id: 'Masaje relajante',
    title: '1. Masaje relajante',
    subtitle: 'Para liberar tensión y descansar profundo.',
    archBg: '#F7EAE4',
  },
  {
    id: 'Masaje descontracturante',
    title: '2. Masaje descontracturante',
    subtitle: 'Alivio muscular profundo en espalda, cuello y hombros.',
    archBg: '#EDF3EC',
  },
  {
    id: 'Facial',
    title: '3. Facial',
    subtitle: 'Limpieza, hidratación luminosa y mimos para tu piel.',
    archBg: '#FDE8EE',
  },
];

// Todas las horas del Viernes 11, desde las 12 hasta las 5 de la tarde
const FRIDAY_11_HOURS = [
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
];

// Horarios del Sábado 12 desde las 2 de la tarde hasta las 5
const SATURDAY_12_MANICURE_HOURS = [
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
];

// Lugares para ir a comer en la Velada
const DINNER_PLACES: {
  id: DinnerPlaceType;
  name: string;
  vibe: string;
  specialty: string;
  archColor: string;
}[] = [
  {
    id: 'Itálico',
    name: '1. Itálico',
    vibe: 'Íntimo, artesanal y acogedor',
    specialty: 'Pastas frescas, pizzas al horno y vino para brindar',
    archColor: '#F7EAE4',
  },
  {
    id: "Chili's",
    name: "2. Chili's",
    vibe: 'Relajado, divertido y delicioso',
    specialty: 'Boneless, fajitas, margaritas y Molten de postre',
    archColor: '#FDE8EE',
  },
  {
    id: "Italianni's",
    name: "3. Italianni's",
    vibe: 'Clásico romántico',
    specialty: 'Tradición italiana, pan recién horneado y tiramisú',
    archColor: '#EDF3EC',
  },
];

export const Cita10DiciembrePage: React.FC<Cita10DiciembrePageProps> = ({
  coupleConfig,
  onBackToHero,
  onOpenColorPalette,
}) => {
  // Load entire state from localStorage cache immediately
  const [booking, setBooking] = useState<Dec10BookingCache>(() =>
    loadDec10BookingCache()
  );

  // Persist every change automatically to cache
  useEffect(() => {
    saveDec10BookingCache(booking);
  }, [booking]);

  const updateBooking = (patch: Partial<Dec10BookingCache>) => {
    setBooking((prev) => {
      const next = { ...prev, ...patch };
      saveDec10BookingCache(next);
      return next;
    });
  };

  const handleSelectPackage = (pkg: Dec10PackageType) => {
    updateBooking({ packageType: pkg });
  };

  const handleConfirmAndSendTicket = async () => {
    const activePkg = booking.packageType || 'consentida';
    const updated: Dec10BookingCache = {
      ...booking,
      packageType: activePkg,
      confirmed: true,
      emailSentStatus: 'sending',
      lastSubmittedAt: new Date().toLocaleString('es-MX'),
    };
    setBooking(updated);
    saveDec10BookingCache(updated);

    confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#682832', '#F1B5B8', '#E9C46A', '#6E8B74', '#FFFDF9'],
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 1. Generate high-res Ticket PNG and automatically download it to the user's device immediately!
    const { blob, dataUrl } = await generateTicketImageBlob(updated);
    await downloadTicketImageToDevice(updated, blob, dataUrl);

    // 2. Send the email with the attached Ticket PNG image in the background
    const res = await sendBookingEmails(updated, blob, dataUrl);
    updateBooking({
      packageType: activePkg,
      confirmed: true,
      emailSentStatus: res.ok ? 'sent' : 'error',
    });
  };

  const handleDownloadTicketPng = async () => {
    await downloadTicketImageToDevice(booking);
  };

  const ticketFolio = getTicketFolio(booking);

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
                  ¡Feliz Cumpleaños! • 10 de Diciembre
                </span>
                <span className="text-[9.5px] sm:text-[10.5px] text-[var(--theme-primary)] uppercase tracking-widest block font-bold">
                  {booking.confirmed
                    ? `Ticket Confirmado #${ticketFolio}`
                    : 'Elige tu experiencia de cumpleaños'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!booking.confirmed && (
                <div className="hidden xs:flex items-center bg-[#FFFDF9] p-1 rounded-full border border-[#E6D7C8]">
                  <button
                    type="button"
                    onClick={() => handleSelectPackage('consentida')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                      booking.packageType === 'consentida'
                        ? 'bg-[var(--theme-primary)] text-white'
                        : 'text-stone-600 hover:text-[var(--theme-primary)]'
                    }`}
                  >
                    ✨ Consentida
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectPackage('cena')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                      booking.packageType === 'cena'
                        ? 'bg-[var(--theme-accent-dark)] text-white'
                        : 'text-stone-600 hover:text-[var(--theme-accent-dark)]'
                    }`}
                  >
                    🍷 Velada
                  </button>
                </div>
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
        </header>
        <ScallopDivider
          className="w-full h-3 -mt-px"
          fill="var(--theme-surface, #F7EAE4)"
        />
      </div>

      {/* ===================================================================== */}
      {/* 2. MAIN CONTENT: IF ALREADY ANSWERED (IN CACHE) -> SHOW ONLY TICKET!  */}
      {/* ===================================================================== */}
      {booking.confirmed ? (
        <main className="w-full max-w-2xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-10 pb-20 pb-safe relative z-20 flex-1 flex flex-col justify-center">
          <div className="animate-fade-in-slide space-y-6">
            {/* OFFICIAL BIRTHDAY TICKET CARD */}
            <div className="relative rounded-[2.2rem] bg-[#FFFDF9] border-2 border-[var(--theme-primary)] shadow-2xl overflow-hidden">
              {/* Top Ticket Stub Header in Deep Burgundy */}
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

                <div className="w-20 h-20 rounded-t-full rounded-b-2xl bg-[#FAF5EC] border-2 border-[#E9C46A] mx-auto flex items-center justify-center mb-3 shadow-md">
                  <GerberaDaisy
                    showStem={false}
                    className="w-16 h-16"
                    interactiveSparks={true}
                  />
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold bg-[#E9C46A] text-[#2E1A1E] shadow-2xs">
                  <Ticket className="w-3.5 h-3.5" />
                  Ticket Oficial #{ticketFolio}
                </span>

                <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-2.5 text-[#FFFDF9]">
                  ¡Feliz Cumpleaños, Mi Amor!
                </h1>
                <p className="text-xs sm:text-sm text-[#F7EAE4]/90 mt-1">
                  10 de Diciembre • Tu elección quedó reservada y confirmada
                </p>
              </div>

              {/* Perforated Dashed Divider Line */}
              <div className="border-b-2 border-dashed border-[var(--theme-primary)]/30 bg-[#FAF5EC] px-6 py-2.5 flex items-center justify-between text-[11px] font-bold text-[var(--theme-primary)]">
                <span>EXPERIENCIA SELECCIONADA</span>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Confirmado
                </span>
              </div>

              {/* Ticket Body: ONLY What Was Selected */}
              <div className="p-6 sm:p-8 space-y-5">
                {/* Package Title Banner */}
                <div className="p-4 rounded-2xl bg-[var(--theme-surface)] border-2 border-[var(--theme-secondary)] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                      Tu Regalo Elegido
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2E1A1E]">
                      {booking.packageType === 'consentida'
                        ? '✨ Paquete Consentida'
                        : '🍷 Paquete Velada Romántica'}
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shrink-0 shadow-xs">
                    {booking.packageType === 'consentida' ? (
                      <Bath className="w-6 h-6 text-[#E9C46A]" />
                    ) : (
                      <Utensils className="w-6 h-6 text-[#E9C46A]" />
                    )}
                  </div>
                </div>

                {/* Selected Itinerary Details */}
                {booking.packageType === 'consentida' ? (
                  <div className="space-y-3">
                    {/* Viernes 11 */}
                    <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#E6D7C8] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shrink-0 font-bold text-xs">
                        Vie 11
                      </div>
                      <div className="flex-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--theme-primary)] block">
                          Viernes 11 • Spa & Cuidado
                        </span>
                        <h3 className="font-serif font-bold text-base sm:text-lg text-[#2E1A1E]">
                          {booking.spaTreatment}
                        </h3>
                        <p className="text-xs font-bold text-[var(--theme-primary)] mt-0.5 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          Horario: {booking.friday11Time}
                        </p>
                      </div>
                    </div>

                    {/* Sábado 12 */}
                    <div className="p-4 rounded-2xl bg-[#EDF3EC] border border-[#B2CBB3] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#48634E] text-[#FFFDF9] flex items-center justify-center shrink-0 font-bold text-xs">
                        Sáb 12
                      </div>
                      <div className="flex-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[#48634E] block">
                          Sábado 12 • Tus Manos
                        </span>
                        <h3 className="font-serif font-bold text-base sm:text-lg text-[#2E1A1E]">
                          Cita de Manicure 💅
                        </h3>
                        <p className="text-xs font-bold text-[#48634E] mt-0.5 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          Horario: {booking.saturday12ManicureTime}
                        </p>
                      </div>
                    </div>

                    {/* Domingo 13: Tarde relajante con Jacuzzi */}
                    <div className="p-4 rounded-2xl bg-[var(--theme-primary)] text-[#FFFDF9] border-2 border-[#E9C46A] flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#FAF5EC] flex items-center justify-center shrink-0 border border-[#E9C46A]">
                        <JacuzziIllustration className="w-9 h-9" />
                      </div>
                      <div className="flex-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[#E9C46A] block">
                          Domingo 13 • Jacuzzi & Relax
                        </span>
                        <h3 className="font-serif font-bold text-base sm:text-lg text-[#FFFDF9]">
                          "Tarde relajante" • Jacuzzi
                        </h3>
                        <p className="text-xs text-[#F7EAE4] mt-0.5">
                          🛁 Jacuzzi, velas y 💋 muchos besos
                        </p>
                      </div>
                    </div>

                    {/* Requisitos y Código de Vestimenta: Consentida */}
                    <div className="p-4 rounded-2xl bg-[#F7EAE4] border-2 border-[var(--theme-secondary)] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shrink-0">
                        <Shirt className="w-5 h-5 text-[#E9C46A]" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--theme-primary)] block">
                          Requisitos & Código de Vestimenta
                        </span>
                        <p className="text-xs sm:text-sm text-[#2E1A1E]">
                          <strong>Requisitos:</strong> Ganas de relajarse ✨
                        </p>
                        <p className="text-xs sm:text-sm text-[#2E1A1E]">
                          <strong>Código de vestimenta:</strong> Ropa sexy y cómoda 👗
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Domingo 13 a las 3:00 PM */}
                    <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#E6D7C8] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shrink-0 font-bold text-xs">
                        Dom 13
                      </div>
                      <div className="flex-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--theme-primary)] block">
                          Fecha y Horario de nuestra Velada
                        </span>
                        <h3 className="font-serif font-bold text-base sm:text-lg text-[#2E1A1E]">
                          Domingo 13 a las 3:00 de la tarde
                        </h3>
                      </div>
                    </div>

                    {/* Lugar elegido */}
                    <div className="p-4 rounded-2xl bg-[#EDF3EC] border border-[#B2CBB3] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#48634E] text-[#FFFDF9] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[#48634E] block">
                          Lugar elegido para ir a comer
                        </span>
                        <h3 className="font-serif font-bold text-base sm:text-lg text-[#2E1A1E]">
                          🍽️ {booking.restaurantPlace}
                        </h3>
                      </div>
                    </div>

                    {/* Requisitos y Código de Vestimenta: Velada */}
                    <div className="p-4 rounded-2xl bg-[#F7EAE4] border-2 border-[var(--theme-secondary)] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shrink-0">
                        <Shirt className="w-5 h-5 text-[#E9C46A]" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--theme-primary)] block">
                          Requisitos & Código de Vestimenta
                        </span>
                        <p className="text-xs sm:text-sm text-[#2E1A1E]">
                          <strong>Requisitos:</strong> Ganas de divertirse ✨
                        </p>
                        <p className="text-xs sm:text-sm text-[#2E1A1E]">
                          <strong>Código de vestimenta:</strong> Ropa elegante para la cena 👗
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Her Special Wish / Desire if entered */}
                <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-dashed border-[var(--theme-primary)]/40 space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] flex items-center gap-1.5">
                    <Stars className="w-3.5 h-3.5" />
                    Tu deseo o algo especial para ti:
                  </span>
                  <p className="font-serif italic text-sm text-[#2E1A1E]">
                    "
                    {booking.loveNote.trim()
                      ? booking.loveNote.trim()
                      : 'Disfrutar mucho nuestro día juntos ♥'}
                    "
                  </p>
                </div>

                {/* Actions: Download Ticket Image + Modify + Back */}
                <div className="pt-3 border-t border-[#E6D7C8] flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => updateBooking({ confirmed: false })}
                    className="text-xs font-semibold text-stone-500 hover:text-[var(--theme-primary)] flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Modificar mi elección</span>
                  </button>

                  <div className="flex flex-col xs:flex-row items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleDownloadTicketPng}
                      className="w-full xs:w-auto px-4 py-2.5 rounded-xl bg-[#FAF5EC] border border-[var(--theme-primary)] text-[var(--theme-primary)] text-xs font-bold shadow-2xs hover:bg-[var(--theme-surface)] transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Descargar Imagen del Ticket</span>
                    </button>

                    <button
                      type="button"
                      onClick={onBackToHero}
                      className="w-full xs:w-auto px-5 py-2.5 rounded-xl bg-[var(--theme-primary)] text-[#FFFDF9] text-xs font-bold shadow-sm hover:opacity-95 transition cursor-pointer"
                    >
                      Volver al Inicio
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* =================================================================== */
        /* 3. NOT CONFIRMED YET -> INTERACTIVE SELECTION VIEW                  */
        /* =================================================================== */
        <main className="w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-7 pb-20 pb-safe space-y-6 sm:space-y-9 relative z-20 flex-1">
          {/* HERO BANNER: Feliz Cumpleaños 10 de Diciembre */}
          <section className="relative rounded-[2rem] bg-[var(--theme-primary)] text-[#FFFDF9] p-5 sm:p-8 lg:p-10 shadow-xl border-2 border-[var(--theme-primary)] overflow-hidden">
            <div className="absolute top-3 left-3 opacity-80 pointer-events-none">
              <DaisyFlower className="w-7 h-7 sm:w-9 sm:h-9" />
            </div>
            <div className="absolute bottom-3 right-3 opacity-80 pointer-events-none">
              <RoseFlower className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>

            <div className="max-w-3xl mx-auto text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] uppercase tracking-widest font-bold bg-[#E9C46A] text-[#2E1A1E]">
                <Gift className="w-3.5 h-3.5" />
                10 de Diciembre • ¡Feliz Cumpleaños!
              </span>

              <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                ¿Cómo quieres que te consienta por tu cumpleaños?
              </h1>

              <SquiggleWave
                className="w-28 h-3 mx-auto text-[#E9C46A]"
                color="#E9C46A"
              />

              <p className="text-xs sm:text-sm lg:text-base text-[#F7EAE4]/90 max-w-xl mx-auto leading-relaxed">
                Elige entre el{' '}
                <strong className="text-[#E9C46A]">Paquete Consentida</strong>{' '}
                (Viernes 11, Sábado 12 y Domingo 13 con Jacuzzi) o el{' '}
                <strong className="text-[#F1B5B8]">Paquete Velada</strong>{' '}
                (Domingo 13 a las 3:00 de la tarde).
              </p>

              {/* Big Mode Selector Buttons */}
              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                <button
                  type="button"
                  onClick={() => handleSelectPackage('consentida')}
                  className={`p-3.5 sm:p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 ${
                    booking.packageType === 'consentida'
                      ? 'bg-[#FFFDF9] text-[#2E1A1E] border-[#E9C46A] shadow-lg scale-[1.02]'
                      : 'bg-[#FFFDF9]/10 text-[#FFFDF9] border-[#FFFDF9]/25 hover:bg-[#FFFDF9]/20'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      booking.packageType === 'consentida'
                        ? 'bg-[var(--theme-primary)] text-[#FFFDF9]'
                        : 'bg-[#FFFDF9]/15 text-[#E9C46A]'
                    }`}
                  >
                    <Bath className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase tracking-wider font-bold opacity-80 block">
                      Opción 1 • Spa, Manicure & Jacuzzi
                    </span>
                    <span className="font-serif font-bold text-base sm:text-lg block truncate">
                      Paquete Consentida
                    </span>
                  </div>
                  {booking.packageType === 'consentida' && (
                    <CheckCircle2 className="w-5 h-5 text-[var(--theme-primary)] shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPackage('cena')}
                  className={`p-3.5 sm:p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 ${
                    booking.packageType === 'cena'
                      ? 'bg-[#FFFDF9] text-[#2E1A1E] border-[#E9C46A] shadow-lg scale-[1.02]'
                      : 'bg-[#FFFDF9]/10 text-[#FFFDF9] border-[#FFFDF9]/25 hover:bg-[#FFFDF9]/20'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      booking.packageType === 'cena'
                        ? 'bg-[var(--theme-accent-dark)] text-[#FFFDF9]'
                        : 'bg-[#FFFDF9]/15 text-[#F1B5B8]'
                    }`}
                  >
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase tracking-wider font-bold opacity-80 block">
                      Opción 2 • Domingo a las 3:00 PM
                    </span>
                    <span className="font-serif font-bold text-base sm:text-lg block truncate">
                      Paquete Velada
                    </span>
                  </div>
                  {booking.packageType === 'cena' && (
                    <CheckCircle2 className="w-5 h-5 text-[var(--theme-accent-dark)] shrink-0" />
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* FLOW 1: PAQUETE CONSENTIDA */}
          {booking.packageType !== 'cena' && (
            <div className="animate-fade-in-slide space-y-6 sm:space-y-8">
              <div className="text-center space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold bg-[var(--theme-surface)] text-[var(--theme-primary)] border border-[var(--theme-secondary)]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Paquete Consentida • Viernes 11, Sábado 12 y Domingo 13
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2E1A1E]">
                  Armemos tu Fin de Semana Consentida
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                {/* STEP 1: VIERNES 11 */}
                <div className="bg-[#FFFDF9] rounded-[2rem] p-5 sm:p-6 border-2 border-[var(--theme-primary)] shadow-lg flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#E6D7C8] pb-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                          Paso 1 • Viernes 11
                        </span>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2E1A1E]">
                          Masaje o Facial
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--theme-primary)] text-[#FFFDF9]">
                        Vie 11
                      </span>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#2E1A1E] block">
                        Elige 1 de los 3 tratamientos:
                      </label>
                      <div className="grid grid-cols-1 gap-2.5">
                        {SPA_TREATMENTS.map((item) => {
                          const isSelected = booking.spaTreatment === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() =>
                                updateBooking({
                                  packageType: 'consentida',
                                  spaTreatment: item.id,
                                })
                              }
                              className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-start gap-3 ${
                                isSelected
                                  ? 'bg-[var(--theme-surface)] border-[var(--theme-primary)] shadow-md scale-[1.01]'
                                  : 'bg-[#FAF5EC]/70 border-[#E6D7C8] hover:border-[var(--theme-secondary)]'
                              }`}
                            >
                              <div
                                className="w-10 h-11 rounded-t-full rounded-b-xl flex items-center justify-center shrink-0 border border-[var(--theme-primary)]/30"
                                style={{ backgroundColor: item.archBg }}
                              >
                                {item.id === 'Masaje relajante' && (
                                  <RoseFlower className="w-5 h-5" />
                                )}
                                {item.id === 'Masaje descontracturante' && (
                                  <TulipFlower className="w-5 h-5" />
                                )}
                                {item.id === 'Facial' && (
                                  <DaisyFlower className="w-5 h-5" />
                                )}
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="font-serif font-bold text-sm text-[#2E1A1E]">
                                    {item.title}
                                  </span>
                                  {isSelected && (
                                    <span className="w-5 h-5 rounded-full bg-[var(--theme-primary)] text-white flex items-center justify-center shrink-0">
                                      <Check className="w-3 h-3" />
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-stone-600 mt-0.5 leading-snug">
                                  {item.subtitle}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Friday 11 Hours: 12:00 PM to 5:00 PM */}
                    <div className="space-y-2 pt-2 border-t border-[#E6D7C8]">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#2E1A1E] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[var(--theme-primary)]" />
                          <span>Horario del Viernes 11:</span>
                        </label>
                        <span className="text-[10px] font-semibold text-stone-500">
                          12:00 PM a 5:00 PM
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {FRIDAY_11_HOURS.map((hour) => {
                          const isHourSelected = booking.friday11Time === hour;
                          return (
                            <button
                              key={hour}
                              type="button"
                              onClick={() =>
                                updateBooking({
                                  packageType: 'consentida',
                                  friday11Time: hour,
                                })
                              }
                              className={`py-2.5 px-2 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer flex flex-col items-center justify-center ${
                                isHourSelected
                                  ? 'bg-[var(--theme-primary)] text-[#FFFDF9] border-[var(--theme-primary)] shadow-sm scale-105'
                                  : 'bg-[#FAF5EC] text-[#2E1A1E] border-[#E6D7C8] hover:border-[var(--theme-secondary)]'
                              }`}
                            >
                              <span>{hour}</span>
                              <span
                                className={`text-[9px] font-normal ${
                                  isHourSelected
                                    ? 'text-[#E9C46A]'
                                    : 'text-stone-400'
                                }`}
                              >
                                Viernes 11
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#FAF5EC] border border-[#E6D7C8] text-xs flex items-center justify-between">
                    <span className="text-stone-600 font-medium">
                      Viernes 11:
                    </span>
                    <span className="font-bold text-[var(--theme-primary)]">
                      {booking.spaTreatment} • {booking.friday11Time}
                    </span>
                  </div>
                </div>

                {/* STEP 2: SÁBADO 12 (Manicure 2:00 PM to 5:00 PM) */}
                <div className="bg-[#FFFDF9] rounded-[2rem] p-5 sm:p-6 border-2 border-[#6E8B74] shadow-lg flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#E6D7C8] pb-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[#48634E] block">
                          Paso 2 • Sábado 12
                        </span>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2E1A1E]">
                          Manicure 💅
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#48634E] text-[#FFFDF9]">
                        Sáb 12
                      </span>
                    </div>

                    <div className="rounded-t-[3rem] rounded-b-2xl bg-[#EDF3EC] border-2 border-[#B2CBB3] p-5 text-center space-y-2">
                      <div className="w-14 h-14 rounded-full bg-[#FFFDF9] mx-auto flex items-center justify-center shadow-xs border border-[#B2CBB3]">
                        <SakuraFlower className="w-8 h-8" />
                      </div>
                      <h4 className="font-serif font-bold text-base sm:text-lg text-[#2E1A1E]">
                        Cita de Manicure
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        Elige el horario del sábado 12 (de 2:00 PM a 5:00 PM)
                        que te quede más cómodo.
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#2E1A1E] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#48634E]" />
                          <span>Horario del Sábado 12:</span>
                        </label>
                        <span className="text-[10px] font-semibold text-stone-500">
                          2:00 PM a 5:00 PM
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {SATURDAY_12_MANICURE_HOURS.map((hour) => {
                          const isHourSelected =
                            booking.saturday12ManicureTime === hour;
                          return (
                            <button
                              key={hour}
                              type="button"
                              onClick={() =>
                                updateBooking({
                                  packageType: 'consentida',
                                  saturday12ManicureTime: hour,
                                })
                              }
                              className={`py-3 px-3 rounded-2xl text-xs font-bold border-2 transition-all cursor-pointer flex flex-col items-center justify-center ${
                                isHourSelected
                                  ? 'bg-[#48634E] text-[#FFFDF9] border-[#48634E] shadow-md scale-105'
                                  : 'bg-[#FAF5EC] text-[#2E1A1E] border-[#E6D7C8] hover:border-[#6E8B74]'
                              }`}
                            >
                              <span className="text-sm">{hour}</span>
                              <span
                                className={`text-[9.5px] font-normal mt-0.5 ${
                                  isHourSelected
                                    ? 'text-[#EDF3EC]'
                                    : 'text-stone-500'
                                }`}
                              >
                                Sábado 12
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#EDF3EC]/70 border border-[#B2CBB3] text-xs flex items-center justify-between">
                    <span className="text-stone-600 font-medium">
                      Sábado 12:
                    </span>
                    <span className="font-bold text-[#48634E]">
                      Manicure • {booking.saturday12ManicureTime}
                    </span>
                  </div>
                </div>

                {/* STEP 3: DOMINGO 13 ("Tarde relajante" con Jacuzzi, velas y muchos besos) */}
                <div className="bg-[var(--theme-primary)] text-[#FFFDF9] rounded-[2rem] p-5 sm:p-6 border-2 border-[#E9C46A] shadow-xl flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#FFFDF9]/20 pb-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[#E9C46A] block">
                          Paso 3 • Domingo 13
                        </span>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#FFFDF9] flex items-center gap-2">
                          <span>Tarde Relajante</span>
                          <span>🛁</span>
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E9C46A] text-[#2E1A1E]">
                        Dom 13
                      </span>
                    </div>

                    <div className="rounded-t-[3.5rem] rounded-b-3xl bg-[#FAF5EC] text-[#2E1A1E] p-5 text-center space-y-3.5 border-2 border-[#F1B5B8] shadow-inner">
                      {/* Centerpiece Minimalist Jacuzzi Illustration */}
                      <div className="flex items-center justify-center gap-2.5">
                        <DaisyFlower className="w-6 h-6" />
                        <div className="w-16 h-16 rounded-2xl bg-[var(--theme-surface)] flex items-center justify-center border-2 border-[var(--theme-primary)] shadow-xs">
                          <JacuzziIllustration className="w-12 h-12" />
                        </div>
                        <RoseFlower className="w-6 h-6" />
                      </div>

                      <div>
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                          Domingo 13 • Jacuzzi & Relax
                        </span>
                        <h4 className="font-serif text-xl font-bold text-[#2E1A1E] mt-0.5">
                          "Tarde relajante"
                        </h4>
                      </div>

                      <SquiggleWave
                        className="w-20 h-2.5 mx-auto text-[var(--theme-primary)]"
                        color="var(--theme-primary, #682832)"
                      />

                      <div className="grid grid-cols-1 gap-2.5 text-left pt-1">
                        {/* Jacuzzi Card */}
                        <div className="p-3 rounded-2xl bg-white border-2 border-[var(--theme-secondary)] flex items-center gap-3 shadow-2xs">
                          <div className="w-9 h-9 rounded-xl bg-[var(--theme-surface)] flex items-center justify-center shrink-0">
                            <Bath className="w-5 h-5 text-[var(--theme-primary)]" />
                          </div>
                          <div>
                            <span className="text-xs sm:text-sm font-bold text-[#2E1A1E] block">
                              Jacuzzi, velas y muchos besos
                            </span>
                            <span className="text-[11px] text-stone-600">
                              Agua calientita en el jacuzzi, luz de velas y
                              muchos besos juntos ❤️
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#FFFDF9]/15 border border-[#FFFDF9]/25 text-xs text-center font-semibold text-[#F7EAE4]">
                    🛁 Domingo 13: Jacuzzi, velas y muchos besos 💋
                  </div>
                </div>
              </div>

              {/* REQUISITOS & CÓDIGO DE VESTIMENTA BANNER (PAQUETE CONSENTIDA) */}
              <div className="max-w-3xl mx-auto rounded-[2rem] bg-[#FFFDF9] border-2 border-[var(--theme-secondary)] p-5 sm:p-6 shadow-md grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-2xl bg-[#FAF5EC] border border-[#E6D7C8] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[var(--theme-surface)] text-[var(--theme-primary)] flex items-center justify-center shrink-0 border border-[var(--theme-secondary)]">
                    <Smile className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                      Requisitos
                    </span>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#2E1A1E]">
                      Ganas de relajarse ✨
                    </h4>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAF5EC] border border-[#E6D7C8] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shrink-0">
                    <Shirt className="w-5 h-5 text-[#E9C46A]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                      Código de Vestimenta
                    </span>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#2E1A1E]">
                      Ropa sexy y cómoda 👗
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FLOW 2: PAQUETE VELADA (DOMINGO A LAS 3:00 DE LA TARDE) */}
          {booking.packageType === 'cena' && (
            <div className="animate-fade-in-slide space-y-6 sm:space-y-8">
              <div className="text-center space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold bg-[#EDF3EC] text-[#48634E] border border-[#B2CBB3]">
                  <Utensils className="w-3.5 h-3.5" />
                  Paquete Velada • Domingo a las 3:00 de la tarde
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2E1A1E]">
                  Nuestra Velada del Domingo a las 3:00 PM
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 max-w-lg mx-auto">
                  La cita es el <strong>Domingo a las 3:00 de la tarde</strong>.
                  Elige cuál de estos 3 lugares prefieres para ir a comer:
                </p>
              </div>

              <div className="max-w-3xl mx-auto rounded-[2rem] bg-[var(--theme-primary)] text-[#FFFDF9] p-5 sm:p-6 border-2 border-[#E9C46A] shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#E9C46A] text-[#2E1A1E] flex items-center justify-center shrink-0 font-bold shadow-xs">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#E9C46A] block">
                      Día y Hora de la Velada
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold">
                      Domingo 13 • 3:00 de la tarde
                    </h3>
                  </div>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-[#FFFDF9]/15 border border-[#FFFDF9]/30 text-xs font-bold text-[#F7EAE4]">
                  ⏰ Domingo 3:00 PM
                </span>
              </div>

              {/* 1. Itálico, 2. Chili's, 3. Italianni's */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {DINNER_PLACES.map((place, idx) => {
                  const isSelected = booking.restaurantPlace === place.id;
                  return (
                    <div
                      key={place.id}
                      onClick={() =>
                        updateBooking({
                          packageType: 'cena',
                          restaurantPlace: place.id,
                        })
                      }
                      className={`group rounded-[2rem] p-5 transition-all cursor-pointer flex flex-col justify-between border-2 ${
                        isSelected
                          ? 'bg-[#FFFDF9] border-[var(--theme-primary)] shadow-xl scale-[1.02]'
                          : 'bg-[#FFFDF9]/90 border-[#E6D7C8] hover:border-[var(--theme-secondary)] hover:shadow-md'
                      }`}
                    >
                      <div className="space-y-4">
                        <div
                          className="w-full h-36 rounded-t-[4rem] rounded-b-2xl border-2 flex flex-col items-center justify-center p-4 text-center relative"
                          style={{
                            backgroundColor: place.archColor,
                            borderColor: isSelected
                              ? 'var(--theme-primary, #682832)'
                              : '#E6D7C8',
                          }}
                        >
                          {idx === 0 && (
                            <RoseFlower className="w-10 h-10 mb-1" />
                          )}
                          {idx === 1 && (
                            <Sunflower className="w-10 h-10 mb-1" />
                          )}
                          {idx === 2 && (
                            <TulipFlower className="w-10 h-10 mb-1" />
                          )}
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-primary)]">
                            Domingo • 3:00 de la tarde
                          </span>
                        </div>

                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-serif text-xl font-bold text-[#2E1A1E]">
                              {place.name}
                            </h3>
                            {isSelected && (
                              <span className="w-6 h-6 rounded-full bg-[var(--theme-primary)] text-white flex items-center justify-center shrink-0">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-[var(--theme-primary)] mt-0.5">
                            {place.vibe}
                          </p>
                          <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                            {place.specialty}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          updateBooking({
                            packageType: 'cena',
                            restaurantPlace: place.id,
                          });
                        }}
                        className={`mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--theme-primary)] text-white shadow-sm'
                            : 'bg-[#FAF5EC] text-[#2E1A1E] border border-[#E6D7C8] group-hover:bg-[var(--theme-surface)]'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>
                          {isSelected
                            ? `Seleccionado: ${place.id}`
                            : `Elegir ${place.id}`}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* REQUISITOS & CÓDIGO DE VESTIMENTA BANNER (PAQUETE VELADA) */}
              <div className="max-w-3xl mx-auto rounded-[2rem] bg-[#FFFDF9] border-2 border-[#B2CBB3] p-5 sm:p-6 shadow-md grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-2xl bg-[#EDF3EC]/60 border border-[#B2CBB3] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#48634E] text-[#FFFDF9] flex items-center justify-center shrink-0">
                    <Smile className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#48634E] block">
                      Requisitos
                    </span>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#2E1A1E]">
                      Ganas de divertirse ✨
                    </h4>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#EDF3EC]/60 border border-[#B2CBB3] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center shrink-0">
                    <Shirt className="w-5 h-5 text-[#E9C46A]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                      Código de Vestimenta
                    </span>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#2E1A1E]">
                      Ropa elegante para la cena 👗
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =================================================================== */}
          {/* FINAL WISH BOX & GENERATE TICKET BUTTON                             */}
          {/* =================================================================== */}
          <section className="max-w-3xl mx-auto rounded-[2rem] bg-[#FFFDF9] border-2 border-[var(--theme-primary)] p-5 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#E6D7C8] pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--theme-primary)] block">
                  Último Toque Especial
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2E1A1E] flex items-center gap-2">
                  Tu Ticket de Cumpleaños
                  <Heart className="w-5 h-5 text-[var(--theme-primary)] fill-current" />
                </h3>
              </div>
              <Ticket className="w-7 h-7 text-[var(--theme-primary)]" />
            </div>

            {/* Special Wish Input: "Agrega un deseo o algo especial para ti" */}
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-bold text-[#2E1A1E] flex items-center gap-1.5">
                <Stars className="w-4 h-4 text-[var(--theme-primary)]" />
                <span>Agrega un deseo o algo especial para ti:</span>
              </label>
              <textarea
                rows={2}
                value={booking.loveNote}
                onChange={(e) => updateBooking({ loveNote: e.target.value })}
                placeholder="Escribe aquí un deseo de cumpleaños, un antojo o algo especial que quieras para ti..."
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF5EC] border-2 border-[#E6D7C8] text-xs sm:text-sm text-[#2E1A1E] focus:outline-none focus:border-[var(--theme-primary)] resize-none"
              />
            </div>

            {/* Confirm Button */}
            <button
              type="button"
              onClick={handleConfirmAndSendTicket}
              disabled={booking.emailSentStatus === 'sending'}
              className="w-full py-4 px-6 rounded-2xl text-[#FFFDF9] text-sm sm:text-base font-bold shadow-lg hover:opacity-95 active:scale-98 transition flex items-center justify-center gap-2.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--theme-primary, #682832)',
              }}
            >
              <Ticket className="w-5 h-5 text-[#E9C46A]" />
              <span>
                {booking.emailSentStatus === 'sending'
                  ? 'Generando y enviando tu Ticket...'
                  : 'Confirmar y Obtener mi Ticket de Cumpleaños'}
              </span>
            </button>
          </section>
        </main>
      )}

      {/* 4. EDITORIAL SCALLOPED FOOTER */}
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
