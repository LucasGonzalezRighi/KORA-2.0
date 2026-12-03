/**
 * Movimiento. Consumido por los hooks de GSAP en `src/hooks/animations/`
 * y por las transiciones de Tailwind.
 */

export const durations = {
  instant: 0.12,
  fast: 0.24,
  base: 0.4,
  slow: 0.7,
  reveal: 0.9,
} as const;

export const easings = {
  /** Salida suave para reveals de scroll. */
  outExpoSoft: 'expo.out',
  outQuart: 'power2.out',
  inOut: 'power2.inOut',
  /** Rebote corto para marcas que "se encienden" (puntos del recorrido). */
  outBack: 'back.out(2)',
  /** Equivalentes en CSS, para transiciones de Tailwind. */
  cssOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
  cssInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
} as const;

/** Retrasos escalonados para listas que aparecen de a una. */
export const staggers = {
  tight: 0.06,
  base: 0.09,
  loose: 0.14,
} as const;

/** Distancia que recorre un elemento al aparecer desde abajo. */
export const revealOffset = 24;

/**
 * Qué queda cuando el usuario pide menos movimiento.
 *
 * `prefers-reduced-motion` significa **reducir**, no eliminar. Apagar todo deja
 * el sitio muerto para quien tenga esa preferencia activa — y en Windows se
 * activa sola con el ahorro de batería, así que es mucha más gente de la que
 * uno supone.
 *
 * Lo que marea es el *desplazamiento*: parallax, cosas que entran volando,
 * secciones que se fijan. Un fundido de opacidad no marea a nadie. Así que en
 * modo reducido se conservan los fundidos, sin movimiento y más cortos.
 */
export const reducedMotion = {
  /** Duración de los fundidos en modo reducido. */
  duration: 0.28,
  /** Escalonado mínimo, para que no aparezca todo de golpe. */
  stagger: 0.04,
} as const;

/**
 * Cuánto se desplaza cada capa de parallax, en px, a lo largo de todo su
 * recorrido de scroll. Positivo = baja más lento que la página.
 */
export const parallaxDepth = {
  subtle: 40,
  medium: 90,
  strong: 160,
} as const;

/**
 * Escala que gana la imagen del hero mientras se scrollea sobre ella.
 *
 * Tiene que dar más margen que el desplazamiento de su capa: con 1.15 sobre
 * 897px de alto sobran ~67px por lado, y la capa `subtle` se mueve 40px. Si se
 * sube el desplazamiento, hay que subir esto o se ve el borde de la imagen.
 */
export const heroZoom = 1.15;

/**
 * Coreografía de las transiciones. Estos son los números que separan una
 * animación que se siente cara de una que se siente hecha a las apuradas.
 *
 * Las tres reglas que codifican:
 *
 * 1. **Las cosas se van más rápido de lo que llegan.** Una salida lenta se lee
 *    como lag; una entrada lenta se lee como peso. De ahí `exit < enter`.
 * 2. **Las transiciones se solapan.** Lo que entra arranca antes de que termine
 *    de irse lo anterior: sin `overlap` hay un hueco muerto que se nota.
 * 3. **Hay tiempo muerto a propósito.** `dwell` es la porción del tramo donde
 *    nada se mueve y el contenido se puede leer. Sin esto todo está siempre en
 *    movimiento y no se entiende nada.
 */
export const choreography = {
  /** Duración de una entrada. */
  enter: 0.75,
  /** Duración de una salida. Deliberadamente menos de la mitad. */
  exit: 0.32,
  /**
   * Cuánto se adelanta la entrada respecto del fin de la salida.
   *
   * Bajado de 0.22 a 0.08 por un problema visible: con 0.22 el paso entrante
   * arrancaba cuando al anterior le quedaba el 70% de su salida, así que durante
   * buena parte del tramo había **dos títulos legibles encima del otro**. En
   * movimiento continuo se disimula; frenando el scroll a mitad de camino —que
   * es lo que hace cualquiera— se ve como texto fantasma y una regla cruzando
   * la frase.
   *
   * No va a cero: el hueco muerto que menciona la regla 2 es real. 0.08 deja
   * apenas el empalme, sin que las dos frases se puedan leer a la vez.
   */
  overlap: 0.08,
  /**
   * Proporción del tramo en la que el paso queda quieto y legible.
   *
   * Bajado de 0.55 a 0.4 junto con el largo de la secuencia: la pausa era la
   * mitad del recorrido y se sentía como scroll que no responde.
   */
  dwell: 0.4,
  /**
   * Suavizado del scrub, en segundos de "alcance".
   *
   * `scrub: true` ata la animación 1:1 al scroll y se siente rígida y nerviosa.
   * Un valor chico hace que la animación *persiga* al scroll con un poco de
   * inercia. Es el cambio más barato que separa lo amateur de lo profesional.
   */
  scrubSmoothing: 0.8,
  /**
   * Suavizado del scrub *de la secuencia de unidades*, más corto que el general.
   *
   * Existe separado porque ahí el scroll no mueve solo contenido: mueve también
   * el riel de progreso del índice, que es la señal de "esto lo controlás vos".
   * Con 0.8 el riel llegaba tarde respecto del dedo y la sección se sentía
   * trabada — el mismo suavizado que en un parallax se lee como elegante, en un
   * indicador de posición se lee como lag. Bajado otra vez, de 0.45 a 0.3, con
   * el recorrido más corto: la sección tiene que seguir al dedo.
   */
  sequenceScrub: 0.3,
} as const;

