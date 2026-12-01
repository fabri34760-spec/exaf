// Sombras
const make = (h, opacity, blur, elevation) => ({
  shadowColor: '#1E1B4B',
  shadowOffset: { width: 0, height: h },
  shadowOpacity: opacity,
  shadowRadius: blur,
  elevation,
});

export const shadows = {
  none: {},
  sm: make(2, 0.08, 4, 2),
  md: make(6, 0.12, 12, 5),
  lg: make(12, 0.18, 24, 10),
};
