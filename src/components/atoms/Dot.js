import { View } from 'react-native';
import { resolveColor } from '../../theme';

// El punto activo es más largo
export default function Dot({ active = false, color = 'primary', inactiveColor = 'border', size = 8, style }) {
  return (
    <View
      style={[
        {
          width: active ? size * 3 : size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: resolveColor(active ? color : inactiveColor),
        },
        style,
      ]}
    />
  );
}
