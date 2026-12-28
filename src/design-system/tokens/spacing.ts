/**
 * Espaciado. La escala primitiva es la de Tailwind (no la redefinimos);
 * acá viven los valores semánticos y los anchos de contenedor del diseño.
 */

/**
 * A qué distancia del borde de arriba va el nav en reposo.
 *
 * Mientras el hero era una tarjeta, el nav bajaba ~76px para caer adentro de
 * ella. Con el hero a pantalla completa ya no hay tarjeta y el nav va arriba de
 * todo (pedido de Lucas). Lo usan el nav, el hero y el arranque de las páginas
 * interiores: si cambia, suben o bajan todos juntos.
 */
const NAV_REST_TOP = '1.5rem';

/** Alto de la barra del nav: en reposo y pegada arriba al scrollear. */
const NAV_BAR_REST = '3.5rem';
const NAV_BAR_PINNED = '5rem';

export const semanticSpacing = {
  /** Padding vertical de una sección de la landing. */
  sectionY: 'clamp(4rem, 2.5rem + 6vw, 7.5rem)',
  /** Padding vertical de una sección compacta. */
  sectionYTight: 'clamp(2.5rem, 1.75rem + 3.5vw, 4.5rem)',
  /** Padding horizontal del contenedor en mobile. */
  gutter: 'clamp(1.25rem, 0.5rem + 3vw, 3rem)',
  /** Separación entre el eyebrow y el título de una sección. */
  headingGap: '1.5rem',
  /** Separación entre cards de una grilla. */
  cardGap: '1.5rem',
  /** Padding interno de las cards. */
  cardPadding: '1.5rem',
  /**
   * Lo que el hero deja libre arriba para el nav en reposo: su distancia al
   * borde, su alto y 1rem de aire. El contenido del hero va centrado en la
   * pantalla, así que esto solo se nota cuando la pantalla es baja.
   */
  heroNavClearance: `calc(${NAV_REST_TOP} + ${NAV_BAR_REST} + 1rem)`,
  /**
   * El arco de "amanecer" al pie del hero: un círculo mucho más ancho que la
   * pantalla (`horizonWidth*`) que asoma por abajo (`horizonRise*`), con la
   * banda metálica por dentro (ver `.hero-horizon` en `globals.css`).
   *
   * Ancho y alto van los dos en `vw`, así la curva tiene la misma forma en
   * cualquier ancho. Y la proporción no es libre: el círculo tiene que cortar
   * los costados de la pantalla **por encima** del pie del hero. Si no, el
   * arco se va por abajo antes de llegar al borde y en las esquinas queda un
   * escalón (el fondo del hero termina en seco). Con estos valores toca los
   * costados a ~1/3 de su alto: la flecha del arco es R − √(R² − (50vw)²),
   * y tiene que quedar por debajo del `rise`.
   *
   * Un valor por tamaño y no un `max()`/`clamp()`: el ancho termina en el
   * tamaño de un `radial-gradient` (la máscara del arco), y Chrome descarta la
   * declaración entera si lleva esas funciones.
   */
  horizonWidth: '300vw',
  horizonWidthMobile: '280vw',
  /** Pantallas bajas (~1280 × 550): un círculo más abierto, que asoma menos. */
  horizonWidthShort: '600vw',
  /** Cuánto asoma el arco por el borde de abajo del hero, en el centro. */
  horizonRise: '13vw',
  horizonRiseMobile: '22vw',
  horizonRiseShort: '7vw',
  /** Alto de la barra del nav en reposo. */
  navBarRest: NAV_BAR_REST,
  /** Alto de la barra del nav pegada arriba, al scrollear. */
  navBarPinned: NAV_BAR_PINNED,
  /**
   * Padding lateral del contenido del nav, adentro de su `max-w-wide`. Viene de
   * la tarjeta del hero de `TIPO 5` (72px adentro a 1440): `5vw` da
   * exactamente 72px a 1440.
   */
  cardGutter: 'clamp(1.5rem, 5vw, 4.5rem)',
  /** Cuánto baja el nav en reposo desde el borde de arriba. */
  navRestOffset: NAV_REST_TOP,
  /**
   * Padding superior del hero de las páginas interiores (Nosotras), que no
   * tienen tarjeta: el nav en reposo más el aire hasta el titular. En Figma el
   * titular queda a 227px del nav (`y=320` con el nav en `y=93`).
   */
  pageHeroTop: `calc(${NAV_REST_TOP} + clamp(6rem, 1rem + 12vw, 13.2rem))`,
  /**
   * Padding superior de la portada del blog. En el diseño "Blog kora." el rótulo
   * queda a 199px del borde de arriba (header de 87 + 112 de aire); acá el nav
   * flota, así que el padding cuenta desde arriba de todo.
   */
  blogHeroTop: `calc(${NAV_REST_TOP} + clamp(6rem, 1rem + 12vw, 10.9375rem))`,
  /**
   * Padding superior de un artículo del blog. Más corto que la portada: el
   * artículo arranca con un link de vuelta y un titular de lectura, no con un
   * hero. En el diseño son 96px debajo del header: el "← Blog" queda a 183px
   * del borde de arriba.
   */
  articleTop: `calc(${NAV_REST_TOP} + clamp(5rem, 1rem + 10vw, 9.9375rem))`,
  /**
   * Aire al final de Nosotras, entre las cards de valores y el bloque de
   * contacto. En Figma son 493px (medido en el render de TIPO 3) — es un
   * remanso deliberado de la página, no un padding de sección; en la home el
   * equivalente son 176px.
   */
  pageTail: 'clamp(8rem, 2rem + 32vw, 30.8rem)',
  /**
   * Padding del bloque oscuro de contacto. En Figma el contenido arranca a
   * 104px del borde superior y deja 216 hasta el final de la página, en las
   * dos páginas (TIPO 2 y TIPO 3).
   */
  contactTop: 'clamp(4rem, 2rem + 5vw, 6.5rem)',
  contactBottom: 'clamp(5rem, 2rem + 12.8vw, 13.5rem)',
} as const;

