/**
 * Design tokens — single source of truth for shadows, radii, spacing, and gradients.
 *
 * PREMIUM RULE: GRADIENT.cinematic must ONLY be used on premium-exclusive screens
 * (paywall, ambient mode). Do NOT apply it to any free-tier tab screen.
 */

import { shadeColor } from '../utils/color';

// ─── Shadows ─────────────────────────────────────────────────────────────────
export const SHADOW = {
  /** Standard card elevation */
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 10,
    elevation: 4,
  },
  /** Light-touch elevation for small badges / inner elements */
  subtle: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  /** Modal / bottom sheet elevation */
  modal: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 10,
  },
} as const;

// ─── Border radii ─────────────────────────────────────────────────────────────
export const RADIUS = {
  card: 18,
  inner: 12,
  pill: 20,
} as const;

// ─── Spacing ──────────────────────────────────────────────────────────────────
export const SPACING = {
  screenH: 16,   // horizontal screen padding
  cardGap: 12,   // gap between sibling cards
  sectionGap: 24, // gap between sections
} as const;

// ─── Gradients ────────────────────────────────────────────────────────────────
export const GRADIENT = {
  /**
   * PREMIUM-ONLY cinematic dark gradient.
   * Used exclusively on paywall.tsx and ambient.tsx.
   */
  cinematic: ['#1a0829', '#3b0f6e', '#6a1b9a'] as const,

  /**
   * Free base warm gradient — derived from the active theme's background color.
   * Produces a very subtle two-stop vertical tint (6% darker at bottom).
   * Safe to use on all free-tier tab screens.
   */
  warmBase: (bg: string): [string, string] => [bg, shadeColor(bg, -6)],
} as const;
