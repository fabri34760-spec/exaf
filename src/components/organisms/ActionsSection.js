import { View } from 'react-native';
import { spacing } from '../../theme';
import { Button } from '../atoms';
import { LinkText } from '../molecules';

// Botones de abajo. Un texto vacío oculta el botón o el link
export default function ActionsSection({
  primaryLabel,
  secondaryLabel,
  linkText,
  linkAction,
  onPrimary,
  onSecondary,
  onLink,
  accentColor = 'primary',
  onAccentColor = 'onPrimary',
  secondaryColor = 'text',
  softColor = 'textSoft',
  shape = 'pill',
  fullWidth = true,
  size = 'lg',
  align = 'center',
  style,
}) {
  const alignItems = fullWidth ? 'stretch' : align === 'center' ? 'center' : 'flex-start';

  return (
    <View style={[{ gap: spacing.md, alignItems }, style]}>
      {primaryLabel ? (
        <Button title={primaryLabel} onPress={onPrimary} variant="solid" shape={shape} size={size} fullWidth={fullWidth} color={accentColor} textColor={onAccentColor} />
      ) : null}

      {secondaryLabel ? (
        <Button title={secondaryLabel} onPress={onSecondary} variant="outline" shape={shape} size={size} fullWidth={fullWidth} color={secondaryColor} />
      ) : null}

      {linkAction ? (
        <LinkText text={linkText} linkText={linkAction} onPress={onLink} color={softColor} linkColor={accentColor} align={align === 'center' ? 'center' : 'left'} />
      ) : null}
    </View>
  );
}
