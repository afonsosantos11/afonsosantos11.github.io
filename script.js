const translations = {
  en: {
    title: "Afonso Santos - Software Engineering",
    metaDescription:
      "Afonso Santos is a software engineering student at the University of Aveiro interested in software development, web applications, APIs, databases, and systems. Looking for opportunities in software engineering.",
    skip: "Skip to content",
    primaryNav: "Primary",
    languageLabel: "Language",
    navAbout: "About",
    navExperience: "Experience",
    navWork: "Work",
    navToolkit: "Toolkit",
    navEducation: "Education",
    navContact: "Contact",
    heroRole: "Software engineering student at the University of Aveiro",
    downloadCv: "Download CV",
    emailAria: "Email Afonso Santos",
    githubAria: "GitHub profile (opens in a new tab)",
    aboutLabel: "About",
    aboutHtml: `I'm a <strong>Software Engineering</strong> student at the University of Aveiro with a broad interest in software development. I'm learning about full-stack development and software engineering through coursework and projects. I'm looking for opportunities to contribute to real products and grow as a software engineer.`,
    expRole: "DevOps Intern",
    expCompany: "Altice Labs · DevOps team",
    expDesc:
      "Replaced the sudo rules of a product Linux user with polkit rules to make permissions more restrictive and improve security.",
    expType: "On-site",
    expDate: "Aug 2026",
    selectedWork: "Selected work",
    selectedWorkSub: "A few projects from coursework and team builds.",
    techAria: "Technologies",
    dateLinha: "Sep 2026 - Jun 2027",
    dateOmni: "Nov - Dec 2026",
    dateHttp: "Nov - Dec 2025",
    dateProxy: "Apr - May 2026",
    dateParking: "Feb - May 2026",
    dateFestival: "Oct - Dec 2025",
    descLinha:
      "CISO-as-a-Service for Portuguese SMEs, covering NIS2, GDPR and the AI Act. Plugin-based platform with a Kotlin/Spring Boot core, React/TypeScript shell, BFF, Python AI service and Docker deployment.",
    descOmni:
      "Campus e-bike service for a university: short reservations between terminals and rental plans with waiting-list priorities, penalties and fleet telemetry. Built with Java 21, Spring Boot 4, PostgreSQL 16, React 18, an MQTT fleet simulator and Stripe test payments; I was the team's DevOps Master.",
    descHoop:
      "Personal, local-first basketball stats app: upload game footage and get per-player and team stats from confirmed events. Assisted-auto pipeline with player tracking, event detectors, a review queue, shot charts and a plain HTML/CSS/JS web UI.",
    altHoop:
      "HoopStats review screen: a basketball clip beside a confidence gauge, shot chart and confirm/scratch controls.",
    altLinha:
      "aLinha client portfolio screen: a table of 12 Portuguese SMEs with their compliance phase and next step.",
    altOmni:
      "OmniCampus bike map on desktop and mobile: campus terminals with free bikes and docks, battery levels on the phone view.",
    descHttp:
      "HTTP/1.1 server built from scratch with master-worker processes, thread pools, shared-memory statistics, a multithreaded LRU cache, and thread-safe logging. Includes functional, concurrency, and stress test scripts.",
    descProxy:
      "Asynchronous reverse proxy with priority-based request scheduling, backend pool selection, TTL response caching, health checks, live WebSocket monitoring, and a TCP binary interface.",
    descParking:
      "Parking management platform with Keycloak authentication, role-based access, RabbitMQ sensor ingestion, OpenAPI documentation, and automatic seeding of users, parks, sensors, and history into TimescaleDB.",
    descFestival:
      "Relational database for music festivals and competitions, covering schema design, keys, constraints, triggers, stored procedures, and user-defined functions.",
    notePublic: "Public repository",
    notePublicProgress: "Public repository · in progress",
    notePrivate: "Group project · private repo",
    viewGithub: "View on GitHub",
    viewMicrosite: "Microsite",
    walkthrough: "Walkthrough on request",
    tagDatabase: "Database design",
    toolkitSub: "Languages, frameworks, and tools I've worked with.",
    groupLanguages: "Languages",
    groupFrameworks: "Frameworks & libraries",
    groupData: "Data & messaging",
    groupInfra: "Infrastructure & tools",
    groupSystems: "Systems & networking",
    chipProcesses: "Processes",
    chipSemaphores: "Semaphores",
    chipSharedMemory: "Shared memory",
    chipConcurrency: "Concurrency",
    degree: "Bachelor's in Software Engineering",
    school: "University of Aveiro",
    eduDate1: "Sep 2024 - Present",
    highSchool: "High School Education, Sciences",
    highSchoolName: "Dr. Mário Sacramento Secondary School",
    eduDate2: "Sep 2021 - Jun 2024",
    contactTitle: "Let's talk.",
    contactLede:
      "I'm open to opportunities in software engineering and happy to talk about my work or answer any questions.",
  },
  pt: {
    title: "Afonso Santos - Engenharia Informática",
    metaDescription:
      "Afonso Santos é estudante de Engenharia Informática na Universidade de Aveiro, com interesse em desenvolvimento de software, aplicações web, APIs, bases de dados e sistemas. À procura de oportunidades em engenharia informática.",
    skip: "Saltar para o conteúdo",
    primaryNav: "Principal",
    languageLabel: "Idioma",
    navAbout: "Sobre",
    navExperience: "Experiência",
    navWork: "Projetos",
    navToolkit: "Ferramentas",
    navEducation: "Formação",
    navContact: "Contacto",
    heroRole: "Estudante de Engenharia Informática na Universidade de Aveiro",
    downloadCv: "Descarregar CV",
    emailAria: "Enviar email a Afonso Santos",
    githubAria: "Perfil de GitHub (abre num novo separador)",
    aboutLabel: "Sobre",
    aboutHtml: `Sou estudante de <strong>Engenharia Informática</strong> na Universidade de Aveiro, com um interesse abrangente pelo desenvolvimento de software. Estou a aprender desenvolvimento full-stack e engenharia de software através de unidades curriculares e projetos. Procuro oportunidades para contribuir para produtos reais e crescer como engenheiro informático.`,
    expRole: "Estagiário de DevOps",
    expCompany: "Altice Labs · equipa de DevOps",
    expDesc:
      "Substituí as regras de sudo de um utilizador Linux do produto por regras de polkit, tornando as permissões mais restritivas e melhorando a segurança.",
    expType: "Presencial",
    expDate: "Ago 2026",
    selectedWork: "Projetos selecionados",
    selectedWorkSub: "Alguns projetos de unidades curriculares e trabalhos de grupo.",
    techAria: "Tecnologias",
    dateLinha: "Set 2026 - Jun 2027",
    dateOmni: "Nov - Dez 2026",
    dateHttp: "Nov - Dez 2025",
    dateProxy: "Abr - Mai 2026",
    dateParking: "Fev - Mai 2026",
    dateFestival: "Out - Dez 2025",
    descLinha:
      "CISO-as-a-Service para PMEs portuguesas, cobrindo NIS2, RGPD e o AI Act. Plataforma de plugins com core em Kotlin/Spring Boot, shell em React/TypeScript, BFF, serviço de IA em Python e deploy com Docker.",
    descOmni:
      "Serviço de bicicletas elétricas partilhadas para um campus universitário: reservas curtas entre terminais e planos de aluguer com prioridades de lista de espera, penalizações e telemetria da frota. Construído com Java 21, Spring Boot 4, PostgreSQL 16, React 18, um simulador de frota MQTT e pagamentos Stripe em modo de teste; fui DevOps Master da equipa.",
    descHoop:
      "Aplicação pessoal e local-first para estatísticas de basquetebol: carrega vídeos de jogos e obtém estatísticas por jogador e de equipa a partir de eventos confirmados. Pipeline assisted-auto com tracking de jogadores, detetores de eventos, fila de revisão, shot charts e uma interface web simples em HTML/CSS/JS.",
    altHoop:
      "Ecrã de revisão do HoopStats: um clipe de basquetebol ao lado de uma barra de confiança, shot chart e botões de confirmar/descartar.",
    altLinha:
      "Ecrã da carteira de clientes do aLinha: uma tabela de 12 PMEs portuguesas com a sua fase de conformidade e próximo passo.",
    altOmni:
      "Mapa de bicicletas do OmniCampus no desktop e no telemóvel: terminais do campus com bicicletas e docas livres e níveis de bateria na vista do telemóvel.",
    descHttp:
      "Servidor HTTP/1.1 construído de raiz com processos master-worker, thread pools, estatísticas em memória partilhada, uma cache LRU multithread e logging thread-safe. Inclui scripts de testes funcionais, de concorrência e de stress.",
    descProxy:
      "Proxy reverso assíncrono com agendamento de pedidos por prioridade, seleção do pool de backends, cache de respostas com TTL, health checks, monitorização em tempo real por WebSocket e uma interface binária TCP.",
    descParking:
      "Plataforma de gestão de estacionamento com autenticação Keycloak, acesso por perfis, ingestão de dados de sensores via RabbitMQ, documentação OpenAPI e seeding automático de utilizadores, parques, sensores e histórico em TimescaleDB.",
    descFestival:
      "Base de dados relacional para festivais e competições musicais, cobrindo desenho de esquema, chaves, restrições, triggers, procedimentos armazenados e funções definidas pelo utilizador.",
    notePublic: "Repositório público",
    notePublicProgress: "Repositório público · em curso",
    notePrivate: "Projeto de grupo · repositório privado",
    viewGithub: "Ver no GitHub",
    viewMicrosite: "Microsite",
    walkthrough: "Explicação a pedido",
    tagDatabase: "Design de bases de dados",
    toolkitSub: "Linguagens, frameworks e ferramentas com que já trabalhei.",
    groupLanguages: "Linguagens",
    groupFrameworks: "Frameworks & bibliotecas",
    groupData: "Dados & mensagens",
    groupInfra: "Infraestrutura & ferramentas",
    groupSystems: "Sistemas & redes",
    chipProcesses: "Processos",
    chipSemaphores: "Semáforos",
    chipSharedMemory: "Memória partilhada",
    chipConcurrency: "Concorrência",
    degree: "Licenciatura em Engenharia Informática",
    school: "Universidade de Aveiro",
    eduDate1: "Set 2024 - Presente",
    highSchool: "Ensino Secundário, Ciências",
    highSchoolName: "Escola Secundária Dr. Mário Sacramento",
    eduDate2: "Set 2021 - Jun 2024",
    contactTitle: "Vamos falar.",
    contactLede:
      "Estou aberto a oportunidades em engenharia informática e disponível para falar sobre o meu trabalho ou responder a qualquer pergunta.",
  },
};

