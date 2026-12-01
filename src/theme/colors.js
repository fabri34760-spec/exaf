// Paletas
const palettes = {
  oscura: {
    background: '#0B0B12',
    surface: '#1A1A26',
    text: '#FFFFFF',
    textSoft: '#A1A1B5',
    primary: '#8B5CF6',
    primarySoft: '#2A1F45',
    onPrimary: '#FFFFFF',
    border: '#3A3A4A',
  },
  clara: {
    background: '#FFFFFF',
    surface: '#F3F5F9',
    text: '#111827',
    textSoft: '#6B7280',
    primary: '#2563EB',
    primarySoft: '#DBEAFE',
    onPrimary: '#FFFFFF',
    border: '#D1D5DB',
  },
  color: {
    background: '#E23636',
    surface: '#C92A2A',
    text: '#FFFFFF',
    textSoft: '#FFD6D6',
    primary: '#FFFFFF',
    primarySoft: '#F06060',
    onPrimary: '#E23636',
    border: '#FFFFFF',
  },
};

// 'oscura' | 'clara' | 'color'
export const PALETA = 'oscura';

export const colors = {
  ...palettes[PALETA],
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
};
