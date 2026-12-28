import type { PostCopy } from '@/features/blog/types';

import type { SeedSlug } from '../meta';

/** Artigos do blog em português. Traduzidos dos originais em espanhol. */
export const ptPosts: Record<SeedSlug, PostCopy> = {
  'radar-ia-edicion-14': {
    template: 'radar',
    kicker: 'Radar IA · Edição 14',
    title: 'Quatro novidades e quais importam para a sua operação',
    excerpt: 'O que saiu este mês, filtrado pelo impacto real em uma PME.',
    lead: 'Lemos o que saiu este mês e filtramos com uma única pergunta: isso muda alguma coisa para uma PME de 10 a 80 pessoas?',
    summary:
      'Uma novidade para testar já, uma para acompanhar de perto e duas que, por enquanto, você pode ignorar.',
    items: [
      {
        area: 'Ferramentas de escritório',
        category: 'digitalizacion',
        title: 'As planilhas já leem notas fiscais em PDF',
        description:
          'Os assistentes integrados às planilhas mais usadas conseguem extrair fornecedor, data e valor de um lote de notas e organizá-los em colunas. Sem integrações nem código.',
        relevance: 'now',
        advice: 'Se você lança notas à mão, teste nesta semana.',
      },
      {
        area: 'Atendimento ao cliente',
        category: 'automatizacion',
        title: 'Respostas automáticas no WhatsApp com a sua própria base',
        description:
          'Várias plataformas de mensagens para empresas permitem conectar um documento de perguntas frequentes e responder consultas simples fora do horário.',
        relevance: 'watch',
        advice: 'Só serve se as suas perguntas frequentes já estiverem escritas.',
      },
      {
        area: 'Agentes',
        category: 'radar-ia',
        title: 'Agentes que operam o navegador por você',
        description:
          'Os novos agentes preenchem formulários e navegam por sistemas web de ponta a ponta. Impressionam em demos, mas ainda falham em tarefas longas com exceções.',
        relevance: 'later',
        advice: 'Volte a olhar daqui a seis meses.',
      },
      {
        area: 'Conhecimento interno',
        category: 'gestion-del-conocimiento',
        title: 'Buscadores que respondem sobre os seus documentos',
        description:
          'Conectar a pasta compartilhada a um assistente para "perguntar" aos manuais já é simples. O limite não é a ferramenta: é que os documentos existam e estejam atualizados.',
        relevance: 'later',
        advice: 'Primeiro organize a documentação que você tem.',
      },
    ],
    steps: [
      {
        title: 'Teste a leitura de notas com 20 PDFs',
        description: 'Compare o resultado com o seu lançamento manual do mês passado.',
      },
      {
        title: 'Escreva as suas 15 perguntas frequentes',
        description: 'Servem hoje para a equipe e amanhã para automatizar.',
      },
      {
        title: 'Ignore os agentes por enquanto',
        description: 'Sem processos escritos, eles não têm o que executar.',
      },
    ],
    subscribeTitle: 'O Radar IA chega uma vez por mês.',
  },

  'si-depende-de-una-persona': {
    template: 'editorial',
    kicker: 'Série Padronização · Parte 2 de 4',
    title: 'Se depende de uma pessoa, não é um processo',
    excerpt: 'Como passar do "uma pessoa sabe" para um passo que qualquer um repete.',
    lead: 'Como identificar o conhecimento que vive na cabeça de alguém e transformá-lo em um passo que qualquer pessoa da equipe consegue repetir.',
    summary: [
      'Se uma tarefa trava quando alguém sai de férias, é uma dependência, não um processo.',
      'O primeiro passo não é um software: é escrever como se faz hoje, com erros incluídos.',
      'Um processo está pronto quando outra pessoa o executa sem perguntar.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'Em quase todas as PMEs com que trabalhamos existe uma pessoa que "sabe como se faz". Sabe qual cliente paga atrasado, qual fornecedor manda a nota errada e em qual planilha se anota a exceção. Enquanto essa pessoa está lá, a operação funciona.',
      },
      {
        kind: 'paragraph',
        text: 'O problema aparece no dia em que ela não está. Ou no dia em que a empresa cresce e essa pessoa já não dá conta.',
      },
      { kind: 'heading', text: 'Três sinais de que há conhecimento preso' },
      {
        kind: 'paragraph',
        text: 'O primeiro é a pergunta repetida: se alguém da equipe consulta a mesma coisa mais de duas vezes por semana, falta um passo escrito. O segundo é a planilha pessoal, aquela que ninguém mais abre. O terceiro é o gargalo com nome e sobrenome.',
      },
      {
        kind: 'quote',
        text: 'Documentar não é burocracia. É a condição para poder delegar.',
      },
      { kind: 'heading', text: 'Escrever primeiro, melhorar depois' },
      {
        kind: 'paragraph',
        text: 'A tentação é desenhar o processo ideal. Convém fazer o contrário: registrar como se faz hoje, passo a passo, com quem faz. Só com isso à vista dá para ver o que sobra, o que falta e o que pode ser automatizado.',
      },
      {
        kind: 'paragraph',
        text: 'Um bom registro cabe em uma página: gatilho, passos, responsável, ferramenta e o que fazer quando algo sai diferente.',
      },
      {
        kind: 'quote',
        text: 'Um processo está pronto quando outra pessoa o executa sem perguntar.',
      },
      {
        kind: 'paragraph',
        text: 'Esse é o teste que usamos. Se falha, o documento volta para quem o escreveu com as perguntas que surgiram. Duas ou três rodadas costumam bastar.',
      },
    ],
    steps: [
      {
        title: 'Liste as tarefas que têm dono',
        description: 'Anote as que travam se uma pessoa faltar uma semana.',
      },
      {
        title: 'Escolha uma e escreva em uma página',
        description: 'Gatilho, passos, responsável, ferramenta e exceções.',
      },
      {
        title: 'Faça o teste da substituição',
        description:
          'Peça para outra pessoa executar só com o documento. Corrija o que ela perguntar.',
      },
    ],
    subscribeTitle: 'Receba a parte 3 quando sair.',
  },

  'que-digitalizar-primero': {
    template: 'editorial',
    kicker: 'Digitalização · Por onde começar',
    title: 'O que digitalizar primeiro quando tudo está no papel',
    excerpt: 'Um critério simples: frequência vezes o custo do erro.',
    lead: 'Quando tudo vive em pastas, cadernos e planilhas soltas, digitalizar tudo de uma vez é o jeito mais rápido de não terminar nada. Um critério para escolher o primeiro processo.',
    summary: [
      'Não se digitaliza tudo junto: escolhe-se um processo e ele é terminado.',
      'O critério é frequência vezes o custo do erro: o que acontece muito e sai caro quando falha vem primeiro.',
      'Antes de escolher a ferramenta, o processo precisa estar escrito.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'A cena se repete: notas fiscais numa caixa, pedidos num caderno, o estoque numa planilha que só uma pessoa atualiza. Quando uma PME decide se digitalizar, a primeira tentação é comprar um sistema que resolva tudo de uma vez.',
      },
      {
        kind: 'paragraph',
        text: 'Quase nunca funciona. A equipe precisa aprender dez coisas ao mesmo tempo, os dados antigos não entram e, três meses depois, o sistema novo convive com o papel de sempre.',
      },
      { kind: 'heading', text: 'Frequência vezes o custo do erro' },
      {
        kind: 'paragraph',
        text: 'Para escolher por onde começar, fazemos duas perguntas. Com que frequência acontece? E, quando dá errado, quanto custa? Um processo que ocorre vinte vezes por dia e que, se falha, termina num pedido entregue errado vem antes de um que acontece uma vez por mês e se corrige com uma ligação.',
      },
      {
        kind: 'quote',
        text: 'O primeiro a ser digitalizado não é o mais visível: é o que mais se repete e mais caro sai quando falha.',
      },
      { kind: 'heading', text: 'Escrever antes de digitalizar' },
      {
        kind: 'paragraph',
        text: 'Um processo no papel tem regras que ninguém anotou: quem assina, o que acontece se falta um dado, quem é avisado. Se ele passa para um sistema sem que elas sejam escritas, o sistema as perde e a equipe volta ao caderno para resolver as exceções.',
      },
      {
        kind: 'paragraph',
        text: 'Por isso o primeiro passo é uma página por processo: gatilho, passos, responsável, ferramenta e exceções. Com isso escrito, escolher a ferramenta fica muito mais fácil.',
      },
      {
        kind: 'paragraph',
        text: 'Terminado o primeiro, mede-se: quanto tempo se economiza e quantos erros a menos aparecem. Esse número é o que justifica o próximo.',
      },
    ],
    steps: [
      {
        title: 'Liste os processos que hoje vivem no papel',
        description: 'Anote ao lado quantas vezes por semana cada um acontece.',
      },
      {
        title: 'Dê um custo a cada erro',
        description: 'O que acontece quando dá errado: dinheiro, tempo ou um cliente insatisfeito.',
      },
      {
        title: 'Comece pelo de maior pontuação',
        description: 'Escreva-o numa página antes de escolher a ferramenta.',
      },
    ],
    subscribeTitle: 'Receba a próxima nota quando sair.',
  },

  'automatizar-un-desorden': {
    template: 'editorial',
    kicker: 'Automação · Antes da ferramenta',
    title: 'Automatizar uma bagunça só a deixa mais rápida',
    excerpt: 'Por que a ordem vem antes da ferramenta.',
    lead: 'Automatizar um processo que não está claro não o conserta: multiplica os seus erros. Como saber se um processo já está pronto para ser automatizado.',
    summary: [
      'Uma automação repete exatamente o que lhe disseram, inclusive os erros.',
      'Um processo está pronto para ser automatizado quando está escrito, é feito sempre do mesmo jeito e as suas exceções são conhecidas.',
      'Começar por um trecho pequeno e mensurável rende mais do que automatizar tudo de uma vez.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'Cada vez mais PMEs chegam com a mesma ideia: "queremos automatizar". As ferramentas estão ao alcance de qualquer um e os exemplos que circulam são tentadores: formulários que se preenchem sozinhos, avisos que saem sem que ninguém os envie, relatórios que se montam de madrugada.',
      },
      {
        kind: 'paragraph',
        text: 'O problema é que uma automação não pensa. Ela repete exatamente o que lhe disseram, numa velocidade que nenhuma pessoa alcança. Se o processo tem um erro, agora ele acontece cem vezes por dia.',
      },
      { kind: 'heading', text: 'Três perguntas antes de automatizar' },
      {
        kind: 'paragraph',
        text: 'Está escrito? Se o processo só existe na cabeça de alguém, não há o que automatizar. É feito sempre do mesmo jeito? Se cada pessoa o resolve à sua maneira, a automação vai escolher uma só e quebrar as outras. Sabemos quais são as exceções? São elas que mais tomam tempo, e são elas que uma automação mal pensada deixa para trás.',
      },
      {
        kind: 'quote',
        text: 'Se você não consegue explicar um processo numa página, ainda não consegue automatizá-lo.',
      },
      { kind: 'heading', text: 'Começar por um trecho' },
      {
        kind: 'paragraph',
        text: 'Não é preciso automatizar um processo de ponta a ponta. Vale escolher o trecho mais repetitivo e com menos exceções, por exemplo copiar os dados de um formulário para uma planilha, e medir quanto tempo ele libera.',
      },
      {
        kind: 'paragraph',
        text: 'Com esse resultado à vista, o próximo trecho se decide com números, e não com entusiasmo.',
      },
    ],
    steps: [
      {
        title: 'Escolha o processo que você quer automatizar',
        description:
          'Responda às três perguntas: escrito, sempre igual, exceções conhecidas.',
      },
      {
        title: 'Se alguma resposta for não, organize primeiro',
        description: 'Escreva-o e combine com a equipe um único jeito de fazê-lo.',
      },
      {
        title: 'Automatize um trecho e meça',
        description: 'Anote quanto tempo leva hoje e compare depois de um mês.',
      },
    ],
    subscribeTitle: 'Receba a próxima nota quando sair.',
  },

  'el-manual-que-nadie-abre': {
    template: 'editorial',
    kicker: 'Gestão do conhecimento',
    title: 'O manual que ninguém abre e como evitar isso',
    excerpt: 'Documentação curta, colocada onde o trabalho acontece.',
    lead: 'Quase toda empresa tem um manual e quase ninguém o usa. O problema raramente é o que ele diz, e sim onde ele está e quanto custa encontrar a resposta.',
    summary: [
      'Um manual longo e guardado numa pasta distante não é consultado: as pessoas adivinham.',
      'A documentação útil é curta, fica onde o trabalho acontece e tem alguém que a mantém.',
      'Uma página por processo rende mais do que um documento de cem.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'Em muitas PMEs o manual de procedimentos existe. Foi escrito com esforço, às vezes com ajuda externa, e vive numa pasta compartilhada com um nome como "Manual_v3_final". Quem o abriu foi a pessoa que o escreveu e, com sorte, alguém na primeira semana.',
      },
      {
        kind: 'paragraph',
        text: 'Enquanto isso, a equipe continua perguntando a mesma coisa pelo WhatsApp. Não por descaso, mas porque perguntar é mais rápido do que procurar.',
      },
      { kind: 'heading', text: 'Por que ninguém o abre' },
      {
        kind: 'paragraph',
        text: 'Há três motivos que se repetem. É longo: para encontrar uma resposta é preciso ler vinte páginas. Está longe: vive numa pasta que ninguém tem à mão enquanto trabalha. E está desatualizado: descreve como as coisas eram feitas há dois anos, então ninguém confia no que ele diz.',
      },
      {
        kind: 'quote',
        text: 'A documentação que não está onde o trabalho acontece não existe para a equipe.',
      },
      { kind: 'heading', text: 'Curta, perto e com responsável' },
      {
        kind: 'paragraph',
        text: 'A alternativa é documentar um processo por página, com o mínimo: o que o dispara, os passos, quem é o responsável, que ferramenta se usa e o que fazer com as exceções. Uma página se lê em dois minutos e se atualiza em cinco.',
      },
      {
        kind: 'paragraph',
        text: 'E essa página precisa estar onde se trabalha: fixada no grupo da equipe, com link na planilha que se usa, impressa ao lado da máquina. Se para encontrá-la é preciso sair do que se está fazendo, ninguém vai consultá-la.',
      },
      {
        kind: 'paragraph',
        text: 'Por último, cada página precisa de alguém que a revise quando o processo muda. Sem essa pessoa, a documentação envelhece em meses.',
      },
      {
        kind: 'quote',
        text: 'Se uma resposta demora mais para ser encontrada do que para ser perguntada, a equipe vai perguntar.',
      },
      {
        kind: 'paragraph',
        text: 'Um bom sinal de que funciona: as perguntas repetidas diminuem e, quando alguém pergunta, a resposta é um link.',
      },
    ],
    steps: [
      {
        title: 'Junte as perguntas que mais se repetem',
        description: 'Revise uma semana de mensagens da equipe e anote-as.',
      },
      {
        title: 'Escreva uma página para cada uma',
        description: 'Gatilho, passos, responsável, ferramenta e exceções.',
      },
      {
        title: 'Coloque-a onde se trabalha e defina quem a mantém',
        description:
          'Fixe-a no grupo ou na planilha, e que alguém a revise sempre que o processo mudar.',
      },
    ],
    subscribeTitle: 'Receba a próxima nota quando sair.',
  },

  'una-pagina-por-proceso': {
    template: 'editorial',
    kicker: 'Série Padronização · Parte 1 de 4',
    title: 'Uma página por processo: o modelo que usamos',
    excerpt: 'Gatilho, passos, responsável, ferramenta e exceções.',
    lead: 'O modelo com que documentamos processos em cada PME com que trabalhamos. Cabe numa página e se preenche numa tarde.',
    summary: [
      'Um processo bem documentado cabe numa página.',
      'Cinco campos bastam: gatilho, passos, responsável, ferramenta e exceções.',
      'Quem preenche o modelo é quem faz o trabalho, não quem o supervisiona.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'Quando começamos a organizar a operação de uma empresa, a primeira coisa que fazemos é escrever como ela funciona hoje. Para isso usamos sempre o mesmo modelo: curto, com cinco campos e sem espaço para teoria.',
      },
      { kind: 'heading', text: 'Os cinco campos' },
      {
        kind: 'paragraph',
        text: 'Gatilho: o que faz o processo começar. Um pedido que entra, um dia do mês, o e-mail de um fornecedor. Passos: o que se faz, em ordem e com verbos concretos, como "lançar", "revisar" ou "enviar". Nada de "gerenciar".',
      },
      {
        kind: 'paragraph',
        text: 'Responsável: uma pessoa, com nome e cargo. Se são duas, não é nenhuma. Ferramenta: onde cada passo é feito, seja uma planilha, um sistema ou um caderno. Exceções: o que acontece quando algo sai diferente e quem é avisado.',
      },
      {
        kind: 'quote',
        text: 'Se um processo não cabe numa página, provavelmente são dois processos.',
      },
      { kind: 'heading', text: 'Como preenchê-lo' },
      {
        kind: 'paragraph',
        text: 'Quem preenche o modelo é quem faz o trabalho, não quem o supervisiona. Quem supervisiona descreve como deveria ser feito; a equipe sabe como é feito. No começo, o que nos interessa é o segundo.',
      },
      {
        kind: 'paragraph',
        text: 'Com a primeira versão escrita, nós a testamos: outra pessoa executa o processo só com a página. O que ela pergunta é o que falta escrever.',
      },
    ],
    steps: [
      {
        title: 'Escolha um processo que acontece toda semana',
        description: 'De preferência um que hoje dependa de uma só pessoa.',
      },
      {
        title: 'Preencha os cinco campos com quem o faz',
        description: 'Gatilho, passos, responsável, ferramenta e exceções.',
      },
      {
        title: 'Teste com outra pessoa',
        description: 'Peça que ela execute o processo só com a página e anote o que perguntar.',
      },
    ],
    subscribeTitle: 'Receba cada parte da série quando sair.',
  },

  'asistentes-de-correo': {
    template: 'radar',
    kicker: 'Radar IA · Edição 13',
    title: 'Assistentes de e-mail: úteis para você, arriscados para a equipe',
    excerpt: 'Onde economizam tempo e onde geram retrabalho.',
    lead: 'Os assistentes que redigem, resumem e organizam o e-mail já vêm incluídos nas ferramentas de sempre. Olhamos quatro usos e os separamos pelo que fazem com uma equipe, não com uma pessoa.',
    summary: 'Dois usos para aproveitar já, um para acompanhar de perto e um que por ora convém evitar.',
    items: [
      {
        area: 'E-mail pessoal',
        category: 'digitalizacion',
        title: 'Resumos de conversas longas',
        description:
          'Os assistentes integrados aos clientes de e-mail mais usados resumem em segundos uma conversa de trinta mensagens: quem pediu o quê, o que foi decidido e o que ficou pendente.',
        relevance: 'now',
        advice: 'Se você herda conversas longas, use desde hoje.',
      },
      {
        area: 'Redação',
        category: 'automatizacion',
        title: 'Rascunhos de resposta em um clique',
        description:
          'O assistente propõe uma resposta a partir do e-mail recebido. Economiza tempo nas consultas que se repetem, mas o tom e os dados precisam ser revisados antes de enviar.',
        relevance: 'now',
        advice: 'Use para respostas frequentes, sempre com revisão.',
      },
      {
        area: 'Caixa compartilhada',
        category: 'gestion-del-conocimiento',
        title: 'Classificação automática da caixa da equipe',
        description:
          'Algumas ferramentas etiquetam e encaminham os e-mails que chegam a uma caixa compartilhada. Funciona quando as categorias estão definidas; se não, cada e-mail vai parar num lugar diferente.',
        relevance: 'watch',
        advice: 'Só serve se a equipe já combinou como se classifica.',
      },
      {
        area: 'Atendimento ao cliente',
        category: 'radar-ia',
        title: 'Respostas a clientes sem revisão',
        description:
          'Deixar o assistente responder sozinho economiza minutos e gera retrabalho: dados inventados, promessas que ninguém fez e clientes recebendo respostas diferentes para a mesma pergunta.',
        relevance: 'later',
        advice: 'Por enquanto, que uma pessoa revise tudo o que sai.',
      },
    ],
    steps: [
      {
        title: 'Teste os resumos com as suas três conversas mais longas',
        description: 'Compare o que o resumo diz com o que você lembra.',
      },
      {
        title: 'Monte respostas-modelo para as consultas frequentes',
        description: 'Servem ao assistente e à equipe da mesma forma.',
      },
      {
        title: 'Não ative as respostas automáticas a clientes',
        description: 'Tudo o que chega a um cliente é revisado por uma pessoa.',
      },
    ],
    subscribeTitle: 'O Radar IA chega uma vez por mês.',
  },
};
