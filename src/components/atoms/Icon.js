import { Text } from 'react-native';
import { resolveColor } from '../../theme';

// Con @expo/vector-icons instalado: descomentar el import y borrar la línea de abajo
// import * as VectorIcons from '@expo/vector-icons';
const VectorIcons = null;

// Símbolos de reemplazo (nombres de Ionicons)
const GLYPHS = {
  home: '⌂', search: '🔍', person: '👤', people: '👥', heart: '♥', star: '★',
  checkmark: '✓', 'checkmark-circle': '✓', close: '✕', 'close-circle': '✕', add: '+', remove: '−',
  'chevron-forward': '›', 'chevron-back': '‹', 'chevron-down': '▾', 'chevron-up': '▴',
  'arrow-forward': '→', 'arrow-back': '←', menu: '☰', list: '☰', grid: '▦', settings: '⚙',
  notifications: '🔔', cart: '🛒', mail: '✉', 'lock-closed': '🔒', eye: '👁', trash: '🗑',
  create: '✎', pencil: '✎', 'information-circle': 'ℹ', warning: '⚠', 'alert-circle': '!',
  calendar: '📅', book: '📖', flash: '⚡', bulb: '💡', chatbubble: '💬', 'chatbubble-ellipses': '💬',
  time: '⏱', location: '📍', call: '✆', share: '⇪', image: '🖼', camera: '📷', play: '▶',
  'ellipsis-horizontal': '⋯', sunny: '☀', moon: '☾', trophy: '🏆', cash: '$', card: '💳',
  filter: '≡', layers: '▤', cube: '◼', apps: '▦', sparkles: '✦', document: '📄',
  'heart-outline': '♡', 'star-outline': '☆', bookmark: '🔖', 'share-social': '⇪', 'paper-plane': '➤',
  'log-out': '⎋', 'help-circle': '?', 'shield-checkmark': '🛡', language: '🌐', rocket: '🚀',
  compass: '🧭', flame: '🔥', walk: '🚶', water: '💧', bed: '🛏', 'stats-chart': '📊', 'trending-up': '↗',
  fitness: '💪', pricetag: '🏷', newspaper: '📰', 'person-circle': '👤', 'phone-portrait': '📱',
  'logo-google': 'G', 'logo-apple': '🍎', 'logo-facebook': 'f',
};

export default function Icon({ family = 'Ionicons', name = 'star', size = 20, color = 'text', style }) {
  const c = resolveColor(color);
  const Family = VectorIcons?.[family];
  if (Family) return <Family name={name} size={size} color={c} style={style} />;

  const glyph = GLYPHS[name] ?? GLYPHS[name.replace(/-(outline|sharp)$/, '')] ?? name.charAt(0).toUpperCase();
  return (
    <Text
      allowFontScaling={false}
      style={[
        { width: size, height: size, fontSize: size * 0.8, lineHeight: size, textAlign: 'center', color: c, includeFontPadding: false },
        style,
      ]}
    >
      {glyph}
    </Text>
  );
}
