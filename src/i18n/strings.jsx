export const STRINGS = {
  en: {
    htmlLang: 'en',
    title: 'Artur Matias — Fullstack Developer · MTS Studio',
    description: 'Portfolio of Artur Matias, fullstack developer and founder of MTS Studio.',
    langLabel: 'Language',

    nav: {
      links: [
        ['#destaques', 'Highlights'],
        ['#sobre', 'About'],
        ['#mts', 'MTS Studio'],
        ['#stack', 'Stack'],
        ['#repos', 'Repositories'],
        ['#contato', 'Contact'],
      ],
      overview: 'Overview',
      projects: 'Projects',
      hire: 'Hire me',
    },

    hero: {
      tagline: 'Fullstack. Creative. Built to deliver.',
      viewProjects: 'View projects',
      discover: 'Discover MTS Studio',
    },

    highlights: {
      head: 'Get the highlights.',
      item: n => `Highlight ${n}`,
      prev: 'Previous highlight',
      next: 'Next highlight',
      cards: [
        {
          big: 'MTS',
          grad: true,
          title: 'Founder of MTS Studio.',
          text: 'A digital studio built to turn ideas into websites and experiences that impress.',
        },
        {
          big: '{ }',
          title: 'Fullstack, end to end.',
          text: 'React, Angular and Node every day. From layout to back end, every layer built with care.',
        },
        {
          big: '3D',
          title: 'Interfaces that come alive.',
          text: 'Animations, 3D effects and micro-interactions that make visitors want to scroll again.',
        },
        {
          big: 'Java',
          title: 'Solid engineering foundation.',
          text: 'Management systems built in Java, focused on object-oriented design and good practices.',
        },
      ],
    },

    about: {
      head: 'About me.',
      headSub: 'Code with purpose, design with attitude.',
      badge: "👋 Hi, I'm Artur",
      whoTitle: 'Who I am',
      who: (
        <>
          I'm <strong>Artur Matias</strong>, a <strong>fullstack</strong> developer passionate about code, new technologies and challenges. I work with <strong>React, Angular and Node.js</strong> on the front and back end, backed by a strong foundation in <strong>Java</strong>.
        </>
      ),
      driveTitle: 'What drives me',
      drive: (
        <>
          I believe a great website isn't just beautiful: it's fast, clear and solves the user's problem. That's why I founded <strong>MTS Studio</strong>, where I turn ideas into digital products with a premium finish.
        </>
      ),
      stats: ['Public repositories', 'Frameworks I use daily', 'Studio founded'],
    },

    code: {
      role: "'Fullstack Developer'",
      passion: "'code, technology & challenges'",
      keys: {
        name: 'name',
        role: 'role',
        company: 'company',
        passion: 'passion',
        build: 'build',
        idea: 'idea',
        toWebsite: 'toWebsite',
        fast: 'fast',
        beautiful: 'beautiful',
      },
    },

    studio: {
      chip: 'My company',
      lead: 'A web development studio focused on building modern, fast and memorable websites for brands that want to stand out.',
      cards: [
        {
          icon: '✦',
          title: 'Design',
          text: 'Clean, elegant interfaces with animations and details that elevate your brand.',
        },
        {
          icon: '</>',
          title: 'Development',
          text: 'Fullstack websites and applications, responsive and optimized for every screen.',
        },
        {
          icon: '◎',
          title: 'Experience',
          text: 'From the first sketch to the live website, with attention to every step of the project.',
        },
      ],
      visit: 'Visit mtsstudio.io',
      viewCode: 'View code',
    },

    stack: {
      head: 'Stack.',
      headSub: 'The tools behind it all.',
    },

    repos: {
      head: 'Repositories.',
      headSub: 'Straight from my GitHub.',
      all: 'All',
      project: 'Project',
      personal: 'Personal project.',
      updated: 'Updated',
      code: 'Code ›',
      live: 'Live demo ›',
      dateLocale: 'en-US',
      desc: {
        MTS_Studio: 'Official website of MTS Studio, my web development studio.',
        'Site-3d-MTSCODE': 'Website with 3D elements and immersive animations.',
        PousadaSoleMar: 'Inn management system built in Java.',
        TrabalhoRoberHotel: 'Hotel management system built in Java.',
        hotelRober: 'Hotel system in Java, built with AI assistance (Claude).',
        'Conversor-Real-Dolar-Euro': 'Currency converter: Brazilian Real to Dollar and Euro.',
        randomizador: 'Random number generator with a simple, straightforward interface.',
        'easy-shopping': 'Responsive e-commerce landing page.',
        'aniversario-alvaro': 'Personalized birthday celebration page.',
      },
    },

    contact: {
      head: (
        <>
          Let's build something <span className="grad">amazing</span>.
        </>
      ),
      sub: 'Have a project in mind? Talk to me or to MTS Studio.',
      whatsapp: 'Send me a message',
      whatsappText: 'Hi Artur! I saw your portfolio.',
      chip: "Let's work together",
      modalTitle: 'Get in touch.',
      modalSub: 'Pick the channel you prefer. I usually reply within a day.',
      copy: 'Copy email',
      copied: 'Copied! ✓',
      close: 'Close',
    },

    footer: {
      rights: 'All rights reserved.',
      top: 'Back to top ↑',
    },
  },

  pt: {
    htmlLang: 'pt-BR',
    title: 'Artur Matias — Dev Fullstack · MTS Studio',
    description: 'Portfólio de Artur Matias, desenvolvedor fullstack e fundador da MTS Studio.',
    langLabel: 'Idioma',

    nav: {
      links: [
        ['#destaques', 'Destaques'],
        ['#sobre', 'Sobre'],
        ['#mts', 'MTS Studio'],
        ['#stack', 'Stack'],
        ['#repos', 'Repositórios'],
        ['#contato', 'Contato'],
      ],
      overview: 'Visão geral',
      projects: 'Projetos',
      hire: 'Contratar',
    },

    hero: {
      tagline: 'Fullstack. Criativo. Feito pra entregar.',
      viewProjects: 'Ver projetos',
      discover: 'Conhecer a MTS Studio',
    },

    highlights: {
      head: 'Conheça os destaques.',
      item: n => `Destaque ${n}`,
      prev: 'Destaque anterior',
      next: 'Próximo destaque',
      cards: [
        {
          big: 'MTS',
          grad: true,
          title: 'Fundador da MTS Studio.',
          text: 'Um estúdio digital criado para transformar ideias em sites e experiências que impressionam.',
        },
        {
          big: '{ }',
          title: 'Fullstack de ponta a ponta.',
          text: 'React, Angular e Node no dia a dia. Do layout ao back-end, cada camada pensada com cuidado.',
        },
        {
          big: '3D',
          title: 'Interfaces que ganham vida.',
          text: 'Animações, efeitos 3D e microinterações que fazem o visitante querer rolar a página de novo.',
        },
        {
          big: 'Java',
          title: 'Base sólida em engenharia.',
          text: 'Sistemas de gestão em Java, com foco em orientação a objetos e boas práticas.',
        },
      ],
    },

    about: {
      head: 'Sobre mim.',
      headSub: 'Código com propósito, design com atitude.',
      badge: '👋 Olá, eu sou o Artur',
      whoTitle: 'Quem sou',
      who: (
        <>
          Sou <strong>Artur Matias</strong>, desenvolvedor <strong>fullstack</strong> apaixonado por código, novas tecnologias e desafios. Trabalho com <strong>React, Angular e Node.js</strong> no front e no back, com uma base sólida em <strong>Java</strong>.
        </>
      ),
      driveTitle: 'O que me move',
      drive: (
        <>
          Acredito que um bom site não é só bonito: ele é rápido, claro e resolve o problema de quem usa. Foi com essa ideia que fundei a <strong>MTS Studio</strong>, onde transformo ideias em produtos digitais com acabamento de primeira.
        </>
      ),
      stats: ['Repositórios públicos', 'Frameworks no dia a dia', 'Estúdio fundado'],
    },

    code: {
      role: "'Dev Fullstack'",
      passion: "'código, tecnologia e desafios'",
      keys: {
        name: 'nome',
        role: 'cargo',
        company: 'empresa',
        passion: 'paixao',
        build: 'criar',
        idea: 'ideia',
        toWebsite: 'emSite',
        fast: 'rapido',
        beautiful: 'bonito',
      },
    },

    studio: {
      chip: 'Minha empresa',
      lead: 'Um estúdio de desenvolvimento web focado em criar sites modernos, rápidos e memoráveis para marcas que querem se destacar.',
      cards: [
        {
          icon: '✦',
          title: 'Design',
          text: 'Interfaces limpas e elegantes, com animações e detalhes que valorizam a sua marca.',
        },
        {
          icon: '</>',
          title: 'Desenvolvimento',
          text: 'Sites e aplicações fullstack, responsivos e otimizados para qualquer tela.',
        },
        {
          icon: '◎',
          title: 'Experiência',
          text: 'Do primeiro esboço até o site no ar, com atenção a cada etapa do projeto.',
        },
      ],
      visit: 'Visitar mtsstudio.io',
      viewCode: 'Ver código',
    },

    stack: {
      head: 'Stack.',
      headSub: 'As ferramentas por trás de tudo.',
    },

    repos: {
      head: 'Repositórios.',
      headSub: 'Direto do meu GitHub.',
      all: 'Todos',
      project: 'Projeto',
      personal: 'Projeto pessoal.',
      updated: 'Atualizado em',
      code: 'Código ›',
      live: 'Ver ao vivo ›',
      dateLocale: 'pt-BR',
      desc: {
        MTS_Studio: 'Site oficial da MTS Studio, meu estúdio de desenvolvimento web.',
        'Site-3d-MTSCODE': 'Site com elementos 3D e animações imersivas.',
        PousadaSoleMar: 'Sistema de gestão para pousada em Java.',
        TrabalhoRoberHotel: 'Sistema de gestão hoteleira em Java.',
        hotelRober: 'Sistema de hotel em Java desenvolvido com apoio de IA (Claude).',
        'Conversor-Real-Dolar-Euro': 'Conversor de moedas: Real para Dólar e Euro.',
        randomizador: 'Gerador de números aleatórios com interface simples e direta.',
        'easy-shopping': 'Landing page de e-commerce responsiva.',
        'aniversario-alvaro': 'Página comemorativa de aniversário personalizada.',
      },
    },

    contact: {
      head: (
        <>
          Vamos criar algo <span className="grad">incrível</span>.
        </>
      ),
      sub: 'Tem um projeto em mente? Fale comigo ou com a MTS Studio.',
      whatsapp: 'Me mande uma mensagem',
      whatsappText: 'Olá Artur! Vi seu portfólio.',
      chip: 'Vamos trabalhar juntos',
      modalTitle: 'Fale comigo.',
      modalSub: 'Escolha o canal que preferir. Costumo responder em até um dia.',
      copy: 'Copiar e-mail',
      copied: 'Copiado! ✓',
      close: 'Fechar',
    },

    footer: {
      rights: 'Todos os direitos reservados.',
      top: 'Voltar ao topo ↑',
    },
  },
};
