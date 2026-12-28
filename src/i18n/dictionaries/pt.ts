import { CONTACT_INFO } from '@/constants/site';
import type { Dictionary } from './es';

/** Diccionario portugués (pt-BR). Tipado contra `es`: si falta una clave, no compila. */
export const pt: Dictionary = {
  meta: {
    tagline: 'Engenharia · Software · IA aplicada',
    description:
      'Visão sistêmica para que PMEs e startups se modernizem com tecnologia acessível e consultoria inteligente.',
  },

  nav: {
    home: 'Início',
    solutions: 'Soluções',
    about: 'Sobre nós',
    blog: 'Blog',
    contact: 'Contato',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    skipToContent: 'Pular para o conteúdo',
    changeLanguage: 'Mudar idioma',
    mainNavigation: 'Navegação principal',
  },

  whatsappButton: {
    label: 'Fale com a gente no WhatsApp',
  },

  errorPage: {
    title: 'Algo não carregou como deveria',
    description: 'O erro foi nosso, não seu. Recarregue a página e ela deve voltar a funcionar.',
    retry: 'Recarregar a página',
    home: 'Ir para o início',
  },

  hero: {
    title: {
      line1: 'Ajudamos PMEs',
      line2: 'e startups',
      steel: 'a destravar',
      warm: 'suas operações',
    },
    subtitle:
      'Entendemos como sua empresa funciona, desenhamos a solução de que ela precisa e a implementamos combinando engenharia de processos, software, automação e IA.',
    ctaPrimary: 'Agendar uma consulta',
    ctaSecondary: 'Conhecer nossas soluções',
  },

  whyKora: {
    eyebrow: 'Há processos que funcionam,\naté que deixam de funcionar.',
    title: 'Por que as empresas escolhem',
    titleHighlight: 'Kora Advisory',
    titleSuffix: '?',
    cards: {
      entendemos: {
        title: 'Entendemos como sua empresa trabalha',
        description: 'Mapeamos o dia a dia para encontrar atritos e oportunidades de melhoria',
      },
      ordenamos: {
        title: 'Organizamos seus processos',
        description: 'Organizamos a informação e deixamos seus processos mais claros',
      },
      digital: {
        title: 'Levamos tudo para o digital',
        description: 'Consolidamos papéis e planilhas em ferramentas fáceis de usar',
      },
      automatizamos: {
        title: 'Automatizamos o repetitivo',
        description: 'Usamos IA para que seu time foque no que realmente importa',
      },
      visibilidad: {
        title: 'Damos visibilidade',
        description: 'Desenvolvemos dashboards para você ver seu negócio em tempo real',
      },
      autonomia: {
        title: 'Deixamos autonomia',
        description: 'Documentamos e capacitamos para que tudo funcione sem nós',
      },
    },
  },

  solutions: {
    eyebrow: 'Nossas soluções',
    overline: 'Uma mesma forma de pensar',
    title: 'Diferentes formas de',
    titleHighlight: 'intervir',
    units: {
      consultoria: {
        tab: 'Consultoria',
        title: 'Otimizamos processos',
        description:
          'Estruturamos seus processos e logística para eliminar ineficiências, simplificar tarefas e organizar o dia a dia do seu negócio.',
        bullets: ['Diagnóstico de processos', 'Plano de ação', 'Acompanhamento de resultados'],
        cta: 'Quero otimizar',
      },
      automatizaciones: {
        tab: 'Soluções digitais',
        title: 'Digitalizamos seu negócio',
        description:
          'Oferecemos serviços digitais por projeto: automações, desenvolvimento web e sistemas adaptados para PMEs e startups que querem crescer.',
        bullets: ['Software sob medida', 'Desenvolvimento web', 'Comunicação e perfis online'],
        cta: 'Obter meu diagnóstico',
      },
      capacitaciones: {
        tab: 'Implementação',
        title: 'Deixamos funcionando',
        description:
          'Deixamos os processos redesenhados, as ferramentas funcionando e sua equipe capacitada para sustentá-las.',
        bullets: [
          'Mudanças documentadas',
          'Painéis de gestão integrados',
          'SOPs e equipe capacitada',
        ],
        cta: 'Potencializar meu negócio',
      },
    },
  },

  nextStep: {
    overline: 'Seu próximo passo',
    title: 'Sistemas que trabalham sozinhos, não dependem de você',
    description: 'Todo projeto começa com uma conversa.',
    cta: 'Fale com a gente',
  },

  comparison: {
    eyebrow: 'Da operação atual a um sistema integrado',
    title: 'Uma forma mais simples de trabalhar',
    todayLabel: 'Hoje',
    koraLabel: 'Com a Kora',
    listLabel: 'Como sua operação muda com a Kora',
    transitionLabel: 'vira',
    rows: {
      excel: { today: 'Excel', kora: 'Sistema' },
      whatsapp: { today: 'WhatsApp', kora: 'Automações' },
      manuales: { today: 'Processos manuais', kora: 'Software sob medida' },
      duplicada: { today: 'Informação duplicada', kora: 'Automações' },
      disperso: { today: 'Conhecimento disperso', kora: 'Dados sincronizados' },
      descoordinados: { today: 'Sistemas descoordenados', kora: 'Processos escaláveis' },
      fragmentado: { today: 'Fragmentado', kora: 'Sistêmico' },
    },
  },

  method: {
    title: 'Kora em 4 passos',
    diagramLabel:
      'Método da Kora em quatro passos: entendemos, priorizamos, construímos e deixamos funcionando.',
    steps: {
      entendemos: {
        label: 'Entendemos',
        description: 'Vemos como funciona hoje. Sem supor que tudo precisa mudar.',
      },
      priorizamos: {
        label: 'Priorizamos',
        description: 'Encontramos onde uma melhoria pode gerar mais impacto.',
      },
      construimos: {
        label: 'Construímos',
        description: 'Automatizamos, conectamos ou desenvolvemos o que for preciso.',
      },
      funcionando: {
        label: 'Deixamos funcionando',
        description: 'Implementamos, documentamos e capacitamos seu time.',
      },
    },
  },

  blog: {
    eyebrow: 'Blog',
    title: 'Ideias para modernizar sua empresa',
    cta: 'Ver todos os artigos',
    readMore: 'Ler artigo',
  },

  blogPage: {
    meta: {
      title: 'Blog',
      description:
        'Notas de operação da Kora: como padronizar, o que digitalizar primeiro e quando faz sentido automatizar em uma PME.',
    },
    hero: {
      eyebrow: 'Blog · Notas de operação',
      title: 'Processos que se sustentam sozinhos.',
      subtitle:
        'O que aprendemos organizando a operação de PMEs: como padronizar, o que digitalizar primeiro e quando faz sentido automatizar.',
    },
    featured: {
      label: 'Destaque',
      cta: 'Ler artigo',
    },
    archive: {
      title: 'Arquivo',
      categoriesTitle: 'Categorias',
      all: 'Todas',
      countOne: '{count} artigo',
      countOther: '{count} artigos',
    },
    newsletter: {
      eyebrow: 'Newsletter',
      title: 'Uma nota por semana. Sem ruído.',
      description:
        'Processos, ferramentas e o Radar IA com o que realmente muda algo para uma PME.',
      submit: 'Inscrever-me',
      note: 'Você pode cancelar quando quiser.',
    },
    categories: {
      estandarizacion: 'Padronização',
      digitalizacion: 'Digitalização',
      automatizacion: 'Automação',
      'gestion-del-conocimiento': 'Gestão do conhecimento',
      'radar-ia': 'Radar IA',
    },
    article: {
      back: 'Blog',
      author: 'Equipe kora.',
      readTime: '{minutes} min de leitura',
      readTimeShort: '{minutes} min',
      summaryTitle: 'Em resumo',
      stepsTitle: 'O que fazer com isso',
      relevanceTitle: 'Importa para você?',
    },
    relevance: {
      now: 'Sim, agora',
      watch: 'Acompanhe',
      later: 'Ainda não',
    },
    footer: {
      brand: 'kora. Advisory',
      tagline: 'Processos para PMEs',
    },
  },

  newsletter: {
    title: 'Receba nossos artigos no seu email',
    description: 'Ideias práticas sobre IA, processos e digitalização.\nSem spam.',
    placeholder: 'voce@empresa.com',
    submitLabel: 'Assinar a newsletter',
    success: 'Pronto, sua assinatura está confirmada.',
    error: 'Não conseguimos concluir a assinatura. Tente de novo em instantes.',
  },

  faqs: {
    eyebrow: 'Perguntas frequentes',
    title: 'Perguntas que você tem todo o direito de fazer',
    items: {
      implementan: {
        question: 'Vocês implementam ou só aconselham o que fazer?',
        answer:
          'Implementamos. O diagnóstico é o ponto de partida, não a entrega: deixamos os processos redesenhados, as ferramentas funcionando e seu time capacitado para sustentá-las.',
      },
      tecnologica: {
        question: 'Precisamos ser uma empresa de tecnologia para trabalhar com vocês?',
        answer:
          'Não. Trabalhamos com empresas que hoje operam com papel, planilhas e WhatsApp. É justamente aí que um olhar de engenharia gera mais impacto.',
      },
      capacitacionPuntual: {
        question: 'E se precisarmos só de uma capacitação pontual, não de um projeto completo?',
        answer:
          'Também dá. As capacitações são contratadas separadamente, in-company ou com certificação da UTN, sem precisar contratar um projeto de consultoria.',
      },
      duracion: {
        question: 'Quanto dura um projeto de consultoria?',
        answer:
          'Depende do escopo, mas um projeto típico leva de 8 a 16 semanas. Definimos prazo e entregas na primeira conversa, antes de você assinar qualquer coisa.',
      },
      rubros: {
        question: 'Vocês atendem qualquer setor ou só indústria?',
        answer:
          'Qualquer setor. O método é o mesmo: entender como você trabalha hoje, achar onde trava e organizar. O que muda é o vocabulário, não a abordagem.',
      },
      dependencia: {
        question: 'Depois que o projeto termina, continuamos dependendo da Kora?',
        answer:
          'Não, e isso é proposital. Documentamos tudo e capacitamos seu time para que o sistema siga funcionando sem nós. Continuar acompanhado é uma escolha sua, não uma necessidade.',
      },
    },
  },

  about: {
    meta: {
      title: 'Sobre nós',
      description:
        'Olhar sistêmico, método próprio. Conheça a equipe por trás da Kora: engenharia industrial, comunicação e tecnologia para modernizar PMEs e startups.',
    },
    hero: {
      title: 'Olhar sistêmico, método próprio',
      subtitle:
        'Organizamos processos, digitalizamos fluxos e deixamos um sistema que a equipe sustenta sem depender de nós.',
    },
    process: {
      title: 'Como fazemos',
      resultLabel: 'Resultado:',
      steps: {
        diagnostico: {
          title: 'Diagnóstico',
          description: 'Levantamos sua operação, identificamos gargalos e pontos de perda.',
          result: 'um mapa da operação com prioridades definidas.',
        },
        implementacion: {
          title: 'Implementação',
          description:
            'Padronizamos processos, digitalizamos fluxos críticos e capacitamos a equipe.',
          result: 'processos documentados e ferramentas que se conectam.',
        },
        sistema: {
          title: 'Sistema funcionando',
          description: 'Dashboards, manuais, painéis e automações ativas.',
          result: 'a empresa cresce, o caos não.',
        },
      },
      cta: 'Agendar diagnóstico',
    },
    intro: {
      title: 'Sobre nós',
      subtitle: 'Precisão técnica e estratégia institucional: a equipe por trás da Kora.',
    },
    story: {
      eyebrow: 'Sobre nós',
      title: 'A equipe por trás da',
      titleHighlight: 'kora',
      paragraphs: [
        'Clara Yedlin, Lucía Gonzalez Righi e Luciana Gonella, cofundadoras da Kora.',
        'Unimos nossas trajetórias em Engenharia Industrial (UTN-FRBA) e Comunicação Publicitária (UCA), combinando anos de experiência em empresas de tecnologia com uma visão sistêmica entre engenharia, comunicação, tecnologia e gestão de projetos.',
        'Além da formação acadêmica, temos experiência em vendas consultivas de software, o que nos permite entender tanto as necessidades operacionais do cliente quanto as possibilidades reais de implementação tecnológica.',
        'Essa dupla perspectiva nos ajuda a traduzir problemas operacionais em soluções práticas, escaláveis e comercialmente viáveis.',
        'Juntas criamos a Kora, uma empresa que combina o melhor da engenharia com ferramentas do mundo tech e uma visão integral de comunicação para ajudar PMEs e startups a se modernizarem.',
      ],
    },
    team: {
      overline: 'A equipe',
      title: 'As pessoas por trás da Kora',
      linkedinLabel: 'Ver o perfil no LinkedIn de',
      backLabel: 'Cofundadora',
      members: {
        clara: {
          name: 'Clara Yedlin',
          role: 'Eng Industrial',
          school: 'UTN Buenos Aires',
          bio: 'Enxerga cada operação como um sistema: encontra onde o trabalho trava, organiza o processo e o deixa medido para o caos não voltar.',
        },
        lucia: {
          name: 'Lucía Gonzalez Righi',
          role: 'Eng Industrial',
          school: 'UTN Buenos Aires',
          bio: 'Transforma os problemas do dia a dia em soluções concretas, com ferramentas que a equipe consegue sustentar sem depender de ninguém.',
        },
        luciana: {
          name: 'Luciana Gonella',
          role: 'Comunicação',
          school: 'UCA Buenos Aires',
          bio: 'Garante que cada mudança seja compreendida: organiza a mensagem, acompanha a equipe na adoção e cuida de como a Kora se comunica.',
        },
      },
    },
    values: {
      overline: 'Nossos valores',
      title: 'O que nos move',
      items: {
        compromiso: {
          title: 'Compromisso',
          description: 'Levantamos sua operação, identificamos gargalos e pontos de perda.',
        },
        empatia: {
          title: 'Empatia',
          description: 'Entendemos o contexto da sua equipe antes de propor qualquer mudança.',
        },
        innovacion: {
          title: 'Inovação',
          description:
            'Combinamos engenharia industrial com ferramentas tech para soluções que realmente escalam.',
        },
        exito: {
          title: 'Sucesso do cliente',
          description: 'Seu resultado é o nosso resultado. Medimos o sucesso pelo impacto real.',
        },
        agilidad: {
          title: 'Agilidade',
          description:
            'Implementamos rápido, aprendemos no caminho e nos adaptamos sem perder o foco no objetivo.',
        },
      },
    },
  },

  contact: {
    eyebrow: 'Contato',
    title: 'Vamos começar a trabalhar',
    titleHighlight: 'juntos',
    description: 'Conte o que você precisa e responderemos em breve.',
    fieldName: 'Nome*',
    fieldCompany: 'Empresa*',
    fieldEmail: 'Email*',
    fieldMessage: 'O que está acontecendo?*',
    submitLabel: 'Vamos conversar',
    submitting: 'Enviando…',
    success: 'Mensagem enviada. Respondemos em breve.',
    error: `Não conseguimos enviar a mensagem. Escreva para ${CONTACT_INFO.email} enquanto verificamos.`,
    validation: {
      name: 'Diga seu nome.',
      company: 'Diga de qual empresa você é.',
      email: 'Revise o email, não parece válido.',
      messageShort: 'Conte um pouco mais — pelo menos 10 caracteres.',
      messageLong: 'Máximo de 2000 caracteres.',
    },
  },
};
