/**
 * Textos del panel de administración del blog (`/admin`).
 *
 * Excepción deliberada a "un diccionario por idioma": el panel es una
 * herramienta interna del equipo de Kora y está solo en español. Por eso no
 * forma parte del tipo `Dictionary`, que exige es/en/pt.
 */
export const adminCopy = {
  meta: {
    title: 'Panel del blog',
    titleTemplate: '%s · Panel del blog',
  },

  brand: 'Blog · panel',

  setup: {
    dbMissing: {
      title: 'Falta conectar la base de datos',
      body: 'El panel necesita la variable DATABASE_URL. En local va en .env.local (la rama "desarrollo" de Neon); en Vercel la crea la integración con Neon.',
    },
    sessionMissing: {
      title: 'Falta SESSION_SECRET',
      body: 'Cargá un SESSION_SECRET de al menos 32 caracteres: en .env.local para local, y en las variables del proyecto en Vercel.',
    },
  },

  login: {
    title: 'Entrar al panel',
    email: 'Email',
    password: 'Contraseña',
    submit: 'Entrar',
    submitting: 'Entrando…',
    required: 'Completá el email y la contraseña.',
  },

  password: {
    title: 'Cambiar la contraseña',
    mustChange: 'Es tu primer ingreso: elegí una contraseña propia para seguir.',
    current: 'Contraseña actual',
    currentTemporary: 'Contraseña temporal',
    next: 'Contraseña nueva',
    confirm: 'Repetí la contraseña nueva',
    hint: 'Al menos 10 caracteres.',
    tooShort: 'Tiene que tener al menos 10 caracteres.',
    mismatch: 'Las dos contraseñas no coinciden.',
    sameAsCurrent: 'Tiene que ser distinta de la actual.',
    submit: 'Guardar contraseña',
    submitting: 'Guardando…',
    success: 'Listo, la contraseña quedó cambiada.',
    back: 'Volver a las notas',
  },

  header: {
    viewSite: 'Ver el blog',
    changePassword: 'Contraseña',
    logout: 'Cerrar sesión',
  },

  list: {
    title: 'Notas',
    empty: 'Todavía no hay notas. Creá la primera con "Nueva nota".',
    untitled: 'Sin título',
    columns: {
      featured: 'Destacada',
      title: 'Título',
      category: 'Categoría',
      status: 'Estado',
      date: 'Fecha',
      updated: 'Última edición',
    },
    noDate: '—',
    by: 'por {name}',
    feature: 'Destacar en la portada del blog',
    isFeatured: 'Es la nota destacada',
    featureOnlyPublished: 'Solo se puede destacar una nota publicada',
    featureDone: 'Listo: es la nota destacada del blog.',
  },

  newPost: {
    button: 'Nueva nota',
    title: '¿Qué tipo de nota?',
    note: 'La plantilla no se puede cambiar después.',
    cancel: 'Cancelar',
    creating: 'Creando…',
  },

  templates: {
    editorial: {
      label: 'Editorial',
      description: 'Artículo con resumen en viñetas y cuerpo por bloques.',
    },
    radar: {
      label: 'Radar IA',
      description: 'Novedades del mes, cada una con su relevancia y un consejo.',
    },
  },

  status: {
    draft: 'Borrador',
    published: 'Publicada',
    'published-with-changes': 'Publicada · cambios sin publicar',
  },

  blockKinds: {
    paragraph: 'Párrafo',
    heading: 'Subtítulo',
    quote: 'Cita',
  },

  locales: {
    es: 'ES',
    en: 'EN',
    pt: 'PT',
  },

  editor: {
    back: 'Notas',
    sections: {
      meta: 'Datos de la nota',
      texts: 'Textos',
      summaryEditorial: 'Resumen',
      summaryRadar: 'Resumen',
      body: 'Cuerpo',
      items: 'Novedades',
      steps: 'Qué hacer con esto',
    },
    localesHelp:
      'La pestaña elige en qué idioma escribís. Los bloques, las novedades y los pasos son los mismos en los 3 idiomas.',
    tabComplete: 'completo',
    tabIncomplete: 'falta completar',
    fields: {
      template: 'Plantilla',
      category: 'Categoría',
      slug: 'Dirección (slug)',
      slugHelp: 'Se arma sola con el título en español hasta que la edites.',
      slugLocked:
        'La nota ya se publicó: la dirección no cambia, para no romper links compartidos.',
      slugInvalid: 'Solo minúsculas, números y guiones simples.',
      date: 'Fecha',
      dateHelp: 'Si la dejás vacía, se completa con la de hoy al publicar.',
      readMinutes: 'Minutos de lectura',
      readMinutesAuto: 'Se calcula con el texto en español.',
      readMinutesManual: 'Lo editaste a mano.',
      readMinutesInvalid: 'Tiene que ser un número entero entre 1 y 120.',
      recalculate: 'Volver al cálculo',
      cover: 'Portada',
      coverUpload: 'Subir imagen',
      coverReplace: 'Cambiar imagen',
      coverUploading: 'Subiendo…',
      coverHelp: 'JPG, PNG o WEBP, hasta 4 MB.',
      coverEmpty: 'Sin portada',
      kicker: 'Volanta',
      title: 'Título',
      excerpt: 'Bajada corta (en las listas)',
      lead: 'Bajada larga',
      subscribeTitle: 'Titular de la suscripción',
      bullet: 'Viñeta {n}',
      blockKind: 'Tipo',
      block: 'Bloque {n}',
      item: 'Novedad {n}',
      itemArea: 'Área',
      itemCategory: 'Categoría',
      itemTitle: 'Título',
      itemDescription: 'Descripción',
      itemRelevance: 'Relevancia',
      itemAdvice: 'Consejo',
      step: 'Paso {n}',
      stepTitle: 'Título',
      stepDescription: 'Descripción',
    },
    list: {
      addBullet: 'Agregar viñeta',
      addBlock: 'Agregar bloque',
      addItem: 'Agregar novedad',
      addStep: 'Agregar paso',
      remove: 'Quitar',
      moveUp: 'Subir',
      moveDown: 'Bajar',
      empty: 'Todavía no hay ninguno.',
    },
    /** Nombres de los campos en la lista de "qué falta para publicar". */
    missing: {
      title: 'Para publicar falta completar',
      more: 'y {n} más',
      fields: {
        cover: 'Portada',
        kicker: 'Volanta',
        title: 'Título',
        excerpt: 'Bajada corta',
        lead: 'Bajada larga',
        subscribeTitle: 'Titular de la suscripción',
        summary: 'Resumen',
      },
      lists: {
        summary: { item: 'Resumen · viñeta {n}', empty: 'Resumen: agregá al menos una viñeta' },
        body: { item: 'Cuerpo · bloque {n}', empty: 'Cuerpo: agregá al menos un bloque' },
        items: { item: 'Novedad {n}', empty: 'Novedades: agregá al menos una' },
        steps: { item: 'Paso {n}', empty: 'Qué hacer con esto: agregá al menos un paso' },
      },
      itemFields: {
        area: 'Área',
        title: 'Título',
        description: 'Descripción',
        advice: 'Consejo',
      },
    },
    actions: {
      save: 'Guardar',
      saving: 'Guardando…',
      saved: 'Guardado.',
      preview: 'Vista previa',
      previewIn: 'Vista previa en {locale}',
      publish: 'Publicar',
      publishChanges: 'Publicar cambios',
      publishing: 'Publicando…',
      published: 'Publicada: ya está en el sitio.',
      incomplete: 'Falta completar algunos campos para publicar.',
      unpublish: 'Despublicar',
      unpublished: 'La nota salió del sitio. El borrador queda.',
      discard: 'Descartar cambios',
      discarded: 'Volviste a la versión publicada.',
      delete: 'Borrar',
      deleted: 'Nota borrada.',
      unsavedHint: 'Cambios sin guardar',
    },
    confirm: {
      cancel: 'Cancelar',
      unpublish: {
        title: '¿Despublicar la nota?',
        body: 'Sale del sitio en los 3 idiomas. El borrador queda y la podés volver a publicar.',
        confirm: 'Despublicar',
      },
      discard: {
        title: '¿Descartar los cambios?',
        body: 'El borrador vuelve a la versión publicada. Lo que cambiaste desde la última publicación se pierde.',
        confirm: 'Descartar',
      },
      delete: {
        title: '¿Borrar la nota?',
        body: 'Esta nota se borra para siempre, en los 3 idiomas, con su portada.',
        confirm: 'Borrar para siempre',
      },
    },
    unsaved: 'Hay cambios sin guardar. ¿Salir igual?',
    /** La sesión se cayó en medio de una edición: se resuelve en otra pestaña. */
    sessionLost: {
      expired:
        'Tu sesión venció. Entrá de nuevo en otra pestaña y después volvé a guardar: lo que escribiste sigue acá.',
      passwordChange:
        'Hay que cambiar la contraseña. Hacelo en otra pestaña y después volvé a guardar: lo que escribiste sigue acá.',
      action: 'Abrir otra pestaña',
    },
  },

  /** Mensajes por código de error del BFF (`src/server/auth/guard.ts`). */
  errors: {
    VALIDATION_ERROR: 'Hay un dato con un formato inválido. Revisá el formulario.',
    INVALID_CREDENTIALS: 'Email o contraseña incorrectos.',
    UNAUTHORIZED: 'Tu sesión venció. Volvé a entrar.',
    PASSWORD_CHANGE_REQUIRED: 'Primero cambiá la contraseña temporal.',
    FORBIDDEN_ORIGIN: 'El pedido no salió del panel. Recargá la página.',
    NOT_FOUND: 'La nota ya no existe.',
    SLUG_TAKEN: 'Otra nota ya usa esta dirección.',
    SLUG_LOCKED: 'La nota ya se publicó: la dirección no se puede cambiar.',
    NOT_PUBLISHED: 'Solo se puede destacar una nota publicada.',
    CONFLICT:
      'La nota cambió en otra pestaña o la editó otra persona. Copiá lo que no guardaste y recargá la página.',
    FILE_TOO_LARGE: 'La imagen pesa más de 4 MB.',
    FILE_TYPE: 'La imagen tiene que ser JPG, PNG o WEBP.',
    INCOMPLETE: 'Falta completar algunos campos para publicar.',
    LOCKED: 'Demasiados intentos fallidos. Probá de nuevo en 15 minutos.',
    DB_NOT_CONFIGURED: 'Falta conectar la base de datos.',
    BLOB_NOT_CONFIGURED: 'Falta conectar Vercel Blob: todavía no se pueden subir imágenes.',
    SESSION_NOT_CONFIGURED: 'Falta configurar SESSION_SECRET.',
    generic: 'Algo falló. Probá de nuevo en un momento.',
  },

  /** Franja de la nota abierta en vista previa (la ve solo el equipo). */
  preview: {
    label: 'Vista previa del borrador · solo la ve el equipo de Kora',
    exit: 'Salir de la vista previa',
  },
} as const;
