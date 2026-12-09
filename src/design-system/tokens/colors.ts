/**
 * Paleta de Kora 2.0.
 *
 * Capa 1 — primitivos: los valores crudos extraídos del archivo de Figma
 * (`SGHzsJS717mdR0z1P5MKEF`, página "Webiste"). Solo cambian si se redefine la marca.
 * Capa 2 — semánticos: qué significa cada color en uso. Es lo que consumen los componentes.
 *
 * Ningún componente debe importar `colorPrimitives` directamente.
 */

export const colorPrimitives = {
  /** Azul casi negro de la marca — titulares, botones sólidos, bloque de contacto. */
  ink: {
    900: '#081422',
    800: '#0d1a2b',
    700: '#222c39',
    600: '#3a3f45',
    500: '#4f5661',
  },
  /**
   * Verdes del logo de WhatsApp: el degradé de su círculo, de abajo (más
   * oscuro) hacia arriba. Son los de la marca, para que el botón flotante se
   * reconozca de un vistazo.
   */
  whatsapp: {
    deep: '#20B038',
    light: '#60D66A',
  },
  /** Ámbar quemado: el acento de la marca. */
  amber: {
    /** Cobre en sombra: el fondo más oscuro del metal (dorso de las cards del equipo). */
    800: '#7d3f12',
    700: '#a3551a',
    600: '#c46a1f',
    500: '#e08a3c',
    /**
     * Ámbar medio. En la home y Nosotras solo aparece difuminado (elipses de
     * fondo); en el blog es la marca sólida: rayitas, medidor y numerales.
     */
    450: '#e79a4e',
    400: '#ffb882',
    /** Ámbar brillante de los numerales "01." de las cards de proceso. */
    350: '#f4973a',
    /** Naranja vivo de la palabra "kora" en "El equipo detrás de kora." (muestreado del diseño). */
    vivid: '#f07818',
    300: '#fbd9bd',
    200: '#f8efe4',
    100: '#fff3e8',
  },
  /** Arena: los blobs grandes del hero. Solo se usa difuminado. */
  sand: '#e9c39d',
  /**
   * Rojo de error. No está en el diseño del sitio: lo usa el panel del blog
   * (`/admin`) para los errores de los formularios.
   */
  red: {
    700: '#b42318',
    50: '#fef3f2',
  },
  /** Duraznos de las cards de Nosotras: superficie, borde y tile de icono. */
  peach: {
    surface: '#fffdfa',
    border: '#f2dbc5',
    tile: '#fef1e6',
    tileBorder: '#fddfc7',
  },
  /**
   * Lienzo. La base es un casi-blanco **frío** — es el color que rodea a la
   * tarjeta del hero en el diseño. Todo el calor viene de los glows, no del
   * color base: si se tiñe la base de durazno, la página entera queda naranja.
   */
  canvas: {
    base: '#f7f6f5',
    warm: '#fdf1e6',
    peach: '#fbe4d2',
  },
  /** Azul claro: único acento frío, usado sobre fondo oscuro. */
  sky: {
    300: '#afcbe3',
    200: '#c9dced',
  },
  neutral: {
    white: '#ffffff',
    300: '#cecece',
    200: '#e5e5e5',
  },
  /** Azul acero: tinte frío de los iconos de card y de los glows de margen. */
  steel: {
    /** Azul acero de los íconos de las cards impares. */
    ink: '#305b7e',
    wash: 'rgba(48, 91, 126, 0.2)',
    border: 'rgba(48, 91, 126, 0.6)',
  },
  /** Crema casi blanco del círculo de icono par. */
  iconCream: '#fff9f6',
  /**
   * Papeles del blog (diseño "Blog kora."): el crema del texto sobre oscuro y
   * la arena de los recuadros "En resumen".
   */
  paper: {
    cream: '#fcf7f1',
    sand: '#f0e1d0',
  },
  /**
   * El borde de las cards en Figma es `#c46a1f` a 0.401px. A 1px de navegador
   * ese naranja se ve mucho más fuerte de lo que muestra el diseño, así que se
   * compensa con alfa en vez de con sub-píxeles (que cada navegador redondea
   * distinto).
   */
  cardHairline: 'rgba(196, 106, 31, 0.38)',
  /** Durazno translúcido del CTA "Hablemos" del hero. */
  peachWash: 'rgba(251, 217, 189, 0.6)',
} as const;

