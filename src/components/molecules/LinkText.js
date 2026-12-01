import { Text } from 'react-native';
import { fontWeights, resolveColor } from '../../theme';
import { AppText } from '../atoms';

// Texto con link al final
export default function LinkText({ text, linkText, onPress, color = 'textSoft', linkColor = 'primary', variant = 'body', align = 'center', style }) {
  return (
    <AppText variant={variant} color={color} align={align} style={style}>
      {text}
      <Text onPress={onPress} style={{ color: resolveColor(linkColor), fontWeight: fontWeights.bold }}>
        {linkText}
      </Text>
    </AppText>
  );
}
