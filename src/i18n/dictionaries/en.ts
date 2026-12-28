import { CONTACT_INFO } from '@/constants/site';
import type { Dictionary } from './es';

/** Diccionario inglés. Tipado contra `es`: si falta una clave, no compila. */
export const en: Dictionary = {
  meta: {
    tagline: 'Engineering · Software · Applied AI',
    description:
      'A systems view so SMEs and startups can modernise with accessible technology and intelligent consulting.',
  },

  nav: {
    home: 'Home',
    solutions: 'Solutions',
    about: 'About us',
    blog: 'Blog',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
    changeLanguage: 'Change language',
    mainNavigation: 'Main navigation',
  },

  whatsappButton: {
    label: 'Message us on WhatsApp',
  },

  errorPage: {
    title: "Something didn't load properly",
    description: 'That was on us, not you. Reload the page and it should work again.',
    retry: 'Reload the page',
    home: 'Go to home',
  },

  hero: {
    title: {
      line1: 'We help SMEs',
      line2: 'and startups',
      steel: 'unblock',
      warm: 'their operations',
    },
    subtitle:
      'We understand how your company works, design the solution it needs and implement it by combining process engineering, software, automation and AI.',
    ctaPrimary: 'Book a consultation',
    ctaSecondary: 'Explore our solutions',
  },

  whyKora: {
    eyebrow: 'Some processes work,\nuntil they stop working.',
    title: 'Why companies choose',
    titleHighlight: 'Kora Advisory',
    titleSuffix: '?',
    cards: {
      entendemos: {
        title: 'We learn how your company works',
        description: 'We map your day-to-day to find friction and room to improve',
      },
      ordenamos: {
        title: 'We put your processes in order',
        description: 'We organise the information and make your processes clearer',
      },
      digital: {
        title: 'We move everything to digital',
        description: 'We consolidate paperwork and spreadsheets into tools that are easy to use',
      },
      automatizamos: {
        title: 'We automate the repetitive',
        description: 'We use AI so your team can focus on what actually matters',
      },
      visibilidad: {
        title: 'We give you visibility',
        description: 'We build dashboards so you can see your business in real time',
      },
      autonomia: {
        title: 'We leave you autonomous',
        description: 'We document and train your team so everything works without us',
      },
    },
  },

  solutions: {
    eyebrow: 'Our solutions',
    overline: 'One way of thinking',
    title: 'Different ways to',
    titleHighlight: 'intervene',
    units: {
      consultoria: {
        tab: 'Consulting',
        title: 'We optimise processes',
        description:
          'We structure your processes and logistics to remove inefficiencies, simplify tasks and bring order to your day-to-day.',
        bullets: ['Process diagnosis', 'Action plan', 'Results tracking'],
        cta: 'I want to optimise',
      },
      automatizaciones: {
        tab: 'Digital solutions',
        title: 'We digitalise your business',
        description:
          'We deliver digital services by project: automations, web development and systems tailored to SMEs and startups that want to grow.',
        bullets: ['Custom software', 'Web development', 'Communication and online profiles'],
        cta: 'Get my diagnosis',
      },
      capacitaciones: {
        tab: 'Implementation',
        title: 'We leave it running',
        description:
          'We leave your processes redesigned, your tools up and running and your team trained to sustain them.',
        bullets: [
          'Documented changes',
          'Integrated management dashboards',
          'SOPs and a trained team',
        ],
        cta: 'Boost my business',
      },
    },
  },

  nextStep: {
    overline: 'Your next step',
    title: 'Systems that run on their own, not on you',
    description: 'Every project starts with a conversation.',
    cta: 'Get in touch',
  },

  comparison: {
    eyebrow: 'From your current operation to an integrated system',
    title: 'A simpler way to work',
    todayLabel: 'Today',
    koraLabel: 'With Kora',
    listLabel: 'How your operation changes with Kora',
    transitionLabel: 'becomes',
    rows: {
      excel: { today: 'Excel', kora: 'A system' },
      whatsapp: { today: 'WhatsApp', kora: 'Automations' },
      manuales: { today: 'Manual processes', kora: 'Custom software' },
      duplicada: { today: 'Duplicated information', kora: 'Automations' },
      disperso: { today: 'Scattered knowledge', kora: 'Synced data' },
      descoordinados: { today: 'Uncoordinated systems', kora: 'Scalable processes' },
      fragmentado: { today: 'Fragmented', kora: 'Systemic' },
    },
  },

  method: {
    title: 'Kora in 4 steps',
    diagramLabel:
      "Kora's four-step method: we understand, we prioritise, we build and we leave it running.",
    steps: {
      entendemos: {
        label: 'We understand',
        description: 'We look at how it works today. Without assuming everything must change.',
      },
      priorizamos: {
        label: 'We prioritise',
        description: 'We find where one improvement can make the biggest difference.',
      },
      construimos: {
        label: 'We build',
        description: 'We automate, connect or develop whatever is needed.',
      },
      funcionando: {
        label: 'We leave it running',
        description: 'We implement, document and train your team.',
      },
    },
  },

  blog: {
    eyebrow: 'Blog',
    title: 'Ideas to modernise your company',
    cta: 'See all articles',
    readMore: 'Read article',
  },

  blogPage: {
    meta: {
      title: 'Blog',
      description:
        'Operations notes from Kora: how to standardise, what to digitalise first and when automating makes sense for an SME.',
    },
    hero: {
      eyebrow: 'Blog · Operations notes',
      title: 'Processes that hold up on their own.',
      subtitle:
        'What we learn putting SME operations in order: how to standardise, what to digitalise first and when automating makes sense.',
    },
    featured: {
      label: 'Featured',
      cta: 'Read article',
    },
    archive: {
      title: 'Archive',
      categoriesTitle: 'Categories',
      all: 'All',
      countOne: '{count} article',
      countOther: '{count} articles',
    },
    newsletter: {
      eyebrow: 'Newsletter',
      title: 'One note a week. No noise.',
      description:
        'Processes, tools and the AI Radar, with what actually changes something for an SME.',
      submit: 'Subscribe',
      note: 'You can unsubscribe at any time.',
    },
    categories: {
      estandarizacion: 'Standardisation',
      digitalizacion: 'Digitalisation',
      automatizacion: 'Automation',
      'gestion-del-conocimiento': 'Knowledge management',
      'radar-ia': 'AI Radar',
    },
    article: {
      back: 'Blog',
      author: 'The kora. team',
      readTime: '{minutes} min read',
      readTimeShort: '{minutes} min',
      summaryTitle: 'In short',
      stepsTitle: 'What to do with this',
      relevanceTitle: 'Does it matter to you?',
    },
    relevance: {
      now: 'Yes, now',
      watch: 'Keep an eye on it',
      later: 'Not yet',
    },
    footer: {
      brand: 'kora. Advisory',
      tagline: 'Processes for SMEs',
    },
  },

  newsletter: {
    title: 'Get our articles in your inbox',
    description: 'Practical ideas on AI, processes and digitalisation.\nNo spam.',
    placeholder: 'you@company.com',
    submitLabel: 'Subscribe to the newsletter',
    success: 'Done, you are subscribed.',
    error: 'We could not subscribe you. Please try again in a moment.',
  },

  faqs: {
    eyebrow: 'Frequently asked',
    title: 'Questions you have every right to ask',
    items: {
      implementan: {
        question: 'Do you implement, or do you only advise us on what to do?',
        answer:
          'We implement. The diagnosis is the starting point, not the deliverable: we leave the processes redesigned, the tools running and your team trained to sustain them.',
      },
      tecnologica: {
        question: 'Do we need to be a tech company to work with you?',
        answer:
          'No. We work with companies that today run on paper, spreadsheets and WhatsApp. That is exactly where an engineering lens makes the biggest difference.',
      },
      capacitacionPuntual: {
        question: 'What if we only need one specific training, not a full project?',
        answer:
          'That works too. Training is contracted separately, in-company or with UTN certification, with no need to take on a consulting project.',
      },
      duracion: {
        question: 'How long does a consulting project take?',
        answer:
          'It depends on scope, but a typical project runs 8 to 16 weeks. We agree the timeline and deliverables in the first conversation, before you sign anything.',
      },
      rubros: {
        question: 'Do you work with any industry, or only with manufacturing?',
        answer:
          'Any industry. The method is the same: understand how you work today, find where it jams and put it in order. The vocabulary changes, the approach does not.',
      },
      dependencia: {
        question: 'Once the project ends, do we still depend on Kora?',
        answer:
          'No, and that is deliberate. We document everything and train your team so the system keeps running without us. Staying with us afterwards is your choice, not a requirement.',
      },
    },
  },

  about: {
    meta: {
      title: 'About us',
      description:
        'A systems view, a method of our own. Meet the team behind Kora: industrial engineering, communication and technology to modernise SMEs and startups.',
    },
    hero: {
      title: 'A systems view, a method of our own',
      subtitle:
        'We put processes in order, digitise flows and leave behind a system the team can sustain without depending on us.',
    },
    process: {
      title: 'How we do it',
      resultLabel: 'Result:',
      steps: {
        diagnostico: {
          title: 'Diagnosis',
          description: 'We survey your operation and identify bottlenecks and points of loss.',
          result: 'a map of the operation with defined priorities.',
        },
        implementacion: {
          title: 'Implementation',
          description: 'We standardise processes, digitise critical flows and train the team.',
          result: 'documented processes and tools that connect.',
        },
        sistema: {
          title: 'System running',
          description: 'Dashboards, manuals, panels and active automations.',
          result: 'the company grows, the chaos does not.',
        },
      },
      cta: 'Book a diagnosis',
    },
    intro: {
      title: 'About us',
      subtitle: 'Technical precision and institutional strategy: the team behind Kora.',
    },
    story: {
      eyebrow: 'About us',
      title: 'The team behind',
      titleHighlight: 'kora',
      paragraphs: [
        'Clara Yedlin, Lucía Gonzalez Righi and Luciana Gonella, co-founders of Kora.',
        'We bring together backgrounds in Industrial Engineering (UTN-FRBA) and Advertising Communication (UCA), combining years of experience in technology companies with a systems view spanning engineering, communication, technology and project management.',
        'Beyond our academic training, we have experience in consultative software sales, which lets us understand both the client’s operational needs and what is realistically achievable with technology.',
        'This double perspective helps us translate operational problems into practical, scalable and commercially viable solutions.',
        'Together we created Kora, a company that combines the best of engineering with tools from the tech world and an integral view of communication to help SMEs and startups modernise.',
      ],
    },
    team: {
      overline: 'The team',
      title: 'The people behind Kora',
      linkedinLabel: 'See the LinkedIn profile of',
      backLabel: 'Co-founder',
      members: {
        clara: {
          name: 'Clara Yedlin',
          role: 'Industrial Eng',
          school: 'UTN Buenos Aires',
          bio: 'She sees every operation as a system: she finds where work gets stuck, organizes the process and leaves it measured so the chaos doesn’t come back.',
        },
        lucia: {
          name: 'Lucía Gonzalez Righi',
          role: 'Industrial Eng',
          school: 'UTN Buenos Aires',
          bio: 'She turns day-to-day problems into concrete solutions, with tools the team can sustain without depending on anyone.',
        },
        luciana: {
          name: 'Luciana Gonella',
          role: 'Communication',
          school: 'UCA Buenos Aires',
          bio: 'She makes sure every change is understood: she shapes the message, supports the team through adoption and looks after how Kora communicates.',
        },
      },
    },
    values: {
      overline: 'Our values',
      title: 'What drives us',
      items: {
        compromiso: {
          title: 'Commitment',
          description: 'We survey your operation and identify bottlenecks and points of loss.',
        },
        empatia: {
          title: 'Empathy',
          description: 'We understand your team’s context before proposing any change.',
        },
        innovacion: {
          title: 'Innovation',
          description:
            'We combine industrial engineering with tech tools for solutions that truly scale.',
        },
        exito: {
          title: 'Client success',
          description: 'Your result is our result. We measure success by real impact.',
        },
        agilidad: {
          title: 'Agility',
          description:
            'We implement fast, learn along the way and adapt without losing sight of the goal.',
        },
      },
    },
  },

  contact: {
    eyebrow: 'Contact',
    title: "Let's start working",
    titleHighlight: 'together',
    description: 'Tell us what you need and we will get back to you shortly.',
    fieldName: 'Name*',
    fieldCompany: 'Company*',
    fieldEmail: 'Email*',
    fieldMessage: 'What is going on?*',
    submitLabel: "Let's talk",
    submitting: 'Sending…',
    success: 'Message sent. We will get back to you shortly.',
    error: `We could not send your message. Email us at ${CONTACT_INFO.email} while we look into it.`,
    validation: {
      name: 'Please tell us your name.',
      company: 'Please tell us which company you are from.',
      email: 'That email does not look valid.',
      messageShort: 'Tell us a bit more — at least 10 characters.',
      messageLong: 'Maximum 2000 characters.',
    },
  },
};