export const semanticColors = {
  bg: {
    /** Fondo base de las páginas. */
    canvas: colorPrimitives.canvas.base,
    /** Variante más cálida, para bandas que necesitan separarse del canvas. */
    canvasWarm: colorPrimitives.canvas.warm,
    /** Superficie de las cards. */
    surface: colorPrimitives.neutral.white,
    /** Bloques oscuros: contacto y newsletter. */
    surfaceInverse: colorPrimitives.ink[900],
    /** Inputs dentro de bloques oscuros. */
    inputInverse: colorPrimitives.ink[700],
    /** Relleno suave de acento (CTA "Hablemos", botón "HABLEMOS"). */
    accentWash: colorPrimitives.amber[200],
    /** Relleno durazno translúcido del hero. */
    accentSheer: colorPrimitives.peachWash,
    /** Acento sólido — flecha del newsletter. */
    accentSolid: colorPrimitives.amber[400],
    /**
     * Vidrio esmerilado del nav al scrollear.
     *
     * La opacidad es baja a propósito: el efecto de vidrio lo hace el
     * `backdrop-filter`, no el relleno. Si se sube la opacidad para "que se lea
     * mejor", deja de ser vidrio y vuelve a ser una barra blanca.
     */
    glass: 'rgba(250, 249, 248, 0.55)',
    /**
     * Vidrio de los paneles que **contienen texto**, como el bloque del hero
     * en mobile.
     *
     * Más opaco que el del nav a propósito: el nav solo lleva etiquetas cortas
     * sobre una zona clara, mientras que acá hay un titular largo que se apoya
     * sobre el casco oscuro. Con 0.55 el texto pierde contraste; con 0.74 se
     * lee siempre y la figura se sigue viendo por detrás.
     */
    glassPanel: 'rgba(250, 249, 248, 0.74)',
    /** Círculo de los iconos de las cards de valor — impares. */
    iconWash: colorPrimitives.steel.wash,
    /** Círculo de los iconos de las cards de valor — pares. */
    iconWashWarm: colorPrimitives.iconCream,
    /** Cards de Nosotras: blanco apenas entibiado. */
    surfaceWarm: colorPrimitives.peach.surface,
    /** Tile cuadrado del icono en las cards de Nosotras. */
    tile: colorPrimitives.peach.tile,
    /** Tile frío — la card "Implementación" alterna a acero. */
    tileCool: colorPrimitives.steel.wash,
    /** Etiqueta de categoría del blog: rectángulo celeste. */
    chip: colorPrimitives.sky[300],
    /**
     * Arena del blog: recuadro "En resumen", fondo de la imagen destacada y,
     * al 35%, el hover de las filas del archivo.
     */
    surfaceSand: colorPrimitives.paper.sand,
    /** Fondo de un aviso de error del panel del blog. */
    dangerWash: colorPrimitives.red[50],
  },
  text: {
    heading: colorPrimitives.ink[900],
    body: colorPrimitives.ink[600],
    /** Eyebrows y marcas de acento. */
    accent: colorPrimitives.amber[600],
    onInverse: colorPrimitives.neutral.white,
    onInverseMuted: colorPrimitives.neutral[300],
    /** Palabra resaltada dentro de titulares sobre fondo oscuro ("juntos"). */
    onInverseAccent: colorPrimitives.sky[300],
    /** Crema del texto sobre oscuro en el blog (newsletter, botón del artículo). */
    onInverseWarm: colorPrimitives.paper.cream,
    placeholder: colorPrimitives.ink[500],
    /** Rótulos secundarios en mono ("DE LA OPERACIÓN ACTUAL A UN SISTEMA INTEGRADO"). */
    muted: colorPrimitives.ink[500],
    /** Ícono de las cards de valor impares: azul acero sobre el círculo azulado. */
    iconCool: colorPrimitives.steel.ink,
    /** Ícono de las cards de valor pares: ámbar claro sobre el círculo crema. */
    iconWarm: colorPrimitives.amber[500],
    /** Numerales "01." de las cards de proceso. */
    accentBright: colorPrimitives.amber[350],
    /** Palabra resaltada en naranja vivo dentro de un titular ("kora"). */
    accentVivid: colorPrimitives.amber.vivid,
    /** Rol y universidad de las fundadoras, y el numeral de la card fría. */
    steel: colorPrimitives.steel.ink,
    /** Errores de formulario del panel del blog. */
    danger: colorPrimitives.red[700],
  },
  accent: {
    primary: colorPrimitives.amber[600],
    soft: colorPrimitives.amber[400],
    wash: colorPrimitives.amber[200],
    /** Marca ámbar del blog: rayitas, medidor del Radar, numerales y botón del newsletter. */
    mark: colorPrimitives.amber[450],
    /** Degradé del círculo del logo de WhatsApp (botón flotante): abajo y arriba. */
    whatsappDeep: colorPrimitives.whatsapp.deep,
    whatsappLight: colorPrimitives.whatsapp.light,
  },
  border: {
    /** Borde apenas visible sobre canvas — píldora de idioma del nav. */
    subtle: colorPrimitives.amber[100],
    /** Borde ámbar fino de las cards. */
    card: colorPrimitives.cardHairline,
    /** Borde durazno de las cards de Nosotras (proceso, fundadoras, valores). */
    peach: colorPrimitives.peach.border,
    /** Borde del tile de icono. */
    tile: colorPrimitives.peach.tileBorder,
    /** Borde del tile frío. */
    tileCool: colorPrimitives.steel.border,
    /** Contorno de botones outline. */
    ink: colorPrimitives.ink[900],
    /** Bordes dentro de bloques oscuros. */
    inverse: colorPrimitives.ink[500],
    /**
     * Filo inferior del nav de vidrio. Un vidrio sin borde se ve como una
     * mancha borrosa; el filo es lo que le da canto y lo separa del contenido.
     */
    glass: 'rgba(255, 255, 255, 0.55)',
    /** Línea divisoria de inputs y acordeones. */
    hairline: 'rgba(8, 20, 34, 0.18)',
    hairlineInverse: 'rgba(255, 255, 255, 0.35)',
    /** Divisoria más tenue del blog: filas del archivo, firma del artículo. */
    hairlineSoft: 'rgba(8, 20, 34, 0.12)',
    /**
     * Divisoria casi invisible entre las filas de "Hoy → Con Kora". Medida
     * sobre el render: `#efecea` sobre el crema `#fdfaf7`, o sea tinta al 6%.
     */
    hairlineFaint: 'rgba(8, 20, 34, 0.06)',
    /** Flechas de "Hoy → Con Kora": gris liviano, que no compita con los íconos. */
    connector: 'rgba(8, 20, 34, 0.32)',
  },
  /**
   * El metal naranja del hero, quieto, para una superficie chica: el dorso de
   * las cards de las fundadoras, que se dan vuelta al pasar el cursor.
   *
   * `surface` son tres capas: la luz que entra por arriba a la izquierda
   * (durazno), un reflejo diagonal finito, como de metal cepillado, y la base,
   * que baja del naranja vivo de la marca al cobre en sombra. El texto blanco
   * va abajo, sobre el cobre: ahí el contraste pasa 5:1. Arriba, sobre el
   * naranja, no llegaría.
   *
   * `sheen` es el brillo que cruza el dorso una vez mientras la card gira.
   */
  metal: {
    surface: [
      `radial-gradient(120% 70% at 12% 0%, rgba(255, 184, 130, 0.7) 0%, rgba(224, 138, 60, 0.3) 38%, rgba(224, 138, 60, 0) 66%)`,
      'linear-gradient(115deg, rgba(255, 255, 255, 0) 16%, rgba(255, 255, 255, 0.16) 25%, rgba(255, 255, 255, 0) 33%)',
      `linear-gradient(165deg, ${colorPrimitives.amber[450]} 0%, ${colorPrimitives.amber.vivid} 18%, ${colorPrimitives.amber[600]} 38%, ${colorPrimitives.amber[700]} 64%, ${colorPrimitives.amber[800]} 100%)`,
    ].join(', '),
    sheen:
      'linear-gradient(105deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0.28) 50%, rgba(255, 255, 255, 0) 70%)',
  },
  /**
   * Paleta del fondo animado del hero (`LivingGradient`): un metal naranja
   * líquido. Es una escala de luz: el cobre (`deep`) en los valles que no
   * reciben luz, pasando por tostado, naranja, ámbar y durazno, hasta el crema
   * (`base`) en las caras que miran a la luz. El acero va como un toque frío
   * en las sombras.
   *
   * En hex porque el shader las recibe como números (`hexToRgb`). Cuánto pesa
   * cada una lo deciden las cuentas del shader, no el color.
   */
  heroGradient: {
    base: colorPrimitives.amber[200],
    peach: colorPrimitives.amber[300],
    glow: colorPrimitives.amber[400],
    orange: colorPrimitives.amber[500],
    ember: colorPrimitives.amber[600],
    deep: colorPrimitives.amber[700],
    steel: colorPrimitives.steel.ink,
  },
  /**
   * El arco de "amanecer" al pie del hero: el borde de un círculo enorme, como
   * en la referencia que pasó Lucas ("Build smarter tools"), con los colores
   * cambiados: **naranja metálico que se va a blanco** hacia adentro.
   *
   * `band` es la banda, del centro hacia el borde: transparente (se ve la
   * página), blanco, crema, durazno, ámbar, naranja vivo, una línea cobre
   * oscura y el filo claro. Ese cobre pegado al filo es lo que la hace ver de
   * metal y no de luz: un bisel, oscuro y claro juntos.
   *
   * `sheen` son los reflejos a lo largo del arco: brillos y sombras alternados
   * alrededor del centro del círculo (0deg es arriba), sobre la parte naranja.
   * El arco a la vista abarca unos ±17° en desktop, así que los reflejos caen
   * entre −20° y +20°.
   *
   * Los anchos salen de `--horizon-band` (lo define `.hero-horizon` en
   * `globals.css`), que es proporcional a cuánto asoma el arco.
   */
  horizon: {
    band: [
      'radial-gradient(circle closest-side',
      'rgba(255, 255, 255, 0) calc(100% - var(--horizon-band))',
      'rgba(255, 255, 255, 0.92) calc(100% - var(--horizon-band) * 0.72)',
      `${colorPrimitives.amber[100]} calc(100% - var(--horizon-band) * 0.56)`,
      `${colorPrimitives.amber[400]} calc(100% - var(--horizon-band) * 0.4)`,
      `${colorPrimitives.amber[450]} calc(100% - var(--horizon-band) * 0.26)`,
      `${colorPrimitives.amber.vivid} calc(100% - var(--horizon-band) * 0.14)`,
      `${colorPrimitives.amber[700]} calc(100% - var(--horizon-band) * 0.04 - 2px)`,
      `${colorPrimitives.amber[100]} calc(100% - 1.5px)`,
      `${colorPrimitives.neutral.white} 100%)`,
    ].join(', '),
    sheen: [
      'conic-gradient(from -26deg at 50% 50%',
      'rgba(255, 255, 255, 0) 0deg',
      'rgba(255, 255, 255, 0.6) 7deg',
      'rgba(255, 255, 255, 0) 11deg',
      'rgba(163, 85, 26, 0.45) 16deg',
      'rgba(163, 85, 26, 0) 21deg',
      'rgba(255, 255, 255, 0.8) 26deg',
      'rgba(255, 255, 255, 0) 31deg',
      'rgba(163, 85, 26, 0.4) 36deg',
      'rgba(163, 85, 26, 0) 41deg',
      'rgba(255, 255, 255, 0.55) 46deg',
      'rgba(255, 255, 255, 0) 52deg)',
    ].join(', '),
  },
  /**
   * Colores de la **atmósfera**: las formas difuminadas que bañan el fondo de
   * toda la página en Figma (`Colores hero`, `Colores`, `glows margenes`).
   *
   * Cada entrada es el `fill` de una forma del diseño. Las opacidades están
   * subidas respecto de Figma (pedido de Kora: "intensificar los colores",
   * "más intensidad a la derecha"): todas un 25–40% y las de los márgenes
   * derechos (`marginAmber`, `marginSteelSoft`, `marginSheerSoft`) entre un 50
   * y un 90%. Las posiciones, tamaños y radios de blur no van acá — son
   * geometría, y viven en `components/atoms/Atmosphere/shapes.ts`.
   */
  atmosphere: {
    /** Blob arena grande, arriba a la izquierda del hero. */
    sand: 'rgba(233, 195, 157, 0.55)',
    /** Blob durazno que se funde con el arena. */
    peach: 'rgba(255, 184, 130, 0.65)',
    /** Elipse ámbar a la derecha del hero. */
    amberSoft: 'rgba(231, 154, 78, 0.32)',
    /** Banda ámbar detrás de la primera fila de cards. */
    band: 'rgba(196, 106, 31, 0.5)',
    /** Glows de margen — alternan tibio y frío a los costados. */
    marginAmber: 'rgba(196, 106, 31, 0.38)',
    marginSteel: 'rgba(48, 91, 126, 0.5)',
    marginSteelSoft: 'rgba(48, 91, 126, 0.45)',
    marginSheer: 'rgba(251, 217, 189, 0.65)',
    marginSheerSoft: 'rgba(251, 217, 189, 0.5)',
  },
  /**
   * Gradientes cálidos puntuales — los glows por sección y el del contacto.
   *
   * El ambiente general de la página **no** está acá: son las formas de
   * `atmosphere`, que se pintan como capas del DOM en `<Atmosphere>`.
   */
  glow: {
    /**
     * Capas de ambiente que pinta el body de punta a punta. Las posiciones
     * verticales siguen a las elipses del frame de Figma (7983px de alto):
     * el hero termina al 12%, la banda cálida va del 12% al 32%, los glows
     * laterales entre 29% y 48%, y hay uno más antes de las FAQs.
     */
    page: [
      'radial-gradient(1200px 780px at 50% 21%, rgba(250, 196, 152, 0.42) 0%, rgba(247, 246, 245, 0) 62%)',
      'radial-gradient(900px 520px at 93% 1%, rgba(251, 217, 189, 0.40) 0%, rgba(247, 246, 245, 0) 58%)',
      'radial-gradient(560px 720px at -5% 34%, rgba(255, 184, 130, 0.30) 0%, rgba(247, 246, 245, 0) 62%)',
      'radial-gradient(560px 720px at 105% 37%, rgba(255, 184, 130, 0.26) 0%, rgba(247, 246, 245, 0) 62%)',
      'radial-gradient(560px 780px at -5% 47%, rgba(255, 184, 130, 0.24) 0%, rgba(247, 246, 245, 0) 62%)',
      'radial-gradient(1100px 460px at 45% 79%, rgba(251, 217, 189, 0.34) 0%, rgba(247, 246, 245, 0) 65%)',
    ].join(', '),
    /**
     * Respaldo del fondo animado del hero, en CSS: lo que se ve mientras carga
     * el shader y si el navegador no puede dibujarlo. Los mismos colores que
     * `heroGradient`: durazno arriba a la izquierda, ámbar abajo a la derecha,
     * sobre la base crema. En % y no en px, para que acompañe al hero de
     * pantalla completa en cualquier tamaño.
     */
    heroFallback: [
      'radial-gradient(55% 50% at 22% 28%, rgba(251, 217, 189, 0.95) 0%, rgba(251, 217, 189, 0) 100%)',
      'radial-gradient(50% 55% at 82% 72%, rgba(255, 184, 130, 0.8) 0%, rgba(255, 184, 130, 0) 100%)',
      'radial-gradient(35% 35% at 70% 20%, rgba(224, 138, 60, 0.35) 0%, rgba(224, 138, 60, 0) 100%)',
      'linear-gradient(#f8efe4, #f8efe4)',
    ].join(', '),
    sectionLeft:
      'radial-gradient(46% 58% at -6% 50%, rgba(255, 184, 130, 0.32) 0%, rgba(247, 246, 245, 0) 68%)',
    sectionRight:
      'radial-gradient(46% 58% at 106% 50%, rgba(255, 184, 130, 0.32) 0%, rgba(247, 246, 245, 0) 68%)',
    /**
     * Halo durazno suelto: un óvalo que se desvanece hasta el borde de su
     * propia caja (`closest-side`), así nunca queda cortado en seco por el
     * borde de una sección. El tamaño y la posición los pone quien lo usa.
     *
     * Va al 80% en el centro, que es el tope: quien lo usa lo baja con
     * `opacity`. En "Una forma más simple de trabajar" el halo derecho va
     * entero porque cae sobre el glow acero de la atmósfera y tiene que ganarle
     * para que el borde se lea durazno como en el render de `TIPO 5`.
     */
    peachSpot:
      'radial-gradient(closest-side, rgba(251, 217, 189, 0.8) 0%, rgba(251, 217, 189, 0) 100%)',
    /**
     * Halo ámbar del bloque de contacto. El centro sale de dos CSS variables
     * que actualiza `usePointerGlow`; sin JS (o en touch) usa los valores por
     * defecto, que son la posición del diseño.
     */
    contactAmber:
      'radial-gradient(70% 90% at var(--kora-pointer-x, 72%) var(--kora-pointer-y, 100%), rgba(196, 106, 31, 0.85) 0%, rgba(8, 20, 34, 0) 70%)',
    contactSteel:
      'radial-gradient(55% 80% at 8% 100%, rgba(175, 203, 227, 0.35) 0%, rgba(8, 20, 34, 0) 70%)',
  },
  /**
   * Degradés de texto del titular del hero (`TIPO 5`), de izquierda a derecha.
   * Muestreados sobre la tinta de cada tramo en la captura.
   */
  textGradient: {
    /** "a destrabar": gris acero que se oscurece hacia la derecha. */
    steel: 'linear-gradient(90deg, #5e6670 0%, #3b4653 65%, #3f4955 100%)',
    /** "sus operaciones": taupe que se enciende en ámbar en la segunda mitad. */
    warm: 'linear-gradient(90deg, #887461 0%, #8f7864 35%, #c58b5d 60%, #e6934d 80%, #ea994f 100%)',
  },
} as const;

export type SemanticColors = typeof semanticColors;
