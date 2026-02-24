/**
 * Color utility functions.
 */

/**
 * Darken or lighten a hex color by a percentage.
 * Negative percent = darker, positive = lighter.
 * Capped: result channels stay in [0, 255].
 */
export function shadeColor(hex: string, percent: number): string {
  const cleaned = hex.replace('#', '');
  if (cleaned.length !== 6) return hex;
  const r = Math.min(255, Math.max(0, Math.round(parseInt(cleaned.slice(0, 2), 16) * (1 + percent / 100))));
  const g = Math.min(255, Math.max(0, Math.round(parseInt(cleaned.slice(2, 4), 16) * (1 + percent / 100))));
  const b = Math.min(255, Math.max(0, Math.round(parseInt(cleaned.slice(4, 6), 16) * (1 + percent / 100))));
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}
