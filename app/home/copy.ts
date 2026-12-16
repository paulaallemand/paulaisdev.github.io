export type HomeLocale = "pt-BR" | "en";

export const homeCopy = {
  "pt-BR": {
    skip: "Ir para o conteúdo",
    a11y: {
      text: "Usa leitor de tela ou prefere uma página mais simples? Ative a versão acessível.",
      yes: "Ativar",
      no: "Agora não",
    },
    nav: {
      home: "Início",
      work: "Trabalho",
      path: "Trajetória",
      talks: "Experiências",
      feedbacks: "Feedbacks",
      contact: "Contato",
    },
    simple: "Versão acessível",
    simpleOn: "Versão acessível ativa",
    menu: "Menu",
    close: "Fechar",
    menuTitle: "Navegação",
    cv: "Baixar CV",
    hero: {
      hi: "Oi,",
      title: "tecnologia para todas as pessoas",
      name: "Paula Allemand",
      role: "engenheira de software",
      contact: "Fale comigo",
      learn: "Aprenda agora",
      tab: { label: "Trilhas", eyebrow: "Novo", heading: "O conteúdo dos vídeos, organizado em trilha.", cta: "Ver a plataforma →" },
    },
    work: {
      title: "Trabalho",
      items: [
        { name: "Consultoria", subs: ["Automação e IA", "Para profissionais não técnicos", "Fale comigo"], href: "/consultoria", subHrefs: [null, null, "/consultoria#contato"] },
        { name: "Trilhas", subs: ["Plataforma de aprendizado", "Acessar plataforma"], href: "https://agente.paulaallemand.com/", subHrefs: [null, "https://agente.paulaallemand.com/"] },
        { name: "Projetos", subs: ["Baixada Vacinada", "Travel Mapper", "Plataforma Financeira"], subHrefs: ["https://somostera.com", null, null] },
        { name: "Currículo", subs: ["Engenheira de software · BTG Pactual", "Ver currículo"], href: "/docs/Paula-Allemand-Resume.pdf", subHrefs: [null, "/docs/Paula-Allemand-Resume.pdf"] },
      ],
      open: "Abrir",
      close: "Fechar",
    },
    path: {
      title: "Trajetória",
      stations: [
        { name: "USP", logo: "/img/logos/usp.png", year: "2016" },
        { name: "{reprograma}", logo: "/img/logos/reprograma.png", note: "Minas Programam e Estação Hack", year: "2018", extras: [{ name: "Minas Programam", logo: "/img/logos/minas-programam.png" }, { name: "Estação Hack", logo: "/img/logos/estacao-hack.png" }] },
        { name: "Itaú", logo: "/img/logos/itau.png", year: "2019" },
        { name: "Banco BV", logo: "/img/logos/bv.png", year: "2021" },
        { name: "Tera", logo: "/img/logos/tera.png", year: "2022" },
        { name: "BTG Pactual", logo: null, year: "2023–" },
      ],
      partners: "Parcerias",
    },
    talks: {
      title: "Experiências",
      stats: [
        { value: "4k+", label: "Alunos impactados" },
        { value: "400+", label: "Aulas ministradas" },
      ],
      prev: "Anterior",
      next: "Próximo",
      counter: "Experiência",
      link: "Ver mais",
      hint: "Passe o mouse",
    },
    feedbacks: {
      title: "Feedbacks",
      window: "Aula ao vivo",
      live: "AO VIVO",
    },
    end: {
      title: "obrigada por ficar até o fim\naté a próxima!",
      contact: "Fale comigo",
    },
  },
  en: {
    skip: "Skip to content",
    a11y: {
      text: "Using a screen reader or prefer a simpler page? Turn on the accessible version.",
      yes: "Turn on",
      no: "Not now",
    },
    nav: {
      home: "Home",
      work: "Work",
      path: "Journey",
      talks: "Experiences",
      feedbacks: "Feedbacks",
      contact: "Contact",
    },
    simple: "Accessible version",
    simpleOn: "Accessible version on",
    menu: "Menu",
    close: "Close",
    menuTitle: "Navigation",
    cv: "Download CV",
    hero: {
      hi: "Hi,",
      title: "technology for everyone",
      name: "Paula Allemand",
      role: "software engineer",
      contact: "Get in touch",
      learn: "Learn now",
      tab: { label: "Trilhas", eyebrow: "New", heading: "The content of the videos, organized as a learning path.", cta: "Open the platform →" },
    },
    work: {
      title: "Work",
      items: [
        { name: "Consulting", subs: ["Automation and AI", "For non-technical professionals", "Get in touch"], href: "/consultoria", subHrefs: [null, null, "/consultoria#contato"] },
        { name: "Trilhas", subs: ["Learning platform", "Open platform"], href: "https://agente.paulaallemand.com/", subHrefs: [null, "https://agente.paulaallemand.com/"] },
        { name: "Projects", subs: ["Baixada Vacinada", "Travel Mapper", "Financial Platform"], subHrefs: ["https://somostera.com", null, null] },
        { name: "Resume", subs: ["Software engineer · BTG Pactual", "View resume"], href: "/docs/Paula-Allemand-Resume.pdf", subHrefs: [null, "/docs/Paula-Allemand-Resume.pdf"] },
      ],
      open: "Open",
      close: "Close",
    },
    path: {
      title: "Journey",
      stations: [
        { name: "USP", logo: "/img/logos/usp.png", year: "2016" },
        { name: "{reprograma}", logo: "/img/logos/reprograma.png", note: "Minas Programam and Estação Hack", year: "2018", extras: [{ name: "Minas Programam", logo: "/img/logos/minas-programam.png" }, { name: "Estação Hack", logo: "/img/logos/estacao-hack.png" }] },
        { name: "Itaú", logo: "/img/logos/itau.png", year: "2019" },
        { name: "Banco BV", logo: "/img/logos/bv.png", year: "2021" },
        { name: "Tera", logo: "/img/logos/tera.png", year: "2022" },
        { name: "BTG Pactual", logo: null, year: "2023–" },
      ],
      partners: "Partnerships",
    },
    talks: {
      title: "Experiences",
      stats: [
        { value: "4k+", label: "Students impacted" },
        { value: "400+", label: "Classes taught" },
      ],
      prev: "Previous",
      next: "Next",
      counter: "Experience",
      link: "See more",
      hint: "Hover",
    },
    feedbacks: {
      title: "Feedbacks",
      window: "Live class",
      live: "LIVE",
    },
    end: {
      title: "thanks for staying until the end\nsee you next time!",
      contact: "Get in touch",
    },
  },
} as const;

