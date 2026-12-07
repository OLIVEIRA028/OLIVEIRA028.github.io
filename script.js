const sfiScreens = {
  dashboard: {
    image: "assets/sfi/DashboardSFI.png",
    url: "fisiocentro.app / dashboard",
    en: "Real-time operational indicators, care queues, and key clinical metrics for management decisions.",
    pt: "Visão geral em tempo real de indicadores, fluxos de atendimento e métricas operacionais."
  },
  atendimento: {
    image: "assets/sfi/AtendSFI.png",
    url: "fisiocentro.app / atendimento",
    en: "Structured patient care workflow designed for fast clinical registration and minimal friction.",
    pt: "Acompanhamento do paciente de forma clara e ágil, reduzindo fricção no atendimento."
  },
  prontuario: {
    image: "assets/sfi/DocSFI.png",
    url: "fisiocentro.app / prontuario",
    en: "Centralized clinical evolutions, medical records, and signed documentation with full audit trail.",
    pt: "Evoluções, prontuários e documentos assinados centralizados com rastreabilidade e auditoria."
  },
  painel: {
    image: "assets/sfi/PanelClinicoSFI.png",
    url: "fisiocentro.app / painel-clinico",
    en: "Detailed clinical and hospital physiotherapy patient tracking across care units.",
    pt: "Acompanhamento detalhado do quadro de pacientes na clínica e no ambiente hospitalar."
  },
  escala: {
    image: "assets/sfi/GestEscalaSFI.png",
    url: "fisiocentro.app / gestao-escala",
    en: "Intelligent shift scheduling, coordinator approval rules, and shift-swap workflows.",
    pt: "Criação e administração inteligente de escalas da equipe, com regras de troca e aprovação."
  }
};

