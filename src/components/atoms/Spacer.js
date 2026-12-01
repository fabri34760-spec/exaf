import { View } from 'react-native';
import { resolveSpace } from '../../theme';

export default function Spacer({ size = 'md', horizontal = false, flex = false }) {
  // flex: ocupa todo el espacio libre
  if (flex) return <View style={{ flex: 1 }} />;
  const s = resolveSpace(size);
  return <View style={horizontal ? { width: s } : { height: s }} />;
}
