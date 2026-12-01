import { View } from 'react-native';
import { resolveSpace } from '../../theme';

// Agrupa logo, foto y textos con la misma alineación
export default function HeroSection({ children, align = 'center', gap = 'md', style }) {
  return (
    <View style={[{ alignItems: align === 'center' ? 'center' : 'flex-start', gap: resolveSpace(gap) }, style]}>
      {children}
    </View>
  );
}