const translations = {
  en: {
    "nav.olivex": "Olivex & SFI",
    "nav.projects": "Systems",
    "nav.stack": "Stack",
    "nav.contact": "Contact",
    "hero.kicker": "Full-Stack Developer • Software Architect • Cloud Architect",
    "hero.summary":
      "Founder of <strong>Olivex</strong> and Computer Science undergraduate (UDF). I design and ship production software end-to-end — modular ERPs in Java/Spring &amp; React/TypeScript, INPI-registered HealthTech platforms (<code>BR512026009687-1</code>), Python RPA pipelines, native macOS/iOS tooling, and Linux cloud infrastructure.",
    "hero.ctaShowcase": "Explore SFI & Systems",
    "olivex.title": "Olivex & SFI Platform",
    "olivex.desc":
      "I founded <strong>Olivex</strong> to build mission-critical software for healthcare, clinics, and commercial operations. Below are real screens from <strong>SFI (Sistema Fisiocentro de Informação)</strong> — registered at INPI (<code>BR512026009687-1</code>) and running in production for clinical and hospital management.",
    "sfi.tabDashboard": "Dashboard",
    "sfi.tabAtend": "Patient Care",
    "sfi.tabDoc": "Medical Records",
    "sfi.tabPainel": "Clinical Panel",
    "sfi.tabEscala": "Shift Scheduling",
    "projects.title": "Systems Built & Architecture",
    "projects.subtitle": "Production platforms and open-source repositories.",
    "projects.matsuLabel": "Retail & Distribution ERP",
    "projects.matsuDesc":
      "Containerized modular monolith ERP separating Catalog, Receiving, Sales, Finance, and a Shared Kernel. Includes SEFAZ NF-e XML De-Para import, Veiling integration, Keycloak SSO, real-time WebSocket/STOMP updates, and an Electron desktop POS communicating via serial port and native C/C++ FFI DLLs for TEF/Pinpad (Cielo Conecta).",
    "projects.fisioLabel": "HealthTech • INPI BR512026009687-1",
    "projects.fisioDesc":
      "Clinical and hospital operations system with full auditability and rollback, TISS/ANS medical billing XML generation, digital signatures (BouncyCastle), and selective PDF compression. Complemented by Python RPA bots integrated with SoulMV and insurance portals (GEAP/TopSaúde, WebPlan Assefaz).",
    "projects.olivexLabel": "Internal Engineering Suite",
    "projects.olivexDesc":
      "Native macOS and iOS platform for business management, contracts, IMAP sync, and SLA Service Desk with automatic incident telemetry (HTTP errors, console logs, screenshots). Features direct SSH-tunneled observability monitoring PostgreSQL sessions, AWS S3, CrowdSec IPS, and NGINX error logs in real time.",
    "projects.ossLabel": "Open Source",
    "projects.ossDesc":
      "Modular Python search engine for academic repositories and practical implementations of linked lists, stacks, queues, and memory allocation.",
    "stack.title": "Technical Stack",
    "stack.subtitle": "Core technologies used across production systems.",
    "contact.title": "Contact",
    "contact.text": "Brasília, DF — Brazil. Available for software engineering, architecture, and cloud projects."
  },
  pt: {
    "nav.olivex": "Olivex & SFI",
    "nav.projects": "Sistemas",
    "nav.stack": "Stack",
    "nav.contact": "Contato",
    "hero.kicker": "Desenvolvedor Full-Stack • Arquiteto de Software • Arquiteto Cloud",
    "hero.summary":
      "Fundador da <strong>Olivex</strong> e graduando em Ciência da Computação (UDF). Projeto e entrego software em produção ponta a ponta — ERPs modulares em Java/Spring e React/TypeScript, plataformas HealthTech registradas no INPI (<code>BR512026009687-1</code>), robôs RPA em Python, apps nativos macOS/iOS e infraestrutura Linux em nuvem.",
    "hero.ctaShowcase": "Ver SFI e Sistemas",
    "olivex.title": "Olivex & Plataforma SFI",
    "olivex.desc":
      "Fundei a <strong>Olivex</strong> para desenvolver sistemas corporativos de missão crítica para saúde, clínicas e varejo. Abaixo estão telas reais do <strong>SFI (Sistema Fisiocentro de Informação)</strong> — registrado no INPI (<code>BR512026009687-1</code>) e em operação para gestão clínica e hospitalar.",
    "sfi.tabDashboard": "Dashboard",
    "sfi.tabAtend": "Atendimento",
    "sfi.tabDoc": "Prontuário",
    "sfi.tabPainel": "Painel Clínico",
    "sfi.tabEscala": "Gestão de Escala",
    "projects.title": "Sistemas & Arquitetura",
    "projects.subtitle": "Plataformas em produção e repositórios open source.",
    "projects.matsuLabel": "ERP de Varejo & Distribuição",
    "projects.matsuDesc":
      "ERP em monólito modular containerizado separando Catálogo, Recebimento, Vendas, Financeiro e Shared Kernel. Inclui importação De-Para de NF-e XML (SEFAZ), integração Veiling, SSO com Keycloak, atualizações em tempo real via WebSocket/STOMP e PDV Desktop em Electron com comunicação serial e FFI nativa em C/C++ para TEF/Pinpad (Cielo Conecta).",
    "projects.fisioLabel": "HealthTech • INPI BR512026009687-1",
    "projects.fisioDesc":
      "Sistema clínico e hospitalar com auditoria integral e reversão, faturamento médico TISS/ANS em XML, assinatura digital (BouncyCastle) e compressão seletiva de PDFs. Integrado a robôs RPA em Python conectados ao SoulMV e portais de operadoras (GEAP/TopSaúde, WebPlan Assefaz).",
    "projects.olivexLabel": "Suíte Interna de Engenharia",
    "projects.olivexDesc":
      "Plataforma nativa macOS e iOS para gestão de negócios, contratos, sincronização IMAP e Service Desk com SLA e telemetria automática de incidentes. Possui observabilidade direta via túnel SSH monitorando sessões PostgreSQL, AWS S3, CrowdSec IPS e logs NGINX em tempo real.",
    "projects.ossLabel": "Open Source",
    "projects.ossDesc":
      "Motor de busca modular em Python para repositórios acadêmicos e implementações práticas de listas, pilhas, filas e alocação de memória.",
    "stack.title": "Stack Técnica",
    "stack.subtitle": "Principais tecnologias usadas nos sistemas em produção.",
    "contact.title": "Contato",
    "contact.text": "Brasília, DF — Brasil. Disponível para engenharia de software, arquitetura e projetos em nuvem."
  }
};

let currentLang = "en";
let currentTab = "dashboard";

const toggleBtn = document.getElementById("lang-toggle");
const sfiImage = document.getElementById("sfi-image");
const sfiUrl = document.getElementById("sfi-url");
const sfiCaption = document.getElementById("sfi-caption");
const tabButtons = document.querySelectorAll(".sfi-tab");

function renderTab(tabKey) {
  currentTab = tabKey;
  const item = sfiScreens[tabKey];
  sfiImage.src = item.image;
  sfiImage.alt = `SFI - ${tabKey}`;
  sfiUrl.textContent = item.url;
  sfiCaption.textContent = item[currentLang];
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabKey);
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  toggleBtn.textContent = lang === "en" ? "PT-BR" : "EN";
  renderTab(currentTab);
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => renderTab(btn.dataset.tab));
});

toggleBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "pt" : "en");
});
