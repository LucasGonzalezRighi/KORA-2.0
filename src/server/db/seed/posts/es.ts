import type { PostCopy } from '@/features/blog/types';

import type { SeedSlug } from '../meta';

/**
 * Artículos del blog en español. Las 7 notas del diseño "Blog kora.": de las
 * 2 primeras el diseño trae el texto completo; de las otras 5 solo el título,
 * la bajada, la fecha y los minutos, y el cuerpo es un borrador de Claude.
 */
export const esPosts: Record<SeedSlug, PostCopy> = {
  'radar-ia-edicion-14': {
    template: 'radar',
    kicker: 'Radar IA · Edición 14',
    title: 'Cuatro novedades y cuáles importan para tu operación',
    excerpt: 'Lo que salió este mes, filtrado por impacto real en una PyME.',
    lead: 'Leímos lo que salió este mes y lo filtramos con una sola pregunta: ¿le cambia algo a una PyME de 10 a 80 personas?',
    summary:
      'Una novedad para probar ya, una para seguir de cerca y dos que por ahora podés ignorar.',
    items: [
      {
        area: 'Herramientas de oficina',
        category: 'digitalizacion',
        title: 'Las planillas ya leen facturas en PDF',
        description:
          'Los asistentes integrados en las hojas de cálculo más usadas pueden extraer proveedor, fecha e importe de un lote de facturas y volcarlos en columnas. Sin integraciones ni código.',
        relevance: 'now',
        advice: 'Si cargás facturas a mano, probalo esta semana.',
      },
      {
        area: 'Atención al cliente',
        category: 'automatizacion',
        title: 'Respuestas automáticas en WhatsApp con tu propia base',
        description:
          'Varias plataformas de mensajería para empresas permiten conectar un documento de preguntas frecuentes y responder consultas simples fuera de horario.',
        relevance: 'watch',
        advice: 'Sirve solo si tus preguntas frecuentes ya están escritas.',
      },
      {
        area: 'Agentes',
        category: 'radar-ia',
        title: 'Agentes que operan el navegador por vos',
        description:
          'Los nuevos agentes completan formularios y navegan sistemas web de punta a punta. Impresionan en demos, pero todavía fallan en tareas largas con excepciones.',
        relevance: 'later',
        advice: 'Volvé a mirarlo en seis meses.',
      },
      {
        area: 'Conocimiento interno',
        category: 'gestion-del-conocimiento',
        title: 'Buscadores que responden sobre tus documentos',
        description:
          'Conectar la carpeta compartida a un asistente para "preguntarle" a los manuales ya es sencillo. El límite no es la herramienta: es que los documentos existan y estén al día.',
        relevance: 'later',
        advice: 'Primero ordená qué documentación tenés.',
      },
    ],
    steps: [
      {
        title: 'Probá la lectura de facturas con 20 PDFs',
        description: 'Compará el resultado con tu carga manual del mes pasado.',
      },
      {
        title: 'Escribí tus 15 preguntas frecuentes',
        description: 'Te sirven hoy para el equipo y mañana para automatizar.',
      },
      {
        title: 'Ignorá los agentes por ahora',
        description: 'Sin procesos escritos, no tienen qué ejecutar.',
      },
    ],
    subscribeTitle: 'El Radar IA llega una vez por mes.',
  },

  'si-depende-de-una-persona': {
    template: 'editorial',
    kicker: 'Serie Estandarización · Parte 2 de 4',
    title: 'Si depende de una persona, no es un proceso',
    excerpt: 'Cómo pasar del "lo sabe una persona" a un paso que cualquiera repite.',
    lead: 'Cómo detectar el conocimiento que vive en la cabeza de alguien y convertirlo en un paso que cualquiera del equipo puede repetir.',
    summary: [
      'Si una tarea se frena cuando alguien se toma vacaciones, es una dependencia, no un proceso.',
      'El primer paso no es un software: es escribir cómo se hace hoy, con errores incluidos.',
      'Un proceso está listo cuando otra persona lo ejecuta sin preguntar.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'En casi todas las PyMEs con las que trabajamos hay una persona que "sabe cómo se hace". Sabe qué cliente paga tarde, qué proveedor manda la factura mal y en qué planilla se anota la excepción. Mientras esa persona está, la operación funciona.',
      },
      {
        kind: 'paragraph',
        text: 'El problema aparece el día que no está. O el día que la empresa crece y esa persona ya no alcanza.',
      },
      { kind: 'heading', text: 'Tres señales de que hay conocimiento atrapado' },
      {
        kind: 'paragraph',
        text: 'La primera es la pregunta repetida: si alguien del equipo consulta lo mismo más de dos veces por semana, falta un paso escrito. La segunda es la planilla personal, esa que nadie más abre. La tercera es el cuello de botella con nombre propio.',
      },
      {
        kind: 'quote',
        text: 'Documentar no es burocracia. Es la condición para poder delegar.',
      },
      { kind: 'heading', text: 'Escribir primero, mejorar después' },
      {
        kind: 'paragraph',
        text: 'La tentación es diseñar el proceso ideal. Conviene lo contrario: registrar cómo se hace hoy, paso a paso, con quien lo hace. Recién con eso a la vista se ve qué sobra, qué falta y qué se puede automatizar.',
      },
      {
        kind: 'paragraph',
        text: 'Un buen registro entra en una página: disparador, pasos, responsable, herramienta y qué hacer cuando algo sale distinto.',
      },
      {
        kind: 'quote',
        text: 'Un proceso está listo cuando otra persona lo ejecuta sin preguntar.',
      },
      {
        kind: 'paragraph',
        text: 'Esa es la prueba que usamos. Si falla, el documento vuelve a quien lo escribió con las preguntas que surgieron. Dos o tres vueltas suelen alcanzar.',
      },
    ],
    steps: [
      {
        title: 'Listá las tareas con nombre propio',
        description: 'Anotá las que se frenan si una persona falta una semana.',
      },
      {
        title: 'Elegí una y escribila en una página',
        description: 'Disparador, pasos, responsable, herramienta y excepciones.',
      },
      {
        title: 'Hacé la prueba del reemplazo',
        description: 'Que otra persona la ejecute solo con el documento. Corregí lo que pregunte.',
      },
    ],
    subscribeTitle: 'Recibí la parte 3 cuando salga.',
  },

  'que-digitalizar-primero': {
    template: 'editorial',
    kicker: 'Digitalización · Por dónde empezar',
    title: 'Qué digitalizar primero cuando todo está en papel',
    excerpt: 'Un criterio simple: frecuencia por costo del error.',
    lead: 'Cuando todo vive en carpetas, cuadernos y planillas sueltas, digitalizar todo a la vez es la forma más rápida de no terminar nada. Un criterio para elegir el primer proceso.',
    summary: [
      'No se digitaliza todo junto: se elige un proceso y se lo termina.',
      'El criterio es frecuencia por costo del error: lo que pasa seguido y sale caro cuando falla va primero.',
      'Antes de elegir la herramienta, el proceso tiene que estar escrito.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'La escena se repite: facturas en una caja, pedidos en un cuaderno, el stock en una planilla que actualiza una sola persona. Cuando una PyME decide digitalizarse, la primera tentación es comprar un sistema que lo resuelva todo junto.',
      },
      {
        kind: 'paragraph',
        text: 'Casi nunca funciona. El equipo tiene que aprender diez cosas a la vez, los datos viejos no entran y a los tres meses conviven el sistema nuevo y el papel de siempre.',
      },
      { kind: 'heading', text: 'Frecuencia por costo del error' },
      {
        kind: 'paragraph',
        text: 'Para elegir por dónde empezar usamos dos preguntas. ¿Cada cuánto pasa? Y cuando sale mal, ¿cuánto cuesta? Un proceso que ocurre veinte veces por día y que, si falla, termina en un pedido mal entregado, va antes que uno que pasa una vez por mes y se corrige con un llamado.',
      },
      {
        kind: 'quote',
        text: 'Lo primero que se digitaliza no es lo más visible: es lo que más se repite y más caro sale cuando falla.',
      },
      { kind: 'heading', text: 'Escribir antes de digitalizar' },
      {
        kind: 'paragraph',
        text: 'Un proceso en papel tiene reglas que nadie anotó: quién firma, qué pasa si falta un dato, a quién se avisa. Si se pasa a un sistema sin escribirlas, el sistema las pierde y el equipo vuelve al cuaderno para resolver las excepciones.',
      },
      {
        kind: 'paragraph',
        text: 'Por eso el primer paso es una página por proceso: disparador, pasos, responsable, herramienta y excepciones. Con eso escrito, elegir la herramienta es mucho más fácil.',
      },
      {
        kind: 'paragraph',
        text: 'Terminado el primero, se mide: cuánto tiempo se ahorra y cuántos errores menos hay. Ese número es el que justifica el siguiente.',
      },
    ],
    steps: [
      {
        title: 'Listá los procesos que hoy viven en papel',
        description: 'Anotá al lado cuántas veces por semana ocurre cada uno.',
      },
      {
        title: 'Ponele un costo a cada error',
        description: 'Qué pasa cuando sale mal: plata, tiempo o un cliente enojado.',
      },
      {
        title: 'Empezá por el de mayor puntaje',
        description: 'Escribilo en una página antes de elegir la herramienta.',
      },
    ],
    subscribeTitle: 'Recibí la próxima nota cuando salga.',
  },

  'automatizar-un-desorden': {
    template: 'editorial',
    kicker: 'Automatización · Antes de la herramienta',
    title: 'Automatizar un desorden solo lo hace más rápido',
    excerpt: 'Por qué el orden va antes que la herramienta.',
    lead: 'Automatizar un proceso que no está claro no lo arregla: multiplica sus errores. Cómo saber si un proceso ya está listo para automatizarse.',
    summary: [
      'Una automatización repite exactamente lo que le dijeron, también los errores.',
      'Un proceso está listo para automatizarse cuando está escrito, se hace siempre igual y sus excepciones están identificadas.',
      'Empezar por un tramo chico y medible rinde más que automatizar todo de una vez.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'Cada vez más PyMEs llegan con la misma idea: "queremos automatizar". Las herramientas están al alcance de cualquiera y los ejemplos que circulan son tentadores: formularios que se cargan solos, avisos que salen sin que nadie los mande, reportes que se arman de noche.',
      },
      {
        kind: 'paragraph',
        text: 'El problema es que una automatización no piensa. Repite exactamente lo que le dijeron, a una velocidad que ninguna persona alcanza. Si el proceso tiene un error, ahora lo comete cien veces por día.',
      },
      { kind: 'heading', text: 'Tres preguntas antes de automatizar' },
      {
        kind: 'paragraph',
        text: '¿Está escrito? Si el proceso solo existe en la cabeza de alguien, no hay qué automatizar. ¿Se hace siempre igual? Si cada persona lo resuelve a su manera, la automatización va a elegir una sola y romper las otras. ¿Sabemos cuáles son las excepciones? Son las que más tiempo consumen, y las que una automatización mal pensada deja tiradas.',
      },
      {
        kind: 'quote',
        text: 'Si no podés explicar un proceso en una página, todavía no podés automatizarlo.',
      },
      { kind: 'heading', text: 'Empezar por un tramo' },
      {
        kind: 'paragraph',
        text: 'No hace falta automatizar un proceso de punta a punta. Conviene elegir el tramo más repetitivo y con menos excepciones, por ejemplo copiar los datos de un formulario a una planilla, y medir cuánto tiempo libera.',
      },
      {
        kind: 'paragraph',
        text: 'Con ese resultado a la vista, el siguiente tramo se decide con números y no con entusiasmo.',
      },
    ],
    steps: [
      {
        title: 'Elegí el proceso que querés automatizar',
        description: 'Respondé las tres preguntas: escrito, siempre igual, excepciones conocidas.',
      },
      {
        title: 'Si alguna respuesta es no, ordená primero',
        description: 'Escribilo y acordá con el equipo una sola forma de hacerlo.',
      },
      {
        title: 'Automatizá un tramo y medilo',
        description: 'Anotá cuánto tarda hoy y compará después de un mes.',
      },
    ],
    subscribeTitle: 'Recibí la próxima nota cuando salga.',
  },

  'el-manual-que-nadie-abre': {
    template: 'editorial',
    kicker: 'Gestión del conocimiento',
    title: 'El manual que nadie abre y cómo evitarlo',
    excerpt: 'Documentación corta, ubicada donde ocurre el trabajo.',
    lead: 'Casi todas las empresas tienen un manual y casi nadie lo usa. El problema no suele ser lo que dice, sino dónde está y cuánto cuesta encontrar la respuesta.',
    summary: [
      'Un manual largo y guardado en una carpeta lejana no se consulta: se adivina.',
      'La documentación útil es corta, está donde ocurre el trabajo y tiene alguien que la mantiene.',
      'Una página por proceso rinde más que un documento de cien.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'En muchas PyMEs el manual de procedimientos existe. Se escribió con esfuerzo, a veces con ayuda externa, y vive en una carpeta compartida con un nombre del estilo "Manual_v3_final". Lo abrió la persona que lo escribió y, con suerte, alguien en su primera semana.',
      },
      {
        kind: 'paragraph',
        text: 'Mientras tanto, el equipo sigue preguntando lo mismo por WhatsApp. No porque no le importe, sino porque preguntar es más rápido que buscar.',
      },
      { kind: 'heading', text: 'Por qué nadie lo abre' },
      {
        kind: 'paragraph',
        text: 'Hay tres motivos que se repiten. Es largo: para encontrar una respuesta hay que leer veinte páginas. Está lejos: vive en una carpeta que nadie tiene a mano mientras trabaja. Y está viejo: describe cómo se hacían las cosas hace dos años, así que nadie confía en lo que dice.',
      },
      {
        kind: 'quote',
        text: 'La documentación que no está donde ocurre el trabajo no existe para el equipo.',
      },
      { kind: 'heading', text: 'Corta, cerca y con responsable' },
      {
        kind: 'paragraph',
        text: 'La alternativa es documentar de a un proceso por página, con lo mínimo: qué lo dispara, los pasos, quién es responsable, qué herramienta se usa y qué hacer con las excepciones. Una página se lee en dos minutos y se actualiza en cinco.',
      },
      {
        kind: 'paragraph',
        text: 'Y esa página tiene que estar donde se trabaja: fijada en el grupo del equipo, enlazada desde la planilla que se usa, impresa al lado de la máquina. Si para encontrarla hay que salir de lo que uno está haciendo, no se va a consultar.',
      },
      {
        kind: 'paragraph',
        text: 'Por último, cada página necesita a alguien que la revise cuando el proceso cambia. Sin esa persona, la documentación envejece en meses.',
      },
      {
        kind: 'quote',
        text: 'Si una respuesta tarda más en encontrarse que en preguntarse, el equipo va a preguntar.',
      },
      {
        kind: 'paragraph',
        text: 'Una buena señal de que funciona: las preguntas repetidas bajan y, cuando alguien pregunta, la respuesta es un link.',
      },
    ],
    steps: [
      {
        title: 'Juntá las preguntas que más se repiten',
        description: 'Revisá una semana de mensajes del equipo y anotalas.',
      },
      {
        title: 'Escribí una página para cada una',
        description: 'Disparador, pasos, responsable, herramienta y excepciones.',
      },
      {
        title: 'Ponela donde se trabaja y asigná quién la mantiene',
        description:
          'Fijala en el grupo o en la planilla, y que alguien la revise cada vez que el proceso cambie.',
      },
    ],
    subscribeTitle: 'Recibí la próxima nota cuando salga.',
  },

  'una-pagina-por-proceso': {
    template: 'editorial',
    kicker: 'Serie Estandarización · Parte 1 de 4',
    title: 'Una página por proceso: la plantilla que usamos',
    excerpt: 'Disparador, pasos, responsable, herramienta y excepciones.',
    lead: 'La plantilla con la que documentamos procesos en cada PyME con la que trabajamos. Entra en una página y se completa en una tarde.',
    summary: [
      'Un proceso bien documentado entra en una página.',
      'Cinco campos alcanzan: disparador, pasos, responsable, herramienta y excepciones.',
      'La plantilla la completa quien hace el trabajo, no quien lo supervisa.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'Cuando empezamos a ordenar la operación de una empresa, lo primero que hacemos es escribir cómo funciona hoy. Para eso usamos siempre la misma plantilla: corta, con cinco campos y sin lugar para la teoría.',
      },
      { kind: 'heading', text: 'Los cinco campos' },
      {
        kind: 'paragraph',
        text: 'Disparador: qué hace que el proceso empiece. Un pedido que entra, un día del mes, el mail de un proveedor. Pasos: qué se hace, en orden y con verbos concretos, como "cargar", "revisar" o "enviar". Nada de "gestionar".',
      },
      {
        kind: 'paragraph',
        text: 'Responsable: una persona, con nombre y puesto. Si son dos, no es ninguna. Herramienta: dónde se hace cada paso, sea una planilla, un sistema o un cuaderno. Excepciones: qué pasa cuando algo sale distinto y a quién se le avisa.',
      },
      {
        kind: 'quote',
        text: 'Si un proceso no entra en una página, probablemente son dos procesos.',
      },
      { kind: 'heading', text: 'Cómo completarla' },
      {
        kind: 'paragraph',
        text: 'La plantilla la completa quien hace el trabajo, no quien lo supervisa. Quien supervisa describe cómo debería hacerse; el equipo sabe cómo se hace. Al principio lo que nos interesa es lo segundo.',
      },
      {
        kind: 'paragraph',
        text: 'Con la primera versión escrita, la probamos: otra persona ejecuta el proceso solo con la página. Lo que pregunta es lo que falta escribir.',
      },
    ],
    steps: [
      {
        title: 'Elegí un proceso que se haga todas las semanas',
        description: 'Mejor si hoy depende de una sola persona.',
      },
      {
        title: 'Completá los cinco campos con quien lo hace',
        description: 'Disparador, pasos, responsable, herramienta y excepciones.',
      },
      {
        title: 'Probala con otra persona',
        description: 'Que ejecute el proceso solo con la página y anotá lo que pregunte.',
      },
    ],
    subscribeTitle: 'Recibí cada parte de la serie cuando salga.',
  },

  'asistentes-de-correo': {
    template: 'radar',
    kicker: 'Radar IA · Edición 13',
    title: 'Asistentes de correo: útil para vos, riesgoso para el equipo',
    excerpt: 'Dónde ahorran tiempo y dónde generan retrabajo.',
    lead: 'Los asistentes que redactan, resumen y ordenan el correo ya vienen incluidos en las herramientas de siempre. Miramos cuatro usos y los separamos según lo que le hacen a un equipo, no a una persona.',
    summary:
      'Dos usos para aprovechar ya, uno para seguir de cerca y uno que por ahora conviene evitar.',
    items: [
      {
        area: 'Correo personal',
        category: 'digitalizacion',
        title: 'Resúmenes de hilos largos',
        description:
          'Los asistentes integrados en los clientes de correo más usados resumen en segundos un hilo de treinta mensajes: quién pidió qué, qué se decidió y qué quedó pendiente.',
        relevance: 'now',
        advice: 'Si heredás conversaciones largas, usalo desde hoy.',
      },
      {
        area: 'Redacción',
        category: 'automatizacion',
        title: 'Borradores de respuesta en un clic',
        description:
          'El asistente propone una respuesta a partir del mail recibido. Ahorra tiempo en las consultas que se repiten, pero el tono y los datos hay que revisarlos antes de enviar.',
        relevance: 'now',
        advice: 'Usalo para respuestas frecuentes, siempre con revisión.',
      },
      {
        area: 'Bandeja compartida',
        category: 'gestion-del-conocimiento',
        title: 'Clasificación automática de la casilla del equipo',
        description:
          'Algunas herramientas etiquetan y derivan los mails que entran a una casilla compartida. Funciona cuando las categorías están definidas; si no, cada mail termina en un lugar distinto.',
        relevance: 'watch',
        advice: 'Sirve solo si el equipo ya acordó cómo se clasifica.',
      },
      {
        area: 'Atención al cliente',
        category: 'radar-ia',
        title: 'Respuestas a clientes sin revisión',
        description:
          'Dejar que el asistente conteste solo ahorra minutos y genera retrabajo: datos inventados, promesas que nadie hizo y clientes que reciben respuestas distintas a la misma pregunta.',
        relevance: 'later',
        advice: 'Por ahora, que una persona revise todo lo que sale.',
      },
    ],
    steps: [
      {
        title: 'Probá los resúmenes con tus tres hilos más largos',
        description: 'Compará lo que dice el resumen con lo que recordás vos.',
      },
      {
        title: 'Armá respuestas modelo para las consultas frecuentes',
        description: 'Le sirven al asistente y al equipo por igual.',
      },
      {
        title: 'No actives las respuestas automáticas a clientes',
        description: 'Todo lo que le llega a un cliente lo revisa una persona.',
      },
    ],
    subscribeTitle: 'El Radar IA llega una vez por mes.',
  },
};