const STORAGE_KEY = "portfolio-lang";
const SUPPORTED = ["en", "pt"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const statement = document.querySelector("[data-statement]");
const translatable = [...document.querySelectorAll("[data-i18n]")];
const ariaTranslatable = [...document.querySelectorAll("[data-i18n-aria]")];
const altTranslatable = [...document.querySelectorAll("[data-i18n-alt]")];
const langButtons = [...document.querySelectorAll("[data-set-lang]")];
const metaDescription = document.querySelector('meta[name="description"]');

let currentLang = "en";
let words = [];
let frame = 0;

const updateStatement = () => {
  frame = 0;
  if (!statement || !words.length) return;
  const rect = statement.getBoundingClientRect();
  const viewport = window.innerHeight;
  const start = viewport * 0.85;
  const end = viewport * 0.45;
  const progress = Math.min(
    1,
    Math.max(0, (start - rect.top) / Math.max(1, start - end + rect.height))
  );
  const atBottom =
    viewport + window.scrollY >= document.documentElement.scrollHeight - 2;
  const lit = atBottom ? words.length : Math.round(progress * words.length);
  words.forEach((word, index) => word.classList.toggle("is-on", index < lit));
};

const onStatementScroll = () => {
  if (!frame) frame = requestAnimationFrame(updateStatement);
};

if (statement && !reduceMotion) {
  window.addEventListener("scroll", onStatementScroll, { passive: true });
  window.addEventListener("resize", onStatementScroll);
}

const renderStatement = (lang) => {
  if (!statement) return;

  statement.classList.remove("is-animated");
  statement.innerHTML = translations[lang].aboutHtml;
  words = [];

  if (reduceMotion) return;

  const wrap = (node, accent) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const tokens = node.nodeValue.trim().split(/\s+/).filter(Boolean);
      if (!tokens.length) return;
      const fragment = document.createDocumentFragment();
      for (const token of tokens) {
        const span = document.createElement("span");
        span.className = "sw" + (accent ? " is-accent" : "");
        span.textContent = token + " ";
        fragment.appendChild(span);
        words.push(span);
      }
      node.replaceWith(fragment);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const isAccent = accent || node.tagName === "STRONG";
      [...node.childNodes].forEach((child) => wrap(child, isAccent));
    }
  };

  [...statement.childNodes].forEach((node) => wrap(node, false));
  if (!words.length) return;
  statement.classList.add("is-animated");
  updateStatement();
};

const applyLanguage = (lang) => {
  const nextLang = SUPPORTED.includes(lang) ? lang : "en";
  const dict = translations[nextLang];
  currentLang = nextLang;

  document.documentElement.lang = nextLang;
  document.title = dict.title;
  if (metaDescription) metaDescription.setAttribute("content", dict.metaDescription);

  translatable.forEach((element) => {
    const value = dict[element.dataset.i18n];
    if (value != null) element.textContent = value;
  });

  ariaTranslatable.forEach((element) => {
    const value = dict[element.dataset.i18nAria];
    if (value != null) element.setAttribute("aria-label", value);
  });

  altTranslatable.forEach((element) => {
    const value = dict[element.dataset.i18nAlt];
    if (value != null) element.setAttribute("alt", value);
  });

  langButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === currentLang));
  });

  renderStatement(currentLang);

  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch {}
};

langButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.setLang));
});

let savedLang = null;
try {
  savedLang = localStorage.getItem(STORAGE_KEY);
} catch {}
applyLanguage(SUPPORTED.includes(savedLang) ? savedLang : "en");
