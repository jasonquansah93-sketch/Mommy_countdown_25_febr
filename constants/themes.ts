import { AppTheme, ThemeColors } from '../types';

/**
 * Warm Dark Taupe palette — "Apple Keynote meets premium lifestyle app"
 *
 * Color philosophy:
 *   NOT cold purple-black, NOT bright candy pink.
 *   Think: dark warm stone, dark walnut, warm charcoal.
 *   Like Apple Keynote slides, Nomad gear, high-end minimalist interiors at night.
 *
 *   background  — warmest darkest tone (the canvas)
 *   surface     — slightly elevated warm dark (cards, sheets)
 *   primary     — the signature accent (warm, muted, refined)
 *   secondary   — lighter variant for gradients
 *   text        — warm off-white
 *   textSecondary — warm stone / muted
 *   accent      — subtle warm border / divider
 */

export const DEFAULT_COLORS: ThemeColors = {
  primary: '#C4906A',
  secondary: '#D4AE8A',
  background: '#1E1A14',
  surface: '#2A2418',
  text: '#F0EBE3',
  textSecondary: '#8A7F70',
  accent: '#3A3028',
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
      primary: '#9878D4',
      secondary: '#B8A0E8',
      background: '#14101E',
      surface: '#1E1A2E',
      text: '#F5F0FF',
      textSecondary: '#806890',
      accent: '#28203E',
    },
  },
  {
    id: 'ocean',
    name: 'Ocean',
    colors: {
      primary: '#52A0CC',
      secondary: '#82C4E4',
      background: '#0A1218',
      surface: '#141E28',
      text: '#EEF6FF',
      textSecondary: '#6090B0',
      accent: '#1A2E3E',
    },
  },
  {
    id: 'sage',
    name: 'Sage',
    colors: {
      primary: '#68A878',
      secondary: '#92C8A0',
      background: '#0C1410',
      surface: '#162018',
      text: '#EEF8F0',
      textSecondary: '#688A78',
      accent: '#1E3228',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    colors: {
      primary: '#D48050',
      secondary: '#E8A870',
      background: '#1C1008',
      surface: '#281808',
      text: '#FFF4EC',
      textSecondary: '#A07850',
      accent: '#3C2010',
    },
  },
  {
    id: 'boy',
    name: 'Boy',
    colors: {
      primary: '#6B9ED4',
      secondary: '#90BCEA',
      background: '#0E1218',
      surface: '#181E28',
      text: '#EDF2FA',
      textSecondary: '#7A90B8',
      accent: '#1E2A3A',
    },
  },
  {
    id: 'girl',
    name: 'Girl',
    colors: {
      primary: '#D4708C',
      secondary: '#E8A0B8',
      background: '#1E1014',
      surface: '#2A1820',
      text: '#FAF0F4',
      textSecondary: '#A07888',
      accent: '#3A2028',
    },
  },
  {
    id: 'surprise',
    name: 'Surprise',
    colors: {
      primary: '#D4A860',
      secondary: '#E8C880',
      background: '#1A1208',
      surface: '#261C0E',
      text: '#FDF8EE',
      textSecondary: '#A09060',
      accent: '#382810',
    },
  },
  {
    id: 'basic',
    name: 'Basic',
    colors: {
      primary: '#C4906A',
      secondary: '#D4AE8A',
      background: '#1E1A14',
      surface: '#2A2418',
      text: '#F0EBE3',
      textSecondary: '#8A7F70',
      accent: '#3A3028',
    },
  },
];
