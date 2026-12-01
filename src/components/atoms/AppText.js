import { Text } from 'react-native';
import { typography, fontWeights, resolveColor } from '../../theme';

export default function AppText({
  children,
  variant = 'body', // display | h1 | h2 | h3 | body | label | caption
  color = 'text',
  weight, // regular | medium | semibold | bold | black
  align,
  size,
  style,
  ...rest
}) {
  return (
    <Text
      style={[
        typography[variant] ?? typography.body,
        { color: resolveColor(color) },
        weight ? { fontWeight: fontWeights[weight] ?? weight } : null,
        align ? { textAlign: align } : null,
        size ? { fontSize: size, lineHeight: Math.round(size * 1.2) } : null,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
