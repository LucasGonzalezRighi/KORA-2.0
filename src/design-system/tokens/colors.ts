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
  /** Verde de WhatsApp: el de su marca, para que el botón flotante se reconozca de un vistazo. */
  whatsapp: '#25D366',
  /** Ámbar quemado: el acento de la marca. */
  amber: {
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
  },
  accent: {
    primary: colorPrimitives.amber[600],
    soft: colorPrimitives.amber[400],
    wash: colorPrimitives.amber[200],
    /** Marca ámbar del blog: rayitas, medidor del Radar, numerales y botón del newsletter. */
    mark: colorPrimitives.amber[450],
    /** Botón flotante de WhatsApp. */
    whatsapp: colorPrimitives.whatsapp,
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
     * El fondo de la tarjeta del hero (`TIPO 5`), capa por capa.
     *
     * En el diseño el hero entero es una captura (`image 69`); estos colores
     * están muestreados sobre ella con una grilla, en coordenadas de la tarjeta
     * (1356 × 700): crema de base, gris claro arriba a la izquierda, durazno a
     * media altura sobre el borde izquierdo, azul acero en la esquina superior
     * derecha (llega a `#808b97`), y dos tostados detrás de la laptop: uno al
     * pie de la pantalla y otro sobre el borde derecho.
     *
     * Van en px y anclados al borde más cercano (los de abajo, desde abajo;
     * los de la laptop, desde la esquina inferior derecha, que es donde está
     * anclada ella), para que al cambiar el tamaño de la tarjeta cada mancha
     * siga pegada a lo que tiñe en vez de estirarse.
     */
    heroCard: [
      // Azul acero, esquina superior derecha. Escalonado para seguir la caída medida.
      // El ancho va en % de la tarjeta (65% = ~860px a 1440): fijo en px tapaba todo el borde
      // de arriba en móvil. Y no `min(860px, 65%)`: Chrome descarta el degradé entero con eso.
      'radial-gradient(65% 480px at 100% -40px, rgba(123, 135, 148, 1) 0%, rgba(123, 135, 148, 0.93) 35%, rgba(135, 147, 159, 0.8) 50%, rgba(160, 170, 180, 0.48) 62%, rgba(185, 192, 199, 0.3) 70%, rgba(205, 210, 214, 0.1) 85%, rgba(205, 210, 214, 0) 100%)',
      // Gris claro, esquina superior izquierda.
      'radial-gradient(700px 230px at 0% 0%, rgba(228, 228, 228, 0.95) 0%, rgba(228, 228, 228, 0) 100%)',
      // Durazno a media altura sobre el borde izquierdo.
      'radial-gradient(300px 280px at 0% calc(100% - 310px), rgba(246, 212, 176, 0.95) 0%, rgba(246, 212, 176, 0) 100%)',
      // Durazno sobre el borde derecho, entre el acero y la base de la laptop.
      'radial-gradient(150px 230px at 100% calc(100% - 320px), rgba(242, 200, 160, 0.9) 0%, rgba(242, 200, 160, 0) 100%)',
      // Tostado al pie de la pantalla de la laptop.
      'radial-gradient(200px 190px at calc(100% - 596px) calc(100% - 195px), rgba(201, 160, 124, 0.95) 0%, rgba(201, 160, 124, 0) 100%)',
      // Tostado oscuro sobre el borde derecho, a la altura de la base.
      'radial-gradient(130px 220px at 100% calc(100% - 140px), rgba(185, 143, 108, 0.9) 0%, rgba(185, 143, 108, 0) 100%)',
      // Calidez suave a lo largo del borde de abajo.
      'radial-gradient(700px 220px at 35% 100%, rgba(246, 224, 200, 0.55) 0%, rgba(246, 224, 200, 0) 100%)',
      'linear-gradient(#faf2eb, #faf2eb)',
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
