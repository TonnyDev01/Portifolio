const translations = {
  pt: {
    navAbout:"Sobre",navSkills:"Competências",navProjects:"Projetos",navContact:"Contacto",letsTalk:"Vamos conversar",
    available:"Disponível para oportunidades e colaboração",heroEyebrow:"OLÁ, EU SOU O",heroRole:"Desenvolvimento web & soluções digitais.",
    heroDescription:"Transformo ideias em experiências digitais funcionais, intuitivas e preparadas para crescer. Gosto de construir produtos que resolvem problemas reais.",
    seeProjects:"Explorar projetos",contactMe:"Entrar em contacto",visualCaption:"CURIOSIDADE. FOCO. EVOLUÇÃO.",scroll:"DESLIZE PARA DESCOBRIR",
    aboutKicker:"UM POUCO SOBRE MIM",aboutTitle:'Tecnologia com<br><span class="muted-title">intenção e propósito.</span>',
    aboutText:"Sou António de Carvalho e tenho interesse em desenvolvimento de software e criação de soluções digitais. Tenho trabalhado sobretudo com desenvolvimento web e sistemas de gestão, explorando formas de tornar processos mais simples e eficientes.",
    aboutText2:"Valorizo a aprendizagem contínua, a resolução de problemas e a atenção aos detalhes. Cada projeto é uma oportunidade para aprender, experimentar e transformar uma ideia numa solução útil.",
    githubProfile:"Conheça o meu GitHub",principle1:"Aprendizagem contínua",principle1Text:"Evoluir com cada desafio, tecnologia e experiência.",principle2:"Pensamento prático",principle2Text:"Procurar soluções claras para problemas concretos.",principle3:"Construir para crescer",principle3Text:"Criar com estrutura, propósito e espaço para evoluir.",
    skillsKicker:"FERRAMENTAS E TECNOLOGIAS",skillsTitle:'A minha caixa<br><span class="muted-title">de ferramentas.</span>',skillsIntro:"Tecnologias com as quais tenho trabalhado e que continuo a aprofundar através de projetos práticos.",skillWeb:"Desenvolvimento web",skillData:"Dados & ferramentas",skillFocus:"Áreas de interesse",interest1:"Sistemas de gestão",interest2:"Automação de processos",interest3:"Cibersegurança",interest4:"Aplicações digitais",skillsNote:"A lista representa tecnologias exploradas em projetos e aprendizagem prática — não níveis de certificação.",
    projectsKicker:"TRABALHO SELECIONADO",projectsTitle:'Ideias em<br><span class="muted-title">construção.</span>',projectsIntro:"Projetos e conceitos que refletem o meu interesse em criar tecnologia útil. Os estados abaixo distinguem trabalho em desenvolvimento de conceitos.",filterAll:"Todos",filterDev:"Em desenvolvimento",filterConcept:"Conceitos",inProgress:"Em desenvolvimento",concept:"Conceito",
    sigeDescription:"Sistema integrado de gestão escolar, pensado para apoiar a organização académica, horários e controlo de presenças.",projectCase:"Projeto de desenvolvimento",pirilamposDescription:"Colaboração num projeto web com fluxo de trabalho baseado em Git e contribuição através de branch e pull request.",projectCollab:"Projeto colaborativo",mobility:"Mobilidade",edakiDescription:"Conceito de aplicação de mobilidade para comparar opções de transporte, preços e percursos em Angola.",projectConcept:"Conceito de produto",projectsDisclaimer:"Nota: os projetos apresentados estão em desenvolvimento ou representam conceitos. Não são apresentados como produtos finalizados.",
    contactKicker:"VAMOS CRIAR ALGO",contactEyebrow:"TEM UM PROJETO EM MENTE?",contactTitle:'Vamos transformar<br>uma ideia em <span class="gradient-text">realidade.</span>',contactText:"Estou aberto a conversar sobre projetos, oportunidades e colaboração. Envie uma mensagem — será um prazer conhecer a sua ideia.",sendEmail:"Enviar um email",emailLabel:"EMAIL",phoneLabel:"TELEFONE / WHATSAPP",socialLabel:"REDES PROFISSIONAIS",contactAvailable:"Disponível para conversar",rights:"Feito com intenção.",backTop:"Voltar ao topo ↑",copied:"Copiado!"
  },
  en: {
    navAbout:"About",navSkills:"Skills",navProjects:"Projects",navContact:"Contact",letsTalk:"Let's talk",
    available:"Open to opportunities and collaboration",heroEyebrow:"HELLO, I'M",heroRole:"Web development & digital solutions.",
    heroDescription:"I turn ideas into functional, intuitive digital experiences built to grow. I enjoy building products that solve real problems.",
    seeProjects:"Explore projects",contactMe:"Get in touch",visualCaption:"CURIOSITY. FOCUS. GROWTH.",scroll:"SCROLL TO DISCOVER",
    aboutKicker:"A LITTLE ABOUT ME",aboutTitle:'Technology with<br><span class="muted-title">intention and purpose.</span>',
    aboutText:"I'm António de Carvalho, interested in software development and building digital solutions. My work so far has focused mainly on web development and management systems, exploring ways to make processes simpler and more efficient.",
    aboutText2:"I value continuous learning, problem-solving and attention to detail. Every project is an opportunity to learn, experiment and turn an idea into a useful solution.",
    githubProfile:"Explore my GitHub",principle1:"Continuous learning",principle1Text:"Growing through every challenge, technology and experience.",principle2:"Practical thinking",principle2Text:"Finding clear solutions to real-world problems.",principle3:"Build to grow",principle3Text:"Creating with structure, purpose and room to evolve.",
    skillsKicker:"TOOLS & TECHNOLOGIES",skillsTitle:'My toolbox<br><span class="muted-title">and toolkit.</span>',skillsIntro:"Technologies I've been working with and continue to develop through hands-on projects.",skillWeb:"Web development",skillData:"Data & tools",skillFocus:"Areas of interest",interest1:"Management systems",interest2:"Process automation",interest3:"Cybersecurity",interest4:"Digital applications",skillsNote:"This list reflects technologies explored through projects and practical learning — not certification levels.",
    projectsKicker:"SELECTED WORK",projectsTitle:'Ideas in<br><span class="muted-title">the making.</span>',projectsIntro:"Projects and concepts that reflect my interest in building useful technology. The labels distinguish work in progress from concepts.",filterAll:"All",filterDev:"In progress",filterConcept:"Concepts",inProgress:"In progress",concept:"Concept",
    sigeDescription:"An integrated school management system designed to support academic organization, timetables and attendance tracking.",projectCase:"Development project",pirilamposDescription:"Collaboration on a web project using a Git-based workflow, contributing through a branch and pull request.",projectCollab:"Collaborative project",mobility:"Mobility",edakiDescription:"A mobility app concept to compare transport options, prices and routes in Angola.",projectConcept:"Product concept",projectsDisclaimer:"Note: the projects shown are in development or are concepts. They are not presented as finished products.",
    contactKicker:"LET'S BUILD SOMETHING",contactEyebrow:"HAVE A PROJECT IN MIND?",contactTitle:'Let’s turn<br>an idea into <span class="gradient-text">reality.</span>',contactText:"I'm open to discussing projects, opportunities and collaborations. Send a message — I'd be glad to hear your idea.",sendEmail:"Send an email",emailLabel:"EMAIL",phoneLabel:"PHONE / WHATSAPP",socialLabel:"PROFESSIONAL NETWORKS",contactAvailable:"Open to a conversation",rights:"Made with intention.",backTop:"Back to top ↑",copied:"Copied!"
  }
};
let language = "pt";
const languageBtn = document.getElementById("languageBtn");
languageBtn.addEventListener("click", () => {
  language = language === "pt" ? "en" : "pt";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[language][key]) el.innerHTML = translations[language][key];
  });
  languageBtn.textContent = language === "pt" ? "EN" : "PT";
});
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.querySelector(".theme-icon").textContent = document.body.classList.contains("light") ? "☾" : "☼";
});
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("mainNav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded","false");
}));
document.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const filter = btn.dataset.filter;
  document.querySelectorAll(".project-card").forEach(card => {
    card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
  });
}));
const toast = document.getElementById("toast");
let toastTimer;
document.querySelectorAll(".copy-btn").forEach(btn => btn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    toast.textContent = translations[language].copied;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  } catch {
    toast.textContent = btn.dataset.copy;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }
}));
document.getElementById("year").textContent = new Date().getFullYear();
const revealTargets = document.querySelectorAll(".section-kicker,.about-grid,.principle,.skills-heading,.skill-group,.projects-heading,.project-card,.contact-panel");
revealTargets.forEach(el => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, {threshold:0.12});
  revealTargets.forEach(el => observer.observe(el));
} else revealTargets.forEach(el => el.classList.add("visible"));
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".main-nav a");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, {rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section => sectionObserver.observe(section));
}
