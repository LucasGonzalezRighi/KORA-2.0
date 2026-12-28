import type { PostCopy } from '@/features/blog/types';

import type { SeedSlug } from '../meta';

/** Blog posts in English. Translated from the Spanish originals. */
export const enPosts: Record<SeedSlug, PostCopy> = {
  'radar-ia-edicion-14': {
    template: 'radar',
    kicker: 'AI Radar · Issue 14',
    title: 'Four new releases, and which ones matter for your operation',
    excerpt: "This month's releases, filtered by their real impact on an SME.",
    lead: 'We read what came out this month and filtered it with a single question: does it change anything for an SME of 10 to 80 people?',
    summary: 'One to try now, one to keep an eye on, and two you can ignore for the time being.',
    items: [
      {
        area: 'Office tools',
        category: 'digitalizacion',
        title: 'Spreadsheets can now read PDF invoices',
        description:
          'The assistants built into the most popular spreadsheets can pull supplier, date and amount from a batch of invoices and lay them out in columns. No integrations, no code.',
        relevance: 'now',
        advice: 'If you enter invoices by hand, try it this week.',
      },
      {
        area: 'Customer service',
        category: 'automatizacion',
        title: 'Automatic WhatsApp replies from your own knowledge base',
        description:
          'Several business messaging platforms let you connect an FAQ document and answer simple questions outside business hours.',
        relevance: 'watch',
        advice: 'Only useful if your FAQs are already written down.',
      },
      {
        area: 'Agents',
        category: 'radar-ia',
        title: 'Agents that drive the browser for you',
        description:
          'The new agents fill in forms and navigate web systems end to end. They impress in demos, but still fail on long tasks with exceptions.',
        relevance: 'later',
        advice: 'Take another look in six months.',
      },
      {
        area: 'Internal knowledge',
        category: 'gestion-del-conocimiento',
        title: 'Search tools that answer questions about your documents',
        description:
          'Connecting your shared folder to an assistant so you can "ask" the manuals is already easy. The limit is not the tool: it is whether the documents exist and are up to date.',
        relevance: 'later',
        advice: 'First, sort out what documentation you actually have.',
      },
    ],
    steps: [
      {
        title: 'Test invoice reading with 20 PDFs',
        description: "Compare the result with last month's manual entry.",
      },
      {
        title: 'Write down your 15 most frequent questions',
        description: 'They help your team today and your automations tomorrow.',
      },
      {
        title: 'Ignore agents for now',
        description: 'Without written processes, they have nothing to run.',
      },
    ],
    subscribeTitle: 'The AI Radar arrives once a month.',
  },

  'si-depende-de-una-persona': {
    template: 'editorial',
    kicker: 'Standardisation series · Part 2 of 4',
    title: "If it depends on one person, it isn't a process",
    excerpt: 'How to go from "one person knows" to a step anyone can repeat.',
    lead: "How to spot the knowledge that lives in someone's head and turn it into a step anyone on the team can repeat.",
    summary: [
      "If a task stalls when someone goes on holiday, it's a dependency, not a process.",
      "The first step isn't software: it's writing down how it's done today, mistakes included.",
      'A process is ready when someone else can run it without asking.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'In almost every SME we work with, there is one person who "knows how it\'s done". They know which client pays late, which supplier sends the wrong invoice and which spreadsheet the exception goes in. While that person is around, the operation works.',
      },
      {
        kind: 'paragraph',
        text: "The problem shows up the day they're not there. Or the day the company grows and that person is no longer enough.",
      },
      { kind: 'heading', text: 'Three signs that knowledge is trapped' },
      {
        kind: 'paragraph',
        text: 'The first is the repeated question: if someone on the team asks the same thing more than twice a week, a written step is missing. The second is the personal spreadsheet nobody else opens. The third is the bottleneck with a name.',
      },
      {
        kind: 'quote',
        text: "Documenting isn't bureaucracy. It's what makes delegating possible.",
      },
      { kind: 'heading', text: 'Write it down first, improve it later' },
      {
        kind: 'paragraph',
        text: "The temptation is to design the ideal process. It's better to do the opposite: record how it's done today, step by step, with the person who does it. Only with that in view can you see what's surplus, what's missing and what can be automated.",
      },
      {
        kind: 'paragraph',
        text: 'A good record fits on one page: trigger, steps, owner, tool and what to do when something goes differently.',
      },
      {
        kind: 'quote',
        text: 'A process is ready when someone else can run it without asking.',
      },
      {
        kind: 'paragraph',
        text: "That's the test we use. If it fails, the document goes back to whoever wrote it, along with the questions that came up. Two or three rounds are usually enough.",
      },
    ],
    steps: [
      {
        title: 'List the tasks that have a name attached',
        description: 'Note the ones that stall if one person is away for a week.',
      },
      {
        title: 'Pick one and write it on a single page',
        description: 'Trigger, steps, owner, tool and exceptions.',
      },
      {
        title: 'Run the replacement test',
        description:
          'Have someone else run it using only the document. Fix whatever they ask about.',
      },
    ],
    subscribeTitle: 'Get part 3 when it comes out.',
  },

  'que-digitalizar-primero': {
    template: 'editorial',
    kicker: 'Digitalisation · Where to start',
    title: 'What to digitalise first when everything is on paper',
    excerpt: 'A simple rule: frequency times the cost of a mistake.',
    lead: 'When everything lives in folders, notebooks and loose spreadsheets, digitalising it all at once is the fastest way to finish nothing. A rule for picking the first process.',
    summary: [
      "You don't digitalise everything together: you pick one process and finish it.",
      'The rule is frequency times the cost of a mistake: what happens often and costs a lot when it fails goes first.',
      'Before choosing the tool, the process has to be written down.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'The scene repeats itself: invoices in a box, orders in a notebook, stock in a spreadsheet only one person updates. When an SME decides to go digital, the first temptation is to buy a system that solves everything at once.',
      },
      {
        kind: 'paragraph',
        text: "It almost never works. The team has to learn ten things at the same time, the old data doesn't fit, and three months later the new system and the usual paper are living side by side.",
      },
      { kind: 'heading', text: 'Frequency times the cost of a mistake' },
      {
        kind: 'paragraph',
        text: 'To choose where to start we ask two questions. How often does it happen? And when it goes wrong, how much does it cost? A process that runs twenty times a day and, when it fails, ends in a wrong delivery goes before one that happens once a month and is fixed with a phone call.',
      },
      {
        kind: 'quote',
        text: "The first thing you digitalise isn't the most visible: it's what repeats the most and costs the most when it fails.",
      },
      { kind: 'heading', text: 'Write it down before digitalising' },
      {
        kind: 'paragraph',
        text: 'A paper process has rules nobody wrote down: who signs, what happens when a detail is missing, who gets told. Move it into a system without writing them, and the system loses them; the team goes back to the notebook to handle the exceptions.',
      },
      {
        kind: 'paragraph',
        text: 'That is why the first step is one page per process: trigger, steps, owner, tool and exceptions. With that written, choosing the tool gets much easier.',
      },
      {
        kind: 'paragraph',
        text: 'Once the first one is done, measure it: how much time it saves and how many fewer mistakes there are. That number is what justifies the next one.',
      },
    ],
    steps: [
      {
        title: 'List the processes that live on paper today',
        description: 'Next to each one, note how many times a week it happens.',
      },
      {
        title: 'Put a cost on each mistake',
        description: 'What happens when it goes wrong: money, time or an unhappy customer.',
      },
      {
        title: 'Start with the highest score',
        description: 'Write it on one page before choosing the tool.',
      },
    ],
    subscribeTitle: 'Get the next note when it comes out.',
  },

  'automatizar-un-desorden': {
    template: 'editorial',
    kicker: 'Automation · Before the tool',
    title: 'Automating a mess only makes it faster',
    excerpt: 'Why order comes before the tool.',
    lead: "Automating a process that isn't clear doesn't fix it: it multiplies its mistakes. How to tell whether a process is ready to be automated.",
    summary: [
      'An automation repeats exactly what it was told, mistakes included.',
      "A process is ready to automate when it's written down, always done the same way, and its exceptions are known.",
      'Starting with a small, measurable stretch pays off more than automating everything at once.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'More and more SMEs come to us with the same idea: "we want to automate". The tools are within anyone\'s reach and the examples going around are tempting: forms that fill themselves in, alerts that go out without anyone sending them, reports that build themselves overnight.',
      },
      {
        kind: 'paragraph',
        text: "The problem is that an automation doesn't think. It repeats exactly what it was told, at a speed no person can match. If the process has a mistake, now it makes it a hundred times a day.",
      },
      { kind: 'heading', text: 'Three questions before automating' },
      {
        kind: 'paragraph',
        text: "Is it written down? If the process only exists in someone's head, there is nothing to automate. Is it always done the same way? If each person does it their own way, the automation will pick one and break the others. Do we know the exceptions? They take up the most time, and they're what a poorly thought-out automation leaves behind.",
      },
      {
        kind: 'quote',
        text: "If you can't explain a process on one page, you can't automate it yet.",
      },
      { kind: 'heading', text: 'Start with one stretch' },
      {
        kind: 'paragraph',
        text: "You don't need to automate a process end to end. Pick the most repetitive stretch with the fewest exceptions, such as copying the data from a form into a spreadsheet, and measure how much time it frees up.",
      },
      {
        kind: 'paragraph',
        text: 'With that result in front of you, the next stretch is decided with numbers, not enthusiasm.',
      },
    ],
    steps: [
      {
        title: 'Pick the process you want to automate',
        description: 'Answer the three questions: written down, always the same, known exceptions.',
      },
      {
        title: 'If any answer is no, sort it out first',
        description: 'Write it down and agree with the team on a single way of doing it.',
      },
      {
        title: 'Automate one stretch and measure it',
        description: 'Note how long it takes today and compare after a month.',
      },
    ],
    subscribeTitle: 'Get the next note when it comes out.',
  },

  'el-manual-que-nadie-abre': {
    template: 'editorial',
    kicker: 'Knowledge management',
    title: 'The manual nobody opens, and how to avoid it',
    excerpt: 'Short documentation, placed where the work happens.',
    lead: "Almost every company has a manual and almost nobody uses it. The problem is rarely what it says; it's where it lives and how hard it is to find the answer.",
    summary: [
      "A long manual stored in a far-off folder isn't consulted: people guess.",
      'Useful documentation is short, sits where the work happens, and has someone who keeps it up to date.',
      'One page per process does more than a hundred-page document.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: 'In many SMEs the procedures manual exists. It was written with effort, sometimes with outside help, and it lives in a shared folder with a name like "Manual_v3_final". The person who wrote it opened it and, with luck, someone in their first week.',
      },
      {
        kind: 'paragraph',
        text: "Meanwhile, the team keeps asking the same things on WhatsApp. Not because they don't care, but because asking is faster than searching.",
      },
      { kind: 'heading', text: 'Why nobody opens it' },
      {
        kind: 'paragraph',
        text: "Three reasons keep coming up. It's long: finding an answer means reading twenty pages. It's far away: it lives in a folder nobody has at hand while they work. And it's out of date: it describes how things were done two years ago, so nobody trusts it.",
      },
      {
        kind: 'quote',
        text: "Documentation that isn't where the work happens doesn't exist for the team.",
      },
      { kind: 'heading', text: 'Short, close and with an owner' },
      {
        kind: 'paragraph',
        text: 'The alternative is to document one process per page, with the bare minimum: what triggers it, the steps, who owns it, which tool is used and what to do with exceptions. A page takes two minutes to read and five to update.',
      },
      {
        kind: 'paragraph',
        text: "And that page has to be where the work happens: pinned in the team's group chat, linked from the spreadsheet in use, printed next to the machine. If finding it means leaving what you're doing, nobody will look it up.",
      },
      {
        kind: 'paragraph',
        text: 'Finally, every page needs someone who reviews it when the process changes. Without that person, documentation ages within months.',
      },
      {
        kind: 'quote',
        text: 'If an answer takes longer to find than to ask for, the team will ask.',
      },
      {
        kind: 'paragraph',
        text: 'A good sign that it works: repeated questions go down, and when someone asks, the answer is a link.',
      },
    ],
    steps: [
      {
        title: 'Collect the questions that come up most',
        description: "Go through a week of the team's messages and write them down.",
      },
      {
        title: 'Write one page for each',
        description: 'Trigger, steps, owner, tool and exceptions.',
      },
      {
        title: 'Put it where the work happens and give it an owner',
        description:
          'Pin it in the group chat or the spreadsheet, and have someone review it every time the process changes.',
      },
    ],
    subscribeTitle: 'Get the next note when it comes out.',
  },

  'una-pagina-por-proceso': {
    template: 'editorial',
    kicker: 'Standardisation series · Part 1 of 4',
    title: 'One page per process: the template we use',
    excerpt: 'Trigger, steps, owner, tool and exceptions.',
    lead: 'The template we use to document processes in every SME we work with. It fits on one page and takes an afternoon to fill in.',
    summary: [
      'A well-documented process fits on one page.',
      'Five fields are enough: trigger, steps, owner, tool and exceptions.',
      'The template is filled in by whoever does the work, not by whoever supervises it.',
    ],
    body: [
      {
        kind: 'paragraph',
        text: "When we start organising a company's operation, the first thing we do is write down how it works today. For that we always use the same template: short, five fields and no room for theory.",
      },
      { kind: 'heading', text: 'The five fields' },
      {
        kind: 'paragraph',
        text: 'Trigger: what makes the process start. An incoming order, a day of the month, an email from a supplier. Steps: what gets done, in order and with concrete verbs, like "enter", "check" or "send". No "manage".',
      },
      {
        kind: 'paragraph',
        text: "Owner: one person, with a name and a role. If it's two people, it's nobody. Tool: where each step happens, whether a spreadsheet, a system or a notebook. Exceptions: what happens when something goes differently, and who gets told.",
      },
      {
        kind: 'quote',
        text: "If a process doesn't fit on one page, it's probably two processes.",
      },
      { kind: 'heading', text: 'How to fill it in' },
      {
        kind: 'paragraph',
        text: 'The template is filled in by whoever does the work, not by whoever supervises it. Supervisors describe how it should be done; the team knows how it is done. At the start, the second is what we care about.',
      },
      {
        kind: 'paragraph',
        text: 'With the first version written, we test it: someone else runs the process using only the page. Whatever they ask is what still needs writing.',
      },
    ],
    steps: [
      {
        title: 'Pick a process that runs every week',
        description: 'Ideally one that depends on a single person today.',
      },
      {
        title: 'Fill in the five fields with whoever does it',
        description: 'Trigger, steps, owner, tool and exceptions.',
      },
      {
        title: 'Test it with someone else',
        description: 'Have them run the process using only the page, and note what they ask.',
      },
    ],
    subscribeTitle: 'Get each part of the series when it comes out.',
  },

  'asistentes-de-correo': {
    template: 'radar',
    kicker: 'AI Radar · Issue 13',
    title: 'Email assistants: useful for you, risky for the team',
    excerpt: 'Where they save time and where they create rework.',
    lead: 'Assistants that draft, summarise and sort email now come built into the usual tools. We looked at four uses and sorted them by what they do to a team, not to one person.',
    summary: 'Two uses to take advantage of now, one to watch closely and one to avoid for now.',
    items: [
      {
        area: 'Personal email',
        category: 'digitalizacion',
        title: 'Summaries of long threads',
        description:
          'The assistants built into the most common email clients summarise a thirty-message thread in seconds: who asked for what, what was decided and what is still pending.',
        relevance: 'now',
        advice: 'If you inherit long conversations, use it from today.',
      },
      {
        area: 'Writing',
        category: 'automatizacion',
        title: 'One-click reply drafts',
        description:
          'The assistant suggests a reply based on the incoming email. It saves time on recurring questions, but the tone and the facts need checking before sending.',
        relevance: 'now',
        advice: 'Use it for frequent replies, always with a review.',
      },
      {
        area: 'Shared inbox',
        category: 'gestion-del-conocimiento',
        title: "Automatic sorting of the team's inbox",
        description:
          "Some tools tag and route the emails that reach a shared inbox. It works when the categories are defined; if they aren't, every email ends up somewhere different.",
        relevance: 'watch',
        advice: 'Only useful if the team has already agreed how to sort.',
      },
      {
        area: 'Customer service',
        category: 'radar-ia',
        title: 'Customer replies without review',
        description:
          'Letting the assistant answer on its own saves minutes and creates rework: made-up facts, promises nobody made and customers getting different answers to the same question.',
        relevance: 'later',
        advice: 'For now, have a person review everything that goes out.',
      },
    ],
    steps: [
      {
        title: 'Try the summaries on your three longest threads',
        description: 'Compare what the summary says with what you remember.',
      },
      {
        title: 'Build model replies for frequent questions',
        description: 'They help the assistant and the team alike.',
      },
      {
        title: "Don't turn on automatic replies to customers",
        description: 'A person reviews everything that reaches a customer.',
      },
    ],
    subscribeTitle: 'The AI Radar arrives once a month.',
  },
};
