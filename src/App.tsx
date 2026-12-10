import React, { useState, useEffect } from 'react';
import {
  defaultCoupleConfig,
  defaultMemories,
  defaultChecklist,
  defaultClues,
} from './data/storyData';
import {
  CoupleConfig,
  Memory,
  ChecklistItem,
  ThemePalette,
  SpecialDatePageInfo,
  AppRouteId,
} from './types';
import { romanticAudio } from './utils/audioSynth';
import { defaultTheme, applyThemeToDocument } from './utils/theme';
import { HeroScreen } from './components/HeroScreen';
import { Cita14SeptiembrePage } from './pages/Cita14SeptiembrePage';
import { Cita10DiciembrePage } from './pages/Cita10DiciembrePage';
import { CitaDiciembreDiaPage } from './pages/CitaDiciembreDiaPage';
import { MemoryModal } from './components/MemoryModal';
import { PersonalizeModal } from './components/PersonalizeModal';
import { ColorPaletteModal } from './components/ColorPaletteModal';
import { FloatingPetals } from './components/FloatingPetals';

const VALID_ROUTES: AppRouteId[] = [
  'hero',
  'sept-14',
  'dec-10',
  'dec-11',
  'dec-12',
  'dec-13',
];

export default function App() {
  // Active route persisted in sessionStorage so refreshing stays on the current day
  const [activeRoute, setActiveRoute] = useState<AppRouteId>(() => {
    const saved = sessionStorage.getItem('nuestra_historia_active_route');
    return VALID_ROUTES.includes(saved as AppRouteId)
      ? (saved as AppRouteId)
      : 'hero';
  });

  // Color Palette state persisted in localStorage cache
  const [themePalette, setThemePalette] = useState<ThemePalette>(() => {
    const saved = localStorage.getItem('nuestra_historia_theme');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultTheme;
      }
    }
    return defaultTheme;
  });

  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    applyThemeToDocument(themePalette);
  }, [themePalette]);

  const [coupleConfig, setCoupleConfig] = useState<CoupleConfig>(() => {
    const saved = localStorage.getItem('nuestra_historia_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...defaultCoupleConfig,
          ...parsed,
          initials: 'A&G',
          songTitle: 'Una Gerbera...',
          unlockTargetDate: '2026-09-13T16:20:00',
          anniversaryDate: '2026-09-14',
          anniversaryDisplay: '14 de Septiembre, 2026',
          songUrl:
            'https://drive.google.com/file/d/1c--0dxkPz4XxsdUeb9pNEqv3BlWftoIM/view?usp=sharing',
          songCoverUrl: '/cover-una-gerbera.jpg',
          songAudioSrc: '/una-gerbera.mp3',
        };
      } catch {
        return defaultCoupleConfig;
      }
    }
    return defaultCoupleConfig;
  });

  const [memories] = useState<Memory[]>(defaultMemories);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(() => {
    const saved = localStorage.getItem('nuestra_historia_checklist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultChecklist;
      }
    }
    return defaultChecklist;
  });
  const [clues] = useState(defaultClues);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    romanticAudio.setPlayStateListener((playing) => {
      setIsAudioPlaying(playing);
    });
  }, []);

  const handleToggleAudio = () => {
    romanticAudio.toggle();
  };

  const navigateToRoute = (route: AppRouteId) => {
    setActiveRoute(route);
    sessionStorage.setItem('nuestra_historia_active_route', route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDateRoute = (dateInfo: SpecialDatePageInfo) => {
    navigateToRoute(dateInfo.routeId);
  };

  const handleBackToHero = () => {
    navigateToRoute('hero');
  };

  const handleToggleChecklist = (id: string) => {
    setChecklist((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      );
      localStorage.setItem('nuestra_historia_checklist', JSON.stringify(next));
      return next;
    });
  };

  const handleSaveConfig = (newConfig: CoupleConfig) => {
    setCoupleConfig(newConfig);
    localStorage.setItem('nuestra_historia_config', JSON.stringify(newConfig));
  };

  const handleSaveTheme = (newTheme: ThemePalette) => {
    setThemePalette(newTheme);
    applyThemeToDocument(newTheme);
    localStorage.setItem('nuestra_historia_theme', JSON.stringify(newTheme));
  };

  return (
    <div
      className="min-h-screen font-sans antialiased relative transition-colors duration-500"
      style={{
        backgroundColor: 'var(--theme-bg, #FAF5EC)',
        color: 'var(--theme-text, #2E1A1E)',
      }}
    >
      {/* Dynamic Floating Flower Petals throughout the app */}
      <FloatingPetals enabled={true} count={18} />

      {/* 1. MAIN HERO SCREEN: MINIMALIST GERBERA + INTERACTIVE CALENDAR */}
      {activeRoute === 'hero' && (
        <HeroScreen
          coupleConfig={coupleConfig}
          onSelectDateRoute={handleSelectDateRoute}
          onOpenColorPalette={() => setIsPaletteOpen(true)}
        />
      )}

      {/* 2. SEPTEMBER 14 DATE PAGE (Cita 14 de Septiembre) */}
      {activeRoute === 'sept-14' && (
        <Cita14SeptiembrePage
          coupleConfig={coupleConfig}
          memories={memories}
          checklist={checklist}
          clues={clues}
          isAudioPlaying={isAudioPlaying}
          onToggleAudio={handleToggleAudio}
          onToggleChecklist={handleToggleChecklist}
          onSelectMemory={(mem) => setSelectedMemory(mem)}
          onBackToHero={handleBackToHero}
          onOpenColorPalette={() => setIsPaletteOpen(true)}
        />
      )}

      {/* 3. DECEMBER 10 PAGE (Cuenta regresiva hacia las 12:00 del 10 de Diciembre) */}
      {activeRoute === 'dec-10' && (
        <Cita10DiciembrePage
          coupleConfig={coupleConfig}
          onBackToHero={handleBackToHero}
          onOpenColorPalette={() => setIsPaletteOpen(true)}
          onNavigateDay={(route) => navigateToRoute(route)}
        />
      )}

      {/* 4. DECEMBER 11, 12 & 13 INDIVIDUAL DAY PAGES */}
      {(activeRoute === 'dec-11' ||
        activeRoute === 'dec-12' ||
        activeRoute === 'dec-13') && (
          <CitaDiciembreDiaPage
            dayId={activeRoute}
            coupleConfig={coupleConfig}
            onBackToHero={handleBackToHero}
            onOpenColorPalette={() => setIsPaletteOpen(true)}
            onNavigateDay={(route) => navigateToRoute(route)}
          />
        )}

      {/* 5. MODALS */}
      <MemoryModal
        memory={selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />

      <PersonalizeModal
        config={coupleConfig}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveConfig}
      />

      <ColorPaletteModal
        currentTheme={themePalette}
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSaveTheme={handleSaveTheme}
      />
    </div>
  );
}