export const partners = [
  { name: "Google", logo: "/img/logos/google.png" },
  { name: "UNESCO", logo: "/img/logos/unesco.png" },
  { name: "change.org", logo: "/img/logos/change-org.png" },
  { name: "McKinsey", logo: "/img/logos/mc-kinsey.png" },
  { name: "JS Conf", logo: "/img/logos/js-conf.png" },
  { name: "Habits", logo: "/img/logos/habits.png" },
];

export const talkPhotos = [
  {
    src: "/img/carousel/unesco.webp",
    title: "UNESCO",
    desc: "Galeria de Professores da UNESCO. Uma das fotos que estão no site da organização.",
    href: "https://www.unesco.org/en/teachers/photo-gallery",
  },
  {
    src: "/img/carousel/google-org.webp",
    title: "Google.org",
    desc: "When She Rises, We All Rise",
    href: "https://www.youtube.com/watch?v=1SeaQRfk06k",
  },
  {
    src: "/img/carousel/masterclass-tera.webp",
    title: "Masterclass · Tera",
    desc: "Aula aberta sobre carreira e back-end para a comunidade.",
  },
  {
    src: "/img/carousel/palestra-programaria.webp",
    title: "Palestra · PrograMaria",
    desc: "Palestra sobre mulheres e diversidade na tecnologia.",
  },
  {
    src: "/img/carousel/hackathon-inovazl.webp",
    title: "Hackathon · InovaZL",
    desc: "Mentoria a times no hackathon de inovação da Zona Leste.",
  },
  {
    src: "/img/carousel/turma-eh.webp",
    title: "Turma · Estação Hack",
    desc: "Turma de Talentos Digitais Diversos, em parceria com o Itaú.",
  },
  {
    src: "/img/carousel/dpw.webp",
    title: "Digital Product Week",
    desc: "Imersão em produto e tecnologia com a comunidade da Tera.",
  },
  {
    src: "/img/carousel/wf-tech.webp",
    title: "WF Tech",
    desc: "Encontro de tecnologia com foco em comunidade e diversidade.",
  },
];
