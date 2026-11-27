import React, { useState } from 'react';
import { CoupleConfig, Memory, ChecklistItem, MysteryClue } from '../types';
import { HeaderNav } from '../components/HeaderNav';
import { CartaDigital } from '../components/CartaDigital';
import { CalendarioEspecial } from '../components/CalendarioEspecial';
import { CoordenadasCita } from '../components/CoordenadasCita';
import { CancionEspecial } from '../components/CancionEspecial';
import { ScallopDivider, SquiggleWave } from '../components/FloralIcons';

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
  const [activeTab, setActiveTab] = useState<
    'all' | 'carta' | 'calendario' | 'cita' | 'musica'
  >('all');

  return (
    <div className="min-h-screen bg-nectar-grid flex flex-col justify-between transition-opacity duration-700 opacity-100">
      {/* Persistent Floating Navigation with Scalloped Editorial Header */}
      <HeaderNav
        coupleConfig={coupleConfig}
        onBackToHero={onBackToHero}
        onOpenColorPalette={onOpenColorPalette}
        petalsEnabled={true}
        onTogglePetals={() => {}}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Responsive Content Container: single column on mobile, multi-column grid on desktop when viewing 'all' */}
      <main className="w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-8 pb-20 pb-safe relative z-20 flex-1">
        <div
          key={activeTab}
          className={`animate-fade-in-slide ${
            activeTab === 'all'
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start'
              : 'max-w-xl mx-auto space-y-8'
          }`}
        >
          {/* Left Column on Desktop (7 cols) */}
          <div
            className={
              activeTab === 'all'
                ? 'lg:col-span-7 space-y-8'
                : 'space-y-8'
            }
          >
            {(activeTab === 'all' || activeTab === 'carta') && (
              <CartaDigital
                coupleConfig={coupleConfig}
                memories={memories}
                onSelectMemory={onSelectMemory}
              />
            )}

            {(activeTab === 'all' || activeTab === 'cita') && (
              <CoordenadasCita
                checklist={checklist}
                clues={clues}
                onToggleChecklist={onToggleChecklist}
              />
            )}
          </div>

          {/* Right Column on Desktop (5 cols) */}
          <div
            className={
              activeTab === 'all'
                ? 'lg:col-span-5 space-y-8'
                : 'space-y-8'
            }
          >
            {(activeTab === 'all' || activeTab === 'calendario') && (
              <CalendarioEspecial coupleConfig={coupleConfig} />
            )}

            {(activeTab === 'all' || activeTab === 'musica') && (
              <CancionEspecial
                coupleConfig={coupleConfig}
                isAudioPlaying={isAudioPlaying}
                onToggleAudio={onToggleAudio}
              />
            )}
          </div>
        </div>
      </main>

      {/* Editorial Footer */}
      <footer className="w-full bg-[var(--theme-primary)] text-[#FFFDF9] mt-8">
        <ScallopDivider
          className="w-full h-3.5 sm:h-4"
          fill="var(--theme-bg, #FAF5EC)"
        />
        <div className="max-w-5xl mx-auto px-4 py-5 text-center space-y-1">
          <div className="flex items-center justify-center gap-3">
            <SquiggleWave
              className="w-14 h-2.5 text-[#F1B5B8]"
              color="#F1B5B8"
            />
            <p className="font-script text-2xl sm:text-3xl text-[#F7EAE4]">
              Gracias por caminar a mi lado
            </p>
            <SquiggleWave
              className="w-14 h-2.5 text-[#F1B5B8]"
              color="#F1B5B8"
            />
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#F1B5B8]/80 font-semibold">
            Cita • 14 de Septiembre de 2026
          </p>
        </div>
      </footer>
    </div>
  );
};
