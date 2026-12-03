import type { PostsCopy } from '@/features/blog';

import { esPosts } from './posts/es';

/**
 * Diccionario español — **fuente de verdad del tipo `Dictionary`**.
 *
 * Los otros idiomas se tipan contra este, así que si acá se agrega una clave,
 * TypeScript obliga a traducirla en `en` y `pt`. El copy sale del diseño de
 * Figma (frame `TIPO 2`).
 */
export const es = {
  meta: {
    tagline: 'Ingeniería · Software · AI aplicada',
    description:
      'Visión sistémica para que PyMEs y startups se modernicen con tecnología accesible y consultoría inteligente.',
  },

  nav: {
    home: 'Inicio',
    solutions: 'Soluciones',
    about: 'Nosotras',
    blog: 'Blog',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    skipToContent: 'Saltar al contenido',
    changeLanguage: 'Cambiar idioma',
    mainNavigation: 'Navegación principal',
  },

  /** Pantalla que reemplaza a la página si algo falla en el navegador. */
  /** Botón flotante de WhatsApp: no tiene texto visible, esto es lo que lee un lector de pantalla. */
  whatsappButton: {
    label: 'Escribinos por WhatsApp',
  },

  errorPage: {
    title: 'Algo no cargó como debía',
    description: 'Fue un error nuestro, no tuyo. Recargá la página y debería volver a funcionar.',
    retry: 'Recargar la página',
    home: 'Ir al inicio',
  },

  hero: {
    /**
     * El titular va en tres renglones fijos, como en el diseño. `steel` y `warm`
     * son los tramos con degradé: gris acero y taupe → ámbar.
     */
    title: {
      line1: 'Ayudamos a PyMEs',
      line2: 'y startups',
      steel: 'a destrabar',
      warm: 'sus operaciones',
    },
    subtitle:
      'Entendemos cómo funciona tu empresa, diseñamos la solución que necesita y la implementamos combinando ingeniería de procesos, software, automatización e IA.',
    ctaPrimary: 'Agendar una consulta',
    ctaSecondary: 'Conocer nuestras soluciones',
  },

  whyKora: {
    eyebrow: 'Hay procesos que funcionan,\nhasta que dejan de hacerlo.',
    title: '¿Por qué las empresas eligen',
    titleHighlight: 'Kora Advisory',
    titleSuffix: '?',
    cards: {
      entendemos: {
        title: 'Entendemos cómo trabaja tu empresa',
        description: 'Mapeamos tu diaria para encontrar fricciones y oportunidades de mejora',
      },
      ordenamos: {
        title: 'Ordenamos tus procesos',
        description: 'Organizamos la información y hacemos más claros tus procesos',
      },
      digital: {
        title: 'Pasamos todo a digital',
        description: 'Consolidamos papeles y planillas en herramientas fáciles de usar',
      },
      automatizamos: {
        title: 'Automatizamos lo repetitivo',
        description: 'Usamos IA para que tu equipo se enfoque en lo que realmente importa',
      },
      visibilidad: {
        title: 'Damos visibilidad',
        description: 'Desarrollamos dashboards para que veas tu negocio en tiempo real',
      },
      autonomia: {
        title: 'Dejamos autonomía',
        description: 'Documentamos y capacitamos para que todo funcione sin nosotras',
      },
    },
  },

  solutions: {
    eyebrow: 'Nuestras soluciones',
    overline: 'Una misma forma de pensar',
    title: 'Distintas formas de',
    titleHighlight: 'intervenir',
    units: {
      consultoria: {
        tab: 'Consultoría',
        title: 'Optimizamos procesos',
        description:
          'Estructuramos tus procesos y logística para eliminar ineficiencias, simplificar tareas y ordenar el día a día de tu negocio.',
        bullets: ['Diagnóstico de procesos', 'Plan de acción', 'Seguimiento de resultados'],
        cta: 'Quiero optimizar',
      },
      automatizaciones: {
        tab: 'Soluciones digitales',
        title: 'Digitalizamos tu negocio',
        description:
          'Brindamos servicios digitales por proyecto: automatizaciones, desarrollo web y sistemas adaptados para PyMEs y startups que quieren crecer.',
        bullets: ['Software a medida', 'Desarrollo web', 'Comunicación y perfiles online'],
        cta: 'Obtener mi diagnóstico',
      },
      capacitaciones: {
        tab: 'Implementación',
        title: 'Lo dejamos funcionando',
        description:
          'Dejamos los procesos rediseñados, las herramientas funcionando y tu equipo capacitado para sostenerlas.',
        bullets: [
          'Cambios documentados',
          'Tableros de gestión integral',
          'SOPs y equipo capacitado',
        ],
        cta: 'Potenciar mi negocio',
      },
    },
  },

  nextStep: {
    overline: 'Tu próximo paso',
    title: 'Sistemas que trabajan solos, no dependen de vos',
    description: 'Cada proyecto empieza con una conversación.',
    cta: 'Contactanos',
  },

  comparison: {
    /** Va en mayúsculas por CSS: escrito así se lee bien en un lector de pantalla. */
    eyebrow: 'De la operación actual a un sistema integrado',
    title: 'Una forma más simple de trabajar',
    todayLabel: 'Hoy',
    koraLabel: 'Con Kora',
    /** Describe la lista para lectores de pantalla. */
    listLabel: 'Cómo cambia tu operación con Kora',
    /** Une cada par para lectores de pantalla: "Excel, pasa a ser, Sistema". */
    transitionLabel: 'pasa a ser',
    rows: {
      excel: { today: 'Excel', kora: 'Sistema' },
      whatsapp: { today: 'WhatsApp', kora: 'Automatizaciones' },
      manuales: { today: 'Procesos manuales', kora: 'Software a medida' },
      duplicada: { today: 'Información duplicada', kora: 'Automatizaciones' },
      disperso: { today: 'Conocimiento disperso', kora: 'Datos sincronizados' },
      descoordinados: { today: 'Sistemas descoordinados', kora: 'Procesos escalables' },
      fragmentado: { today: 'Fragmentado', kora: 'Sistémico' },
    },
  },

  method: {
    title: 'Kora en 4 pasos',
    /** Describe el diagrama completo para lectores de pantalla. */
    diagramLabel:
      'Método de Kora en cuatro pasos: entendemos, priorizamos, construimos y lo dejamos funcionando.',
    steps: {
      entendemos: {
        label: 'Entendemos',
        description: 'Vemos cómo funciona hoy. Sin asumir que hay que cambiar todo.',
      },
      priorizamos: {
        label: 'Priorizamos',
        description: 'Encontramos dónde una mejora puede generar más impacto.',
      },
      construimos: {
        label: 'Construimos',
        description: 'Automatizamos, conectamos o desarrollamos lo que haga falta.',
      },
      funcionando: {
        label: 'Lo dejamos funcionando',
        description: 'Implementamos, documentamos y capacitamos a tu equipo.',
      },
    },
  },

  blog: {
    eyebrow: 'Blog',
    title: 'Ideas para modernizar tu empresa',
    cta: 'Ver artículos',
    readMore: 'Leer artículo',
  },

  blogPage: {
    meta: {
      title: 'Blog',
      description:
        'Notas de operación de Kora: cómo estandarizar, qué digitalizar primero y cuándo tiene sentido automatizar en una PyME.',
    },
    hero: {
      eyebrow: 'Blog · Notas de operación',
      title: 'Procesos que se sostienen solos.',
      subtitle:
        'Lo que aprendemos ordenando la operación de PyMEs: cómo estandarizar, qué digitalizar primero y cuándo tiene sentido automatizar.',
    },
    featured: {
      label: 'Destacado',
      cta: 'Leer artículo',
    },
    archive: {
      title: 'Archivo',
      categoriesTitle: 'Categorías',
      all: 'Todas',
      countOne: '{count} artículo',
      countOther: '{count} artículos',
    },
    newsletter: {
      eyebrow: 'Newsletter',
      title: 'Una nota por semana. Sin ruido.',
      description:
        'Procesos, herramientas y el Radar IA con lo que de verdad cambia algo para una PyME.',
      submit: 'Suscribirme',
      note: 'Te podés dar de baja cuando quieras.',
    },
    categories: {
      estandarizacion: 'Estandarización',
      digitalizacion: 'Digitalización',
      automatizacion: 'Automatización',
      'gestion-del-conocimiento': 'Gestión del conocimiento',
      'radar-ia': 'Radar IA',
    },
    article: {
      back: 'Blog',
      author: 'Equipo kora.',
      readTime: '{minutes} min de lectura',
      readTimeShort: '{minutes} min',
      summaryTitle: 'En resumen',
      stepsTitle: 'Qué hacer con esto',
      relevanceTitle: '¿Te importa?',
    },
    relevance: {
      now: 'Sí, ahora',
      watch: 'Seguilo',
      later: 'Todavía no',
    },
  },

  newsletter: {
    title: 'Recibí nuestros artículos en tu email',
    description: 'Ideas prácticas sobre IA, procesos y digitalización.\nSin spam.',
    placeholder: 'tu@empresa.com',
    submitLabel: 'Suscribirme al newsletter',
    success: 'Listo, ya estás suscripto.',
    error: 'No pudimos suscribirte. Probá de nuevo en un momento.',
  },

  faqs: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Preguntas que tenés derecho a hacer',
    items: {
      implementan: {
        question: '¿Ustedes implementan o solo nos aconsejan qué hacer?',
        answer:
          'Implementamos. El diagnóstico es el punto de partida, no el entregable: dejamos los procesos rediseñados, las herramientas funcionando y tu equipo capacitado para sostenerlas.',
      },
      tecnologica: {
        question: '¿Necesitamos ser una empresa tecnológica para trabajar con ustedes?',
        answer:
          'No. Trabajamos con empresas que hoy operan con papel, planillas y WhatsApp. Justamente ahí es donde una mirada de ingeniería genera más impacto.',
      },
      capacitacionPuntual: {
        question: '¿Y si solo necesitamos una capacitación puntual, no un proyecto completo?',
        answer:
          'También. Las capacitaciones se contratan por separado, in-company o con certificación de UTN, sin necesidad de tomar un proyecto de consultoría.',
      },
      duracion: {
        question: '¿Cuánto dura un proyecto de consultoría?',
        answer:
          'Depende del alcance, pero un proyecto típico va de 8 a 16 semanas. Definimos el plazo y los entregables en la primera conversación, antes de que firmes nada.',
      },
      rubros: {
        question: '¿Trabajan con cualquier rubro o solo con industria?',
        answer:
          'Con cualquier rubro. El método es el mismo: entender cómo trabajás hoy, encontrar dónde se traba y ordenarlo. Lo que cambia es el vocabulario, no el enfoque.',
      },
      dependencia: {
        question: 'Una vez finalizado el proyecto, ¿seguimos dependiendo de Kora?',
        answer:
          'No, y es deliberado. Documentamos todo y capacitamos a tu equipo para que el sistema siga funcionando sin nosotras. Si querés seguir acompañado, es una decisión tuya, no una necesidad.',
      },
    },
  },

  about: {
    meta: {
      title: 'Nosotras',
      description:
        'Mirada sistémica, método propio. Conocé al equipo detrás de Kora: ingeniería industrial, comunicación y tecnología para modernizar PyMEs y startups.',
    },
    hero: {
      title: 'Mirada sistémica, método propio',
      subtitle:
        'Ordenamos procesos, digitalizamos flujos y dejamos un sistema que el equipo sostiene sin depender de nosotras.',
    },
    process: {
      title: '¿Cómo lo hacemos?',
      resultLabel: 'Resultado:',
      steps: {
        diagnostico: {
          title: 'Diagnóstico',
          description:
            'Relevamos tu operación, identificamos cuellos de botella y puntos de pérdida.',
          result: 'un mapa de la operación con prioridades definidas.',
        },
        implementacion: {
          title: 'Implementación',
          description:
            'Estandarizamos procesos, digitalizamos flujos críticos y capacitamos al equipo.',
          result: 'procesos documentados y herramientas que conectan.',
        },
        sistema: {
          title: 'Sistema funcionando',
          description: 'Dashboards, manuales, paneles, y automatizaciones activas.',
          result: 'la empresa crece, el caos no.',
        },
      },
      cta: 'Agendar diagnóstico',
    },
    intro: {
      title: 'Nosotras',
      subtitle: 'Precisión técnica y estrategia institucional: el equipo detrás de Kora.',
    },
    story: {
      eyebrow: 'Sobre nosotras',
      title: 'El equipo detrás de',
      titleHighlight: 'kora',
      /** Párrafos en el orden del recorrido: alternan izquierda / derecha. */
      paragraphs: [
        'Clara Yedlin, Lucía Gonzalez Righi y Luciana Gonella, cofundadoras de Kora.',
        'Unimos nuestras trayectorias en Ingeniería Industrial (UTN-FRBA) y Comunicación Publicitaria (UCA), combinando años de experiencia en empresas tecnológicas con una visión sistémica entre ingeniería, comunicación, tecnología y gestión de proyectos.',
        'Además de nuestra formación académica, contamos con experiencia en ventas consultivas de software, lo que nos permite comprender tanto las necesidades operativas del cliente como las posibilidades reales de implementación tecnológica.',
        'Esta doble perspectiva nos ayuda a traducir problemas operativos en soluciones prácticas, escalables y comercialmente viables.',
        'Juntas creamos Kora, una empresa que combina lo mejor de la ingeniería con herramientas del mundo tech y una visión integral de comunicación para ayudar a PyMEs y startups a modernizarse.',
      ],
    },
    team: {
      overline: 'El equipo',
      title: 'Las personas detrás de Kora',
      linkedinLabel: 'Ver el perfil de LinkedIn de',
      /** Rótulo del dorso de cada card. */
      backLabel: 'Cofundadora',
      /**
       * `bio` va en el dorso de la card. Borrador de Claude armado con lo que
       * dice el recorrido: falta que cada una confirme o mande el suyo.
       */
      members: {
        clara: {
          name: 'Clara Yedlin',
          role: 'Ing Industrial',
          school: 'UTN Buenos Aires',
          bio: 'Mira cada operación como un sistema: encuentra dónde se traba el trabajo, ordena el proceso y lo deja medido para que el caos no vuelva.',
        },
        lucia: {
          name: 'Lucía Gonzalez Righi',
          role: 'Ing Industrial',
          school: 'UTN Buenos Aires',
          bio: 'Traduce los problemas del día a día en soluciones concretas, con herramientas que el equipo puede sostener sin depender de nadie.',
        },
        luciana: {
          name: 'Luciana Gonella',
          role: 'Comunicación',
          school: 'UCA Buenos Aires',
          bio: 'Se ocupa de que cada cambio se entienda: ordena el mensaje, acompaña al equipo en la adopción y cuida cómo se comunica Kora.',
        },
      },
    },
    values: {
      overline: 'Nuestros valores',
      title: 'Lo que nos mueve',
      items: {
        compromiso: {
          title: 'Compromiso',
          description:
            'Relevamos tu operación, identificamos cuellos de botella y puntos de pérdida.',
        },
        empatia: {
          title: 'Empatía',
          description: 'Entendemos el contexto de tu equipo antes de proponer cualquier cambio.',
        },
        innovacion: {
          title: 'Innovación',
          description:
            'Combinamos ingeniería industrial con herramientas tech para soluciones que realmente escalan.',
        },
        exito: {
          title: 'Éxito del cliente',
          description:
            'Tu resultado es nuestro resultado. Medimos el éxito en función del impacto real.',
        },
        agilidad: {
          title: 'Agilidad',
          description:
            'Implementamos rápido, aprendemos en el camino y nos adaptamos sin perder el foco en el objetivo.',
        },
      },
    },
  },

  contact: {
    eyebrow: 'Contacto',
    title: 'Empecemos a trabajar',
    titleHighlight: 'juntos',
    description: 'Contanos qué necesitás y te responderemos a la brevedad.',
    fieldName: 'Nombre*',
    fieldCompany: 'Empresa*',
    fieldEmail: 'Email*',
    fieldMessage: '¿Qué está pasando?*',
    submitLabel: 'Hablemos',
    submitting: 'Enviando…',
    success: 'Mensaje enviado. Te respondemos a la brevedad.',
    error: 'No pudimos enviar el mensaje. Escribinos a info@kora.ar mientras lo revisamos.',
    validation: {
      name: 'Decinos tu nombre.',
      company: 'Decinos de qué empresa sos.',
      email: 'Revisá el email, no parece válido.',
      messageShort: 'Contanos un poco más — al menos 10 caracteres.',
      messageLong: 'Máximo 2000 caracteres.',
    },
  },

  posts: esPosts,
} as const;

/**
 * Ensancha los literales de `es` a `string`, conservando la estructura de
 * claves. Sin esto, tipar `en: Dictionary` exigiría que el inglés repitiera
 * *textualmente* el texto en español.
 */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { readonly [K in keyof T]: Widen<T[K]> };

/**
 * Forma que deben cumplir todos los diccionarios.
 *
 * `posts` queda afuera de `Widen`: su `template`, `kind` y `relevance` son
 * discriminantes que el render necesita como literales, no como `string`.
 */
export type Dictionary = Widen<Omit<typeof es, 'posts'>> & { readonly posts: PostsCopy };
