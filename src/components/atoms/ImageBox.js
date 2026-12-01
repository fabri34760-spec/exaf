import { View, Image } from 'react-native';
import { radius, resolveColor } from '../../theme';
import Icon from './Icon';

const SHAPES = { square: radius.none, rounded: radius.lg, circle: radius.circle };

export default function ImageBox({
  uri,
  width = '100%',
  height = 280,
  shape = 'rounded', // square | rounded | circle
  resizeMode = 'cover', // cover | contain | stretch
  placeholderColor = 'primarySoft',
  iconColor = 'textSoft',
  style,
}) {
  // En círculo ancho y alto iguales
  const side = typeof width === 'number' ? width : height;
  const size = shape === 'circle' ? { width: side, height: side } : { width, height };
  const box = [size, { borderRadius: SHAPES[shape] ?? radius.lg, overflow: 'hidden' }, style];

  // Sin foto
  if (!uri) {
    return (
      <View style={[box, { backgroundColor: resolveColor(placeholderColor), alignItems: 'center', justifyContent: 'center' }]}>
        <Icon name="image-outline" size={48} color={iconColor} />
      </View>
    );
  }
  return <Image source={{ uri }} resizeMode={resizeMode} style={box} />;
}
