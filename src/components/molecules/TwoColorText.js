import { Text } from 'react-native';
import { resolveColor } from '../../theme';
import { AppText } from '../atoms';

// Texto en dos colores, ej. logo
export default function TwoColorText({
  text1,
  text2,
  color1 = 'text',
  color2 = 'primary',
  size,
  variant = 'h1',
  weight = 'black',
  align,
  style,
}) {
  return (
    <AppText variant={variant} size={size} weight={weight} color={color1} align={align} style={style}>
      {text1}
      <Text style={{ color: resolveColor(color2) }}>{text2}</Text>
    </AppText>
  );
}