/**
 * Anchos máximos. El diseño de Figma está sobre un lienzo de 1440 con el
 * contenido a 1220 (nav) / 1235 (blog) — se normaliza a 1220.
 *
 * Ojo: `Container` aplica el `max-w` y el `px-gutter` sobre el mismo
 * elemento, así que el padding va **adentro** del máximo. Para que el
 * contenido mida 1220 el máximo tiene que ser 1220 + 2 × 48 de gutter = 1316.
 * (Estuvo en 1240 y el contenido quedaba en 1144: todo 76px más angosto que
 * el diseño.)
 */
export const containers = {
  /** Ancho por defecto del contenido: 1220 + gutters. */
  default: '82.25rem', // 1316
  /**
   * Portada del blog: el diseño "Blog kora." va a 1240 de máximo con 48 de
   * padding, o sea 1144 de contenido — más angosto que la home.
   */
  blog: '77.5rem', // 1240
  /** Bloques de texto que no deberían pasar de ~800px. */
  narrow: '50rem', // 800
  /**
   * Columna de lectura de un artículo del blog: 680 de texto, como en el
   * diseño, + 2 × 48 de gutter (el padding va adentro del máximo, ver arriba).
   */
  article: '48.5rem', // 776
  /** Ancho del nav — igual al default para que el logo alinee con el contenido. */
  nav: '82.25rem',
  /** Ancho del bloque de contacto oscuro. */
  wide: '90rem', // 1440
  /**
   * Tabla de "Una forma más simple de trabajar". Iba al ancho de todo el
   * contenido (1220) y las columnas "Hoy" y "Con Kora" quedaban a ~400px de las
   * flechas; Kora pidió juntarlas. A 896 el aire queda en ~225 de cada lado.
   */
  comparison: '56rem', // 896
} as const;
