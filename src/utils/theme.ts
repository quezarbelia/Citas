import { ThemePalette } from '../types';

export const predefinedThemes: ThemePalette[] = [
  {
    id: 'soft-clay-nectar',
    name: 'Soft Clay & Nectar Editorial',
    primary: '#682832', // Deep Cocoa Burgundy (Soft Clay & Nectar)
    secondary: '#F1B5B8', // Playful Blush Pink
    surface: '#F7EAE4', // Warm Ceramic Arch Pink-Cream
    accent: '#6E8B74', // Botanical Sage Green
    accentDark: '#48634E', // Deep Studio Sage
    bg: '#FAF5EC', // Warm Cream Ceramic Canvas
    cardBg: '#FFFDF9',
    text: '#2E1A1E',
  },
  {
    id: 'user-palette',
    name: 'Vino & Océano Romántico',
    primary: '#6C0820',
    secondary: '#F2AEBC',
    surface: '#F2DCDB',
    accent: '#5A86CB',
    accentDark: '#3D5D91',
    bg: '#FAF6F0',
    cardBg: '#FFFFFF',
    text: '#2A181C',
  },
  {
    id: 'nectar-candy',
    name: 'Nectar Candy & Berry',
    primary: '#7D1128',
    secondary: '#F7B2C4',
    surface: '#FDE8EE',
    accent: '#D16656',
    accentDark: '#59091A',
    bg: '#FFF9F5',
    cardBg: '#FFFFFF',
    text: '#2C1217',
  },
  {
    id: 'botanical-sage',
    name: 'Jardín Botánico & Salvia',
    primary: '#4A664C',
    secondary: '#B2CBB3',
    surface: '#EDF3EC',
    accent: '#D68C72',
    accentDark: '#334934',
    bg: '#F7F8F4',
    cardBg: '#FFFFFF',
    text: '#1F2E1F',
  },
  {
    id: 'sunset-terracotta',
    name: 'Terracota & Sol Suave',
    primary: '#8A3A2E',
    secondary: '#F2B29B',
    surface: '#FBECE6',
    accent: '#E3B252',
    accentDark: '#5E231A',
    bg: '#FAF5EE',
    cardBg: '#FFFFFF',
    text: '#311D21',
  },
  {
    id: 'lavender-dream',
    name: 'Lavanda & Ciruela Silvestre',
    primary: '#5E3875',
    secondary: '#CFAEE6',
    surface: '#F5ECFA',
    accent: '#6E8B74',
    accentDark: '#3F2252',
    bg: '#FBF8FC',
    cardBg: '#FFFFFF',
    text: '#261730',
  },
];

export const defaultTheme: ThemePalette = predefinedThemes[0];

export function applyThemeToDocument(palette: ThemePalette) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--theme-primary', palette.primary);
  root.style.setProperty('--theme-secondary', palette.secondary);
  root.style.setProperty('--theme-surface', palette.surface);
  root.style.setProperty('--theme-accent', palette.accent);
  root.style.setProperty('--theme-accent-dark', palette.accentDark);
  root.style.setProperty('--theme-bg', palette.bg);
  root.style.setProperty('--theme-card-bg', palette.cardBg);
  root.style.setProperty('--theme-text', palette.text);
}