/**
 * Atracción magnética de los CTA principales.
 *
 * `strength` es la fracción de la distancia al cursor que el botón se deja
 * arrastrar. Por encima de ~0.2 el botón "persigue" al cursor y se siente
 * agresivo; el efecto funciona cuando apenas se insinúa.
 *
 * `maxOffset` es un tope duro en px: aunque se suba `strength` o `radius`, el
 * botón nunca se despega tanto como para desalinearse de su contexto.
 */
export const magnetic = {
  strength: 0.14,
  radius: 70,
  maxOffset: 9,
} as const;

/** Easings de la coreografía: entrar decidido, salir rápido. */
export const choreographyEase = {
  enter: 'power3.out',
  exit: 'power2.in',
} as const;

/**
 * La señal que recorre las flechas de "Hoy → Con Kora".
 *
 * Es un pulso ámbar que viaja por cada flecha y, al llegar, enciende el tile
 * de la columna "Con Kora". Las filas se disparan en cascada, de arriba hacia
 * abajo, así la tabla se lee como un sistema que se va conectando y no como
 * siete luces sueltas parpadeando a la vez.
 *
 * `rest` es tiempo muerto a propósito (la regla 3 de `choreography`): sin
 * pausa entre vueltas el pulso se vuelve ruido y compite con el texto.
 */
export const signalFlow = {
  /** Lo que tarda el pulso en recorrer una flecha. */
  travel: 0.9,
  /** Desfase entre una fila y la siguiente. */
  cascade: 0.3,
  /** Encendido del tile cuando llega el pulso: subida + bajada. */
  igniteIn: 0.18,
  igniteOut: 0.7,
  /** Pausa entre una vuelta completa y la siguiente. */
  rest: 1.8,
  /** Cuánto se desplaza el texto de cada columna al entrar, en px. */
  enterShift: 10,
  /** Escala desde la que "aparece" el tile. */
  tileFrom: 0.6,
} as const;

/**
 * El fondo animado del hero (`useLivingGradient`): un metal naranja líquido
 * que se mueve, hecho con ruido simplex.
 *
 * Lo caro es cuántos píxeles calcula el shader por cuadro, no el movimiento,
 * así que se dibuja a menos resolución y a menos cuadros: el relieve es tan
 * suave que el navegador lo agranda sin que se note, y a 30 cuadros un
 * movimiento de esta velocidad se ve fluido.
 */
export const livingGradient = {
  /**
   * Velocidad del movimiento: unidades de ruido por segundo. Era 0.045 y
   * Lucas lo quiso "que se mueva más".
   */
  speed: 0.11,
  /** Zoom del ruido: más alto, manchas más chicas y más numerosas. */
  fieldScale: 1.15,
  /** Fracción de la resolución de pantalla a la que se dibuja (1 = nativa). */
  renderScale: 0.5,
  /** Tope de densidad de píxeles: en pantallas retina no hace falta más. */
  maxPixelRatio: 1.5,
  /** Cuadros por segundo del dibujo. */
  fps: 30,
} as const;

/**
 * Las cards del equipo (Nosotras), que se dan vuelta al pasar el cursor y
 * muestran una descripción sobre el metal naranja.
 *
 * El giro es parejo a propósito: sale y llega despacio (`inOut`) y no rebota.
 * Un giro rápido o con rebote se ve de juguete, y el pedido fue "sutil,
 * prolijo". `perspective` es la distancia de la cámara en px: con menos, el
 * borde que se acerca se agranda y la card parece deformarse.
 *
 * El texto del dorso entra apenas después de que la card pasó de canto
 * (`itemsDelay`), subiendo `itemsShift` px, de a uno.
 */
export const flipCard = {
  duration: 0.8,
  ease: 'power3.inOut',
  perspective: 1400,
  /** Cuánto se levanta la card mientras está dada vuelta, en px. */
  lift: 6,
  itemsDelay: 0.32,
  itemsDuration: 0.5,
  itemsShift: 8,
  itemsStagger: 0.06,
  /** Lo que tarda el brillo en cruzar el dorso mientras la card gira. */
  sheenDuration: 1.1,
} as const;
