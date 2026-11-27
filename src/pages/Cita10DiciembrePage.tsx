import React, { useState } from 'react';
import {
  Sparkles,
  Utensils,
  Heart,
  Check,
  ArrowLeft,
  ArrowRight,
  Palette,
  CalendarHeart,
  Gem,
  Star,
  Wine,
  Smile,
  RefreshCw,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CoupleConfig } from '../types';
import {
  RoseFlower,
  SakuraFlower,
  OrchidFlower,
  LavenderFlower,
  FloralDivider,
  DaisyFlower,
} from '../components/FloralIcons';

interface Cita10DiciembrePageProps {
  coupleConfig: CoupleConfig;
  onBackToHero: () => void;
  onOpenColorPalette: () => void;
}

type PackageOptionId = 'consentida' | 'cena';

export const Cita10DiciembrePage: React.FC<Cita10DiciembrePageProps> = ({
  coupleConfig,
  onBackToHero,
  onOpenColorPalette,
}) => {
  const [selectedPackage, setSelectedPackage] = useState<PackageOptionId | null>(() => {
    const saved = localStorage.getItem('cita_10_dic_paquete');
    return saved === 'consentida' || saved === 'cena' ? saved : null;
  });

  const [confirmedPackage, setConfirmedPackage] = useState<PackageOptionId | null>(() => {
    const saved = localStorage.getItem('cita_10_dic_confirmado');
    return saved === 'consentida' || saved === 'cena' ? saved : null;
  });

  // Sub-choice inside Paquete Consentida: Masaje relajante, descontracturante o Facial
  const [spaSpecialty, setSpaSpecialty] = useState<string>(() => {
    return localStorage.getItem('cita_10_dic_spa_specialty') || 'Masaje relajante';
  });

  const handleSelectCard = (pkg: PackageOptionId) => {
    setSelectedPackage(pkg);
    localStorage.setItem('cita_10_dic_paquete', pkg);
  };

  const handleConfirmSelection = (pkg: PackageOptionId) => {
    setSelectedPackage(pkg);
    setConfirmedPackage(pkg);
    localStorage.setItem('cita_10_dic_paquete', pkg);
    localStorage.setItem('cita_10_dic_confirmado', pkg);
    localStorage.setItem('cita_10_dic_spa_specialty', spaSpecialty);

    confetti({
      particleCount: 95,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#6C0820', '#F2AEBC', '#F2DCDB', '#5A86CB', '#D4AF37'],
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetSelection = () => {
    setConfirmedPackage(null);
    localStorage.removeItem('cita_10_dic_confirmado');
  };

  const comparisonRows = [
    {
      aspect: 'Experiencia Principal',
      consentida: 'Spa, cuidado personal y descanso total',
      cena: 'Velada gastronómica en un restaurante especial',
    },
    {
      aspect: 'Incluye',
      consentida: 'Manicure + Masaje (relajante / descontracturante) o Facial + Escapada relajante',
      cena: 'Cena romántica en restaurante + Brindis y postre juntos',
    },
    {
      aspect: 'Ambiente',
      consentida: 'Relajación, serenidad, mimos y desconexión',
      cena: 'Elegante, íntimo, conversación y sabores deliciosos',
    },
    {
      aspect: 'Objetivo del Día',
      consentida: 'Consentirte de pies a cabeza como la reina que eres',
      cena: 'Disfrutar de una noche romántica e inolvidable',
    },
  ];

  return (
    <div className="min-h-screen transition-opacity duration-700 opacity-100">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--theme-bg)]/92 border-b border-[var(--theme-secondary)]/20 px-3.5 sm:px-4 py-2.5 pt-safe transition-all shadow-xs">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToHero}
              className="w-9 h-9 rounded-full bg-[var(--theme-surface)] flex items-center justify-center border border-[var(--theme-secondary)]/30 text-[var(--theme-primary)] shadow-xs hover:scale-105 active:scale-95 transition cursor-pointer touch-manipulation"
              title="Volver al calendario principal"
            >
              <ArrowLeft className="w-4 h-4 text-[var(--theme-primary)]" />
            </button>
            <div className="leading-tight">
              <span className="font-serif text-xs sm:text-sm font-bold text-stone-800 tracking-tight block">
                10 de Diciembre, 2026
              </span>
              <span className="text-[9.5px] sm:text-[10px] text-[var(--theme-primary)] uppercase tracking-widest block font-bold">
                Nuestra Cita • Elige tu Paquete
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenColorPalette}
              className="w-8 h-8 rounded-full bg-white/95 border border-stone-200 text-stone-700 hover:text-[var(--theme-primary)] flex items-center justify-center transition shadow-xs active:scale-90 cursor-pointer touch-manipulation"
              title="Personalizar Paleta de Colores"
            >
              <Palette className="w-3.5 h-3.5 text-[var(--theme-accent)]" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-3.5 sm:px-4 pt-5 sm:pt-7 pb-28 pb-safe space-y-6 sm:space-y-8 relative z-20">
        {/* IF USER ALREADY CONFIRMED A PACKAGE -> NEXT STAGE VIEW */}
        {confirmedPackage ? (
          <div className="animate-fade-in-slide space-y-6">
            <div className="relative bg-[#FDFBF7] rounded-3xl p-6 sm:p-8 shadow-xl shadow-stone-200/60 border-2 border-[var(--theme-primary)] overflow-hidden text-center space-y-4">
              <div className="absolute top-3 left-3 opacity-20 pointer-events-none">
                <RoseFlower className="w-12 h-12" />
              </div>
              <div className="absolute bottom-3 right-3 opacity-20 pointer-events-none">
                <SakuraFlower className="w-12 h-12" />
              </div>

              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white shadow-lg border-2 border-white"
                style={{
                  background:
                    'linear-gradient(135deg, var(--theme-primary, #6C0820) 0%, var(--theme-accent-dark, #3D5D91) 100%)',
                }}
              >
                {confirmedPackage === 'consentida' ? (
                  <Sparkles className="w-8 h-8" />
                ) : (
                  <Utensils className="w-8 h-8" />
                )}
              </div>

              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] uppercase tracking-widest font-bold bg-[var(--theme-surface)] text-[var(--theme-primary)] border border-[var(--theme-secondary)]/40">
                  <Heart className="w-3 h-3 fill-current" />
                  Elección Confirmada • 10 de Diciembre
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-800 pt-1">
                  {confirmedPackage === 'consentida' ? 'Paquete Consentida' : 'Paquete Cena'}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                  {confirmedPackage === 'consentida'
                    ? '¡Excelente elección, mi amor! Prepárate para un día entero diseñado para mimarte, relajarte y consentirte como te mereces.'
                    : '¡Maravillosa elección, mi amor! Prepárate para una velada mágica y deliciosa en un restaurante especial para nosotros.'}
                </p>
              </div>

              {/* Summary of Chosen Package Details */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[var(--theme-secondary)]/40 text-left space-y-3 shadow-xs">
                <h3 className="font-serif font-bold text-sm sm:text-base text-stone-800 flex items-center gap-2">
                  <Star className="w-4 h-4 text-[var(--theme-primary)] fill-current" />
                  <span>Lo que incluye tu cita del 10 de Diciembre:</span>
                </h3>

                {confirmedPackage === 'consentida' ? (
                  <ul className="space-y-2.5 text-xs sm:text-[13.5px] text-stone-700">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[var(--theme-surface)] text-[var(--theme-primary)] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <strong className="text-stone-900">Manicure:</strong> Para que tus manos luzcan hermosas y te sientas radiante.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[var(--theme-surface)] text-[var(--theme-primary)] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <strong className="text-stone-900">
                          {spaSpecialty}
                        </strong>{' '}
                        <span className="text-stone-500">(de entre Masaje relajante, descontracturante o Facial)</span>: Para liberar todo el estrés y renovar tu energía.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[var(--theme-surface)] text-[var(--theme-primary)] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <strong className="text-stone-900">Escapada relajante:</strong> Tiempo juntos en paz y armonía para descansar abrazaditos.
                      </div>
                    </li>
                  </ul>
                ) : (
                  <ul className="space-y-2.5 text-xs sm:text-[13.5px] text-stone-700">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[var(--theme-surface)] text-[var(--theme-primary)] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <strong className="text-stone-900">Cena en un restaurante:</strong> Una reservación especial para disfrutar de platillos deliciosos juntos.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[var(--theme-surface)] text-[var(--theme-primary)] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <strong className="text-stone-900">Velada romántica a solas:</strong> Pláticas bonitas, miradas, brindis y nuestro postre favorito.
                      </div>
                    </li>
                  </ul>
                )}
              </div>

              <FloralDivider className="w-full" />

              <div className="pt-1 flex flex-col sm:flex-row gap-2.5 justify-center">
                <button
                  type="button"
                  onClick={handleResetSelection}
                  className="px-4 py-2.5 rounded-full bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Cambiar de opción / Ver comparativa</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToHero}
                  className="px-5 py-2.5 rounded-full text-white text-xs font-semibold shadow-md hover:shadow-lg transition flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--theme-primary, #6C0820) 0%, var(--theme-accent-dark, #3D5D91) 100%)',
                  }}
                >
                  <CalendarHeart className="w-3.5 h-3.5" />
                  <span>Volver al Calendario</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* SELECTION & COMPARISON VIEW */
          <div className="animate-fade-in-slide space-y-6">
            {/* Hero Intro Card for Dec 10 */}
            <div className="relative bg-[#FDFBF7] rounded-3xl p-5 sm:p-6 shadow-xl shadow-stone-200/60 border border-[#EDE4DA] overflow-hidden text-center space-y-2.5">
              <div className="absolute top-2 left-2 opacity-15 pointer-events-none">
                <OrchidFlower className="w-10 h-10" />
              </div>
              <div className="absolute bottom-2 right-2 opacity-15 pointer-events-none">
                <RoseFlower className="w-10 h-10" />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold bg-[var(--theme-surface)] text-[var(--theme-primary)] border border-[var(--theme-secondary)]/40">
                <CalendarHeart className="w-3.5 h-3.5" />
                Cita del 10 de Diciembre
              </span>

              <h1 className="font-serif text-xl sm:text-2xl font-bold text-stone-800">
                ¿Cómo quieres que te consienta en nuestra cita?
              </h1>
              <p className="text-xs sm:text-[13px] text-stone-600 max-w-md mx-auto leading-relaxed">
                Para este <strong>10 de diciembre</strong> quiero que tú elijas la experiencia que más se te antoje vivir juntos. Revisa las dos opciones y su comparativa abajo.
              </p>
            </div>

            {/* TWO PACKAGE CARDS SIDE BY SIDE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* OPTION 1: PAQUETE CONSENTIDA */}
              <div
                onClick={() => handleSelectCard('consentida')}
                className={`group relative rounded-3xl p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between border-2 overflow-hidden ${
                  selectedPackage === 'consentida'
                    ? 'bg-white shadow-xl scale-[1.01]'
                    : 'bg-white/95 hover:bg-white shadow-md border-stone-200/90 hover:border-[var(--theme-secondary)]'
                }`}
                style={
                  selectedPackage === 'consentida'
                    ? { borderColor: 'var(--theme-primary, #6C0820)' }
                    : {}
                }
              >
                <div className="absolute -top-3 -right-3 opacity-10 pointer-events-none">
                  <SakuraFlower className="w-24 h-24" />
                </div>

                <div className="space-y-3.5">
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-xs"
                      style={{
                        backgroundColor: 'var(--theme-surface, #F2DCDB)',
                        color: 'var(--theme-primary, #6C0820)',
                        borderColor: 'var(--theme-secondary, #F2AEBC)',
                      }}
                    >
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--theme-surface)] text-[var(--theme-primary)] border border-[var(--theme-secondary)]/40">
                      Opción 1 • Spa & Relax
                    </span>
                  </div>

                  <div>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-800">
                      Paquete Consentida
                    </h2>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Un día dedicado a mimarte, cuidarte y relajarnos por completo.
                    </p>
                  </div>

                  {/* Checklist of Included Items */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#FAF5F5] border border-[var(--theme-secondary)]/30">
                      <span className="w-5 h-5 rounded-full bg-[var(--theme-primary)] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <div>
                        <span className="text-xs font-bold text-stone-800 block">
                          Manicure
                        </span>
                        <span className="text-[11px] text-stone-600">
                          Cuidado y diseño hermoso para tus manos.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#FAF5F5] border border-[var(--theme-secondary)]/30">
                      <span className="w-5 h-5 rounded-full bg-[var(--theme-primary)] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <div className="flex-1">
                        <span className="text-xs font-bold text-stone-800 block">
                          Masaje relajante o descontracturante o Facial
                        </span>
                        <span className="text-[11px] text-stone-600 block mb-1.5">
                          Elige el tratamiento que tu cuerpo prefiera:
                        </span>
                        {/* Interactive Sub-selector pills */}
                        <div
                          className="flex flex-wrap gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {[
                            'Masaje relajante',
                            'Masaje descontracturante',
                            'Facial',
                          ].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setSpaSpecialty(opt);
                                handleSelectCard('consentida');
                              }}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold transition cursor-pointer border ${
                                spaSpecialty === opt
                                  ? 'bg-[var(--theme-primary)] text-white border-[var(--theme-primary)]'
                                  : 'bg-white text-stone-600 border-stone-200 hover:border-[var(--theme-secondary)]'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#FAF5F5] border border-[var(--theme-secondary)]/30">
                      <span className="w-5 h-5 rounded-full bg-[var(--theme-primary)] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <div>
                        <span className="text-xs font-bold text-stone-800 block">
                          Escapada relajante
                        </span>
                        <span className="text-[11px] text-stone-600">
                          Un momento íntimo y tranquilo para descansar juntos.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleConfirmSelection('consentida');
                  }}
                  className="mt-5 w-full py-3 px-4 rounded-2xl text-white text-xs font-semibold shadow-md hover:shadow-lg active:scale-95 transition flex items-center justify-center gap-2 cursor-pointer"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--theme-primary, #6C0820) 0%, #9E1432 100%)',
                  }}
                >
                  <span>Elegir Paquete Consentida</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* OPTION 2: PAQUETE CENA */}
              <div
                onClick={() => handleSelectCard('cena')}
                className={`group relative rounded-3xl p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between border-2 overflow-hidden ${
                  selectedPackage === 'cena'
                    ? 'bg-white shadow-xl scale-[1.01]'
                    : 'bg-white/95 hover:bg-white shadow-md border-stone-200/90 hover:border-[var(--theme-secondary)]'
                }`}
                style={
                  selectedPackage === 'cena'
                    ? { borderColor: 'var(--theme-accent-dark, #3D5D91)' }
                    : {}
                }
              >
                <div className="absolute -top-3 -right-3 opacity-10 pointer-events-none">
                  <LavenderFlower className="w-24 h-24" />
                </div>

                <div className="space-y-3.5">
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-xs"
                      style={{
                        backgroundColor: '#EDF2FA',
                        color: 'var(--theme-accent-dark, #3D5D91)',
                        borderColor: 'var(--theme-accent, #5A86CB)',
                      }}
                    >
                      <Utensils className="w-6 h-6" />
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                      style={{
                        backgroundColor: '#EDF2FA',
                        color: 'var(--theme-accent-dark, #3D5D91)',
                        borderColor: 'var(--theme-accent, #5A86CB)',
                      }}
                    >
                      Opción 2 • Velada Gourmet
                    </span>
                  </div>

                  <div>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-800">
                      Paquete Cena
                    </h2>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Una noche romántica y deliciosa en un restaurante especial.
                    </p>
                  </div>

                  {/* Checklist of Included Items */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#F5F8FC] border border-[#5A86CB]/25">
                      <span
                        className="w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: 'var(--theme-accent-dark, #3D5D91)' }}
                      >
                        <Check className="w-3 h-3" />
                      </span>
                      <div>
                        <span className="text-xs font-bold text-stone-800 block">
                          Cena en un restaurante
                        </span>
                        <span className="text-[11px] text-stone-600">
                          Reservación especial para disfrutar de una cena deliciosa juntos.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#F5F8FC] border border-[#5A86CB]/25">
                      <span
                        className="w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: 'var(--theme-accent-dark, #3D5D91)' }}
                      >
                        <Wine className="w-3 h-3" />
                      </span>
                      <div>
                        <span className="text-xs font-bold text-stone-800 block">
                          Ambiente Romántico & Brindis
                        </span>
                        <span className="text-[11px] text-stone-600">
                          Una velada mágica para platicar, reír y celebrar nuestro amor.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#F5F8FC] border border-[#5A86CB]/25">
                      <span
                        className="w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: 'var(--theme-accent-dark, #3D5D91)' }}
                      >
                        <Smile className="w-3 h-3" />
                      </span>
                      <div>
                        <span className="text-xs font-bold text-stone-800 block">
                          Postre & Momento Especial
                        </span>
                        <span className="text-[11px] text-stone-600">
                          Cerramos la noche con un toque dulce e inolvidable.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleConfirmSelection('cena');
                  }}
                  className="mt-5 w-full py-3 px-4 rounded-2xl text-white text-xs font-semibold shadow-md hover:shadow-lg active:scale-95 transition flex items-center justify-center gap-2 cursor-pointer"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--theme-accent-dark, #3D5D91) 0%, var(--theme-accent, #5A86CB) 100%)',
                  }}
                >
                  <span>Elegir Paquete Cena</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* SIDE-BY-SIDE COMPARISON TABLE */}
            <section className="bg-white rounded-3xl p-4 sm:p-6 shadow-xl shadow-stone-200/50 border border-stone-200/90 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[var(--theme-primary)] font-bold block">
                    Para ayudarte a decidir
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-800 flex items-center gap-1.5">
                    Comparativa de Paquetes
                    <Gem className="w-4 h-4 text-[var(--theme-primary)]" />
                  </h3>
                </div>
                <DaisyFlower className="w-6 h-6" />
              </div>

              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wider">
                      <th className="py-2.5 px-2 text-stone-500 font-bold w-1/4">
                        Detalle
                      </th>
                      <th
                        className="py-2.5 px-2.5 font-bold rounded-tl-xl w-[37.5%]"
                        style={{
                          backgroundColor: 'var(--theme-surface, #F2DCDB)',
                          color: 'var(--theme-primary, #6C0820)',
                        }}
                      >
                        ✨ Paquete Consentida
                      </th>
                      <th
                        className="py-2.5 px-2.5 font-bold rounded-tr-xl w-[37.5%]"
                        style={{
                          backgroundColor: '#EDF2FA',
                          color: 'var(--theme-accent-dark, #3D5D91)',
                        }}
                      >
                        🍽️ Paquete Cena
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-xs">
                    {comparisonRows.map((row) => (
                      <tr key={row.aspect} className="hover:bg-stone-50/70 transition">
                        <td className="py-3 px-2 font-serif font-bold text-stone-700 align-top">
                          {row.aspect}
                        </td>
                        <td className="py-3 px-2.5 text-stone-700 bg-[#FAF5F5]/50 align-top leading-relaxed">
                          {row.consentida}
                        </td>
                        <td className="py-3 px-2.5 text-stone-700 bg-[#F5F8FC]/60 align-top leading-relaxed">
                          {row.cena}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Quick Choose Footer inside Comparison */}
              <div className="pt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleConfirmSelection('consentida')}
                  className="py-2.5 px-3 rounded-xl text-[11.5px] font-bold border transition cursor-pointer flex items-center justify-center gap-1.5 hover:shadow-sm"
                  style={{
                    backgroundColor: 'var(--theme-surface, #F2DCDB)',
                    color: 'var(--theme-primary, #6C0820)',
                    borderColor: 'var(--theme-secondary, #F2AEBC)',
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Quiero Consentida</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmSelection('cena')}
                  className="py-2.5 px-3 rounded-xl text-[11.5px] font-bold border transition cursor-pointer flex items-center justify-center gap-1.5 hover:shadow-sm"
                  style={{
                    backgroundColor: '#EDF2FA',
                    color: 'var(--theme-accent-dark, #3D5D91)',
                    borderColor: 'var(--theme-accent, #5A86CB)',
                  }}
                >
                  <Utensils className="w-3.5 h-3.5" />
                  <span>Quiero Cena</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center pt-4 pb-4 space-y-1.5 border-t border-[var(--theme-secondary)]/20 text-stone-500">
          <p className="font-script text-2xl sm:text-3xl text-[var(--theme-primary)]">
            Siempre pensando en hacerte feliz
          </p>
          <p className="text-xs text-stone-500 font-medium tracking-wide">
            Cita • 10 de diciembre de 2026 • {coupleConfig.initials}
          </p>
        </footer>
      </main>
    </div>
  );
};
