import { Text } from 'react-native';
import { resolveColor } from '../../theme';
import { AppText } from '../atoms';

// Resalta una palabra del texto en otro color
export default function HighlightText({
  text = '',
  highlight,
  color = 'text',
  highlightColor = 'primary',
  variant = 'h1',
  size,
  weight,
  align,
  style,
}) {
  const i = highlight ? text.indexOf(highlight) : -1;
  const props = { variant, size, weight, align, color, style };

  if (i < 0) return <AppText {...props}>{text}</AppText>;

  return (
    <AppText {...props}>
      {text.slice(0, i)}
      <Text style={{ color: resolveColor(highlightColor) }}>{highlight}</Text>
      {text.slice(i + highlight.length)}
    </AppText>
  );
}
