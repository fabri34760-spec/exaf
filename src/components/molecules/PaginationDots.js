import { View } from 'react-native';
import { spacing } from '../../theme';
import { Dot } from '../atoms';

export default function PaginationDots({ count = 3, active = 0, color = 'primary', inactiveColor = 'border', size = 8, align = 'center', style }) {
  return (
    <View style={[{ flexDirection: 'row', gap: spacing.xs + 2, alignSelf: align === 'center' ? 'center' : 'flex-start' }, style]}>
      {Array.from({ length: count }, (_, i) => (
        <Dot key={i} active={i === active} color={color} inactiveColor={inactiveColor} size={size} />
      ))}
    </View>
  );
}
