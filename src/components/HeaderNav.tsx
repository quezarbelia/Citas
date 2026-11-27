import React from 'react';
import { Palette, Sparkles, ArrowLeft } from 'lucide-react';
import { CoupleConfig } from '../types';
import { ScallopDivider } from './FloralIcons';

interface HeaderNavProps {
  coupleConfig: CoupleConfig;
  onBackToHero: () => void;
  onOpenColorPalette: () => void;
  petalsEnabled?: boolean;
  onTogglePetals: () => void;
  activeTab: 'all' | 'carta' | 'calendario' | 'cita' | 'musica';
  setActiveTab: (tab: 'all' | 'carta' | 'calendario' | 'cita' | 'musica') => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  coupleConfig,
  onBackToHero,
  onOpenColorPalette,
  petalsEnabled = true,
  onTogglePetals,
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="sticky top-0 z-40">
      <header className="backdrop-blur-md bg-[var(--theme-surface)]/95 px-3.5 sm:px-8 py-2.5 pt-safe transition-all">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
          {/* Left: Return Shortcut & Anniversary Info */}
          <div className="flex items-center gap-2.5">
            <button
              id="nav-hero-shortcut"
              onClick={onBackToHero}
              className="w-9 h-9 rounded-full bg-[#FFFDF9] flex items-center justify-center border-2 border-[var(--theme-primary)] text-[var(--theme-primary)] shadow-2xs hover:scale-105 active:scale-95 transition cursor-pointer touch-manipulation"
              title="Volver a la flor"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="leading-tight">
              <span className="font-serif text-xs sm:text-base font-bold text-[#2E1A1E] tracking-tight block">
                {coupleConfig.anniversaryDisplay}
              </span>
              <span className="text-[9.5px] sm:text-[10.5px] text-[var(--theme-primary)] uppercase tracking-widest block font-bold">
                Nuestra Cita • {coupleConfig.initials}
              </span>
            </div>
          </div>

          {/* Right: Palette & Petals */}
          <div className="flex items-center gap-1.5">
            <button
              id="nav-palette-btn"
              onClick={onOpenColorPalette}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--theme-primary)] text-[#FFFDF9] flex items-center justify-center transition shadow-xs active:scale-90 cursor-pointer touch-manipulation"
              title="Personalizar Paleta de Colores"
            >
              <Palette className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            <button
              id="nav-petals-btn"
              onClick={onTogglePetals}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition shadow-xs active:scale-90 cursor-pointer touch-manipulation ${
                petalsEnabled
                  ? 'bg-[#FFFDF9] border-[var(--theme-primary)] text-[var(--theme-primary)]'
                  : 'bg-white/85 border-stone-200 text-stone-400 hover:text-stone-700'
              }`}
              title={
                petalsEnabled
                  ? 'Pétalos flotantes activos'
                  : 'Activar lluvia de pétalos'
              }
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>

        {/* Screen / Chapter Tabs */}
        <div className="max-w-5xl mx-auto mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar text-[11px] sm:text-xs snap-x touch-manipulation">
          {(
            [
              { id: 'all', label: 'Todo' },
              { id: 'carta', label: 'Carta & Fotos' },
              { id: 'calendario', label: 'Calendario' },
              { id: 'cita', label: 'Coordenadas' },
              { id: 'musica', label: 'Canción' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1 rounded-full whitespace-nowrap transition cursor-pointer snap-start touch-manipulation font-semibold border ${
                activeTab === tab.id
                  ? 'bg-[var(--theme-primary)] text-[#FFFDF9] border-[var(--theme-primary)] shadow-2xs'
                  : 'bg-[#FFFDF9] text-stone-700 border-[#E6D7C8] hover:border-[var(--theme-secondary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>
      <ScallopDivider
        className="w-full h-3 -mt-px"
        fill="var(--theme-surface, #F7EAE4)"
      />
    </div>
  );
};
