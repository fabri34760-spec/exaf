import { Pressable, StyleSheet } from 'react-native';
import { spacing, radius, resolveColor } from '../../theme';
import AppText from './AppText';
import Icon from './Icon';

const SHAPES = { pill: radius.pill, rounded: radius.md, square: radius.none };

const SIZES = {
  sm: { py: spacing.sm, px: spacing.md, text: 'label', icon: 16 },
  md: { py: spacing.md - 2, px: spacing.lg, text: 'body', icon: 18 },
  lg: { py: spacing.md + 2, px: spacing.xl, text: 'h3', icon: 22 },
};

export default function Button({
  title,
  onPress,
  variant = 'solid', // solid | outline | ghost
  shape = 'pill', // pill | rounded | square
  size = 'md', // sm | md | lg
  color = 'primary',
  textColor,
  fullWidth = false,
  icon,
  iconRight,
  style,
}) {
  const c = resolveColor(color);
  const S = SIZES[size] ?? SIZES.md;
  const solid = variant === 'solid';
  const fg = resolveColor(textColor ?? (solid ? 'onPrimary' : color));

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: solid ? c : 'transparent',
          borderColor: variant === 'ghost' ? 'transparent' : c,
          borderRadius: SHAPES[shape] ?? radius.pill,
          paddingVertical: S.py,
          paddingHorizontal: S.px,
        },
        fullWidth ? { alignSelf: 'stretch' } : null,
        pressed ? { opacity: 0.8 } : null,
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={S.icon} color={fg} /> : null}
      {title ? <AppText variant={S.text} weight="bold" color={fg}>{title}</AppText> : null}
      {iconRight ? <Icon name={iconRight} size={S.icon} color={fg} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, borderWidth: 1.5 },
});
