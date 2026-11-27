import React, { useState } from 'react';
import { CoupleConfig, Memory, ChecklistItem, MysteryClue } from '../types';
import { HeaderNav } from '../components/HeaderNav';
import { CartaDigital } from '../components/CartaDigital';
import { CalendarioEspecial } from '../components/CalendarioEspecial';
import { CoordenadasCita } from '../components/CoordenadasCita';
import { CancionEspecial } from '../components/CancionEspecial';

interface Cita14SeptiembrePageProps {
  coupleConfig: CoupleConfig;
  memories: Memory[];
  checklist: ChecklistItem[];
  clues: MysteryClue[];
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  onToggleChecklist: (id: string) => void;
  onSelectMemory: (mem: Memory) => void;
  onBackToHero: () => void;
  onOpenColorPalette: () => void;
}

export const Cita14SeptiembrePage: React.FC<Cita14SeptiembrePageProps> = ({
  coupleConfig,
  memories,
  checklist,
  clues,
  isAudioPlaying,
  onToggleAudio,
  onToggleChecklist,
  onSelectMemory,
  onBackToHero,
  onOpenColorPalette,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'carta' | 'calendario' | 'cita' | 'musica'>('all');

  return (
    <div className="transition-opacity duration-700 opacity-100">
      {/* Persistent Floating Navigation with Floral and Palette controls */}
      <HeaderNav
        coupleConfig={coupleConfig}
        onBackToHero={onBackToHero}
        onOpenColorPalette={onOpenColorPalette}
        petalsEnabled={true}
        onTogglePetals={() => {}}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Content Container with Safe Area Padding */}
      <main className="max-w-md mx-auto px-3.5 sm:px-4 pt-4 sm:pt-6 pb-28 pb-safe space-y-8 sm:space-y-10 relative z-20">
        <div key={activeTab} className="animate-fade-in-slide space-y-8 sm:space-y-10">
          {/* Chapter 1: Carta Digital y Recuerdos Polaroid con Flores */}
          {(activeTab === 'all' || activeTab === 'carta') && (
            <CartaDigital
              coupleConfig={coupleConfig}
              memories={memories}
              onSelectMemory={onSelectMemory}
            />
          )}

          {/* Chapter 2: Calendario Especial con Guirnalda Botánica */}
          {(activeTab === 'all' || activeTab === 'calendario') && (
            <CalendarioEspecial coupleConfig={coupleConfig} />
          )}

          {/* Chapter 3: Coordenadas de la Cita con Pistas Florales y Paleta Vestimenta */}
          {(activeTab === 'all' || activeTab === 'cita') && (
            <CoordenadasCita
              checklist={checklist}
              clues={clues}
              onToggleChecklist={onToggleChecklist}
            />
          )}

          {/* Chapter 4: Canción Especial con Bloqueo Temporal y Girasoles */}
          {(activeTab === 'all' || activeTab === 'musica') && (
            <CancionEspecial
              coupleConfig={coupleConfig}
              isAudioPlaying={isAudioPlaying}
              onToggleAudio={onToggleAudio}
            />
          )}
        </div>

        {/* App Footer */}
        <footer className="text-center pt-6 pb-4 space-y-2 border-t border-[var(--theme-secondary)]/20 text-stone-500">
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-12 bg-[var(--theme-secondary)]/40" />
            <p className="font-script text-2xl sm:text-3xl text-[var(--theme-primary)]">
              Gracias por caminar a mi lado
            </p>
            <div className="h-[1px] w-12 bg-[var(--theme-secondary)]/40" />
          </div>
          <p className="text-xs text-stone-500 font-medium tracking-wide">
            Cita • 14 de septiembre de 2026
          </p>
        </footer>
      </main>
    </div>
  );
};
