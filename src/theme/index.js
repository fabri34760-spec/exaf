import { colors, PALETA } from './colors';
import { spacing } from './spacing';
import { radius } from './radius';
import { typography, fontWeights } from './typography';
import { shadows } from './shadows';
import { layout } from './layout';

export { colors, PALETA, spacing, radius, typography, fontWeights, shadows, layout };

// Acepta una clave del tema o un valor directo
export const resolveColor = (c) => (c && colors[c]) || c;
export const resolveSpace = (s) => (typeof s === 'number' ? s : spacing[s] ?? 0);

// true si el color es oscuro (#RRGGBB o #RRGGBBAA)
export const isDarkColor = (c) => {
  const hex = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(resolveColor(c) ?? '');
  if (!hex) return false;
  const n = parseInt(hex[1], 16);
  const r = n >> 16;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 150;
};
