import { ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { spacing, layout, resolveColor, isDarkColor } from '../theme';
import { AppText, ImageBox, Spacer, TwoColorText, HighlightText, PaginationDots, HeroSection, ActionsSection } from '../components';

// Datos
const data = {
  logo1: 'Hero',
  logo2: 'Verse',
  foto: 'https://picsum.photos/seed/superhero/800/800', // '' para placeholder
  titulo: 'chat héroes',
  tituloResaltado: 'héroes',
  subtitulo: 'Peter Parker, Tony Stark y Diana Prince ya están dentro',
  descripcion:
    'Entrena con los mejores, completa misiones cada semana y descubre qué poderes tienes. Tu historia de origen empieza hoy.',
  botonPrincipal: 'Comenzar',
  botonSecundario: 'Explorar sin cuenta',
  linkTexto: '¿Ya tienes cuenta? ',
  linkAccion: 'Inicia sesión',
  puntosTotal: 3,
  puntoActivo: 0,
};

// Estilos de la pantalla
const config = {
  colorFondo: '#10391eff',
  colorTexto: 'text',
  colorTextoSuave: 'textSoft',
  colorAcento: 'primary',
  colorTextoBoton: 'onPrimary',
  alineacion: 'center', // 'left' | 'center'
  tamanoLogo: 36,
  tamanoTitulo: 34,
  formaFoto: 'rounded', // 'square' | 'rounded' | 'circle'
  altoFoto: 300,
  anchoFoto: '100%',
  ajusteFoto: 'cover', // 'cover' | 'contain' | 'stretch'
  formaBoton: 'pill', // 'pill' | 'rounded' | 'square'
  anchoBoton: 'full', // 'full' | 'auto'
  mostrarPuntos: true,
};

const textAlign = config.alineacion === 'center' ? 'center' : 'left';

export default function FrameScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: resolveColor(config.colorFondo) }}
      contentContainerStyle={{
        flexGrow: 1,
        paddingTop: layout.safeTop + spacing.md,
        paddingBottom: layout.safeBottom + spacing.lg,
        paddingHorizontal: spacing.lg,
      }}
    >
      {/* Barra de estado */}
      <StatusBar style={isDarkColor(config.colorFondo) ? 'light' : 'dark'} />

      <HeroSection align={config.alineacion} gap="md">
        {/* Logo */}
        <TwoColorText text1={data.logo1} text2={data.logo2} color1={config.colorTexto} color2={config.colorAcento} size={config.tamanoLogo} />

        {/* Foto */}
        <ImageBox
          uri={data.foto}
          height={config.altoFoto}
          width={config.anchoFoto}
          shape={config.formaFoto}
          resizeMode={config.ajusteFoto}
          style={{ marginVertical: spacing.md }}
        />

        {/* Título */}
        <HighlightText
          text={data.titulo}
          highlight={data.tituloResaltado}
          color={config.colorTexto}
          highlightColor={config.colorAcento}
          size={config.tamanoTitulo}
          weight="black"
          align={textAlign}
        />

        {/* Subtítulo */}
        <AppText variant="h3" color={config.colorTexto} align={textAlign}>
          {data.subtitulo}
        </AppText>

        {/* Descripción */}
        <AppText variant="body" color={config.colorTextoSuave} align={textAlign}>
          {data.descripcion}
        </AppText>
      </HeroSection>

      {/* Empuja los botones hacia abajo */}
      <Spacer flex />
      <Spacer size="lg" />

      {/* Puntos */}
      {config.mostrarPuntos ? (
        <PaginationDots
          count={data.puntosTotal}
          active={data.puntoActivo}
          color={config.colorAcento}
          align={config.alineacion}
          style={{ marginBottom: spacing.lg }}
        />
      ) : null}

      {/* Botones */}
      <ActionsSection
        primaryLabel={data.botonPrincipal}
        secondaryLabel={data.botonSecundario}
        linkText={data.linkTexto}
        linkAction={data.linkAccion}
        onPrimary={() => {}}
        onSecondary={() => {}}
        onLink={() => {}}
        accentColor={config.colorAcento}
        onAccentColor={config.colorTextoBoton}
        secondaryColor={config.colorTexto}
        softColor={config.colorTextoSuave}
        shape={config.formaBoton}
        fullWidth={config.anchoBoton === 'full'}
        align={config.alineacion}
      />
    </ScrollView>
  );
}
