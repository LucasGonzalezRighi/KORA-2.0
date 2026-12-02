/**
 * Espaciado. La escala primitiva es la de Tailwind (no la redefinimos);
 * acá viven los valores semánticos y los anchos de contenedor del diseño.
 */

/** Margen superior de la tarjeta del hero respecto del borde de la página. */
const HERO_CARD_INSET = '2.75rem';

/**
 * Cuánto baja el nav en reposo **adentro** de la tarjeta del hero, desde su
 * borde de arriba. En Figma eran 64px; Lucas lo pidió más arriba dos veces y
 * quedó en 32, que deja el logo a ~39px del borde de la tarjeta. Es variable para que en
 * pantallas angostas el nav no quede despegado del borde.
 *
 * Lo usan el nav, el contenido del hero y el arranque de las páginas
 * interiores: si cambia, suben o bajan todos juntos.
 */
const NAV_REST_INNER = 'clamp(1rem, 2.25vw, 2rem)';

/** Alto de la barra del nav: en reposo sobre la tarjeta y pegada arriba al scrollear. */
const NAV_BAR_REST = '3.5rem';
const NAV_BAR_PINNED = '5rem';

/**
 * Variable CSS con la escala del hero en la pantalla actual: la escribe el
 * preset por franja de alto (ver `heroFit`) y vale 1 si el hero entra entero.
 * Dentro de algo achicado, `X / escala` mide X de verdad en pantalla.
 */
export const HERO_FIT_VAR = '--hero-fit';
const HERO_FIT_SCALE = `var(${HERO_FIT_VAR}, 1)`;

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
  /** Margen superior de la tarjeta del hero respecto del borde de la página. */
  heroCardInset: HERO_CARD_INSET,
  /**
   * Padding superior del contenido del hero, dentro de la tarjeta: lo que baja
   * el nav en reposo, el alto de su barra y 1rem de aire hasta la rayita ámbar.
   * Antes eran 8.5rem fijos (64 + 56 + 16 a 1440); atado al nav, el contenido
   * sube y baja con él.
   *
   * El alto de la barra va dividido por la escala del hero: en una notebook el
   * hero se achica, pero el nav mantiene su tamaño real (misma letra que al
   * scrollear), así que el lugar que se le deja tiene que medir lo real.
   */
  heroContentTop: `calc(${NAV_REST_INNER} + ${NAV_BAR_REST} / ${HERO_FIT_SCALE} + 1rem)`,
  /** Alto de la barra del nav en reposo, sobre la tarjeta del hero. */
  navBarRest: NAV_BAR_REST,
  /** Alto de la barra del nav pegada arriba, al scrollear. */
  navBarPinned: NAV_BAR_PINNED,
  /**
   * Los mismos altos medidos en tamaño real cuando el nav va adentro de un
   * `hero-fit` (en la home): así la barra no se achica con el hero.
   */
  navBarRestFit: `calc(${NAV_BAR_REST} / ${HERO_FIT_SCALE})`,
  navBarPinnedFit: `calc(${NAV_BAR_PINNED} / ${HERO_FIT_SCALE})`,
  /**
   * Alto de la tarjeta del hero desde `xl`: los 700px de la captura de `TIPO 5`
   * más lo que baja el nav en reposo. La laptop va anclada al borde inferior,
   * así que este alto es el que la deja apoyada. Lo usa también `heroFit`.
   */
  heroCardHeight: '45.75rem',
  /**
   * Padding lateral **dentro** de la tarjeta del hero. Lo comparten el nav y el
   * texto del hero: es lo que hace que el logo quede a plomo con el `h1`.
   *
   * En Figma la tarjeta arranca en `x=44` y el nav en `x=116` → 72px adentro.
   * `5vw` da exactamente 72px a 1440.
   */
  cardGutter: 'clamp(1.5rem, 5vw, 4.5rem)',
  /**
   * Cuánto baja el nav en reposo para caer **dentro** de la tarjeta del hero.
   *
   * Se expresa como "borde de la tarjeta + N" en vez de un valor absoluto, así
   * el nav sigue cayendo adentro aunque cambie el margen de la tarjeta.
   */
  navRestOffset: `calc(${HERO_CARD_INSET} + ${NAV_REST_INNER})`,
  /**
   * Padding superior del hero de las páginas interiores (Nosotras), que no
   * tienen tarjeta: el nav en reposo más el aire hasta el titular. En Figma el
   * titular queda a 227px del nav (`y=320` con el nav en `y=93`).
   */
  pageHeroTop: `calc(${HERO_CARD_INSET} + ${NAV_REST_INNER} + clamp(6rem, 1rem + 12vw, 13.2rem))`,
  /**
   * Padding superior de un artículo del blog. Más corto que `pageHeroTop`: el
   * artículo arranca con un link de vuelta y un titular de lectura, no con un
   * hero. En el diseño son 96px debajo del header.
   */
  articleTop: `calc(${HERO_CARD_INSET} + ${NAV_REST_INNER} + clamp(4rem, 2rem + 5vw, 7rem))`,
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
 * Cómo se achica el hero (y el nav, en la home) en pantallas bajas: la clase
 * `hero-fit`, que genera el preset a partir de estos valores.
 *
 * En una notebook con poca altura —Windows con escala de 125–150% deja unos
 * 1280 × 560 de ventana— la tarjeta mide más que la pantalla: se cortaba abajo
 * y ni se veía la laptop. `hero-fit` le aplica un `zoom` que depende del alto
 * de la ventana, así la tarjeta entra entera con la misma composición que en
 * una pantalla grande: es un "alejar" del navegador, pero solo del hero.
 *
 * La escala es `(alto de la ventana − peek) / alto del hero`, entre `minScale`
 * y 1. CSS todavía no puede dividir largos para sacar un número, así que el
 * preset la escalona en franjas de `step` px de alto; cada franja usa la escala
 * de su borde inferior, así la tarjeta entra en toda la franja.
 */
export const heroFit = {
  /** Lo que queda a la vista debajo de la tarjeta, para que se note que sigue. */
  peek: 64,
  /**
   * Escala mínima. Más abajo, la letra más chica del hero (13px: eyebrow e
   * ítems) quedaría por debajo de 9px. A 0.7 el hero entra entero hasta
   * ~545px de alto de ventana.
   */
  minScale: 0.7,
  /** Cada cuántos px de alto de ventana cambia la escala. */
  step: 20,
  /** Solo desde `xl` (80rem): ahí la laptop va al costado del texto. */
  minWidth: '80rem',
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
