import { AppTheme, ThemeColors } from '../types';

/**
 * All themes use dark/cinematic palettes.
 *
 * Color role guide for dark mode:
 *   background  — deepest dark, the canvas
 *   surface     — slightly elevated dark (cards, sheets)
 *   primary     — mid-brightness accent used for interactive elements & gradients
 *   secondary   — lighter variant of primary for gradient end stops
 *   text        — near-white for primary text
 *   textSecondary — muted/translucent for supporting text
 *   accent      — barely-visible border/divider on dark surface
 *
 * Free screens use deep, calm dark tones.
 * The Paywall (GRADIENT.cinematic) uses MORE saturated, more vibrant purple
 * to differentiate the premium entry point.
 */

export const DEFAULT_COLORS: ThemeColors = {
  primary: '#A07ECC',
  secondary: '#C4A0E8',
  background: '#0D0718',
  surface: '#1C1030',
  text: '#F5F0FF',
  textSecondary: '#8B7AA8',
  accent: '#2A1A42',
};

export const THEMES: AppTheme[] = [
  {
    id: 'rose',
    name: 'Rose',
    colors: DEFAULT_COLORS,
  },
  {
    id: 'lavender',
    name: 'Lavender',
    colors: {
      primary: '#907ACC',
      secondary: '#B09AE8',
      background: '#0A0818',
      surface: '#14112C',
      text: '#F5F0FF',
      textSecondary: '#7868A8',
      accent: '#1E1A40',
    },
  },
  {
    id: 'ocean',
    name: 'Ocean',
    colors: {
      primary: '#4A9EC8',
      secondary: '#7ABFE0',
      background: '#060C18',
      surface: '#0E1E30',
      text: '#F0F8FF',
      textSecondary: '#5A8AAA',
      accent: '#142840',
    },
  },
  {
    id: 'sage',
    name: 'Sage',
    colors: {
      primary: '#5A9C70',
      secondary: '#80BE90',
      background: '#060F08',
      surface: '#0F1C12',
      text: '#F0FAF0',
      textSecondary: '#5A8468',
      accent: '#162A1E',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    colors: {
      primary: '#C47858',
      secondary: '#E0A070',
      background: '#120A04',
      surface: '#22140A',
      text: '#FFF5EF',
      textSecondary: '#A07858',
      accent: '#3A1E0C',
    },
  },
  {
    id: 'boy',
    name: 'Boy',
    colors: {
      primary: '#5B9BD4',
      secondary: '#8ABFE8',
      background: '#060D1A',
      surface: '#0E1E36',
      text: '#F0F5FF',
      textSecondary: '#6B8FB8',
      accent: '#1A2E4A',
    },
  },
  {
    id: 'girl',
    name: 'Girl',
    colors: {
      primary: '#CC6080',
      secondary: '#E890A8',
      background: '#18060E',
      surface: '#2C1020',
      text: '#FFF0F5',
      textSecondary: '#AA7888',
      accent: '#3C1828',
    },
  },
  {
    id: 'surprise',
    name: 'Surprise',
    colors: {
      primary: '#C4A06A',
      secondary: '#D8BC88',
      background: '#120E06',
      surface: '#221A0A',
      text: '#FFF8F0',
      textSecondary: '#AA8860',
      accent: '#342814',
    },
  },
  {
    id: 'basic',
    name: 'Basic',
    colors: {
      primary: '#A07ECC',
      secondary: '#C4A0E8',
      background: '#0D0718',
      surface: '#1C1030',
      text: '#F5F0FF',
      textSecondary: '#8B7AA8',
      accent: '#2A1A42',
    },
  },
];
