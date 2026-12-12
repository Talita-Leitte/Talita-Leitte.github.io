(function () {
  "use strict";

  const translations = {
    pt: {
      pageTitle: "Talita Leite Silva | Portfólio de Projetos e Operações de IA",
      metaDesc:
        "Portfólio executivo de Talita Leite Silva: Coordenadora de Projetos e Operações, PMO, Transformação Digital, Gestão Ágil, Business Intelligence (BI) e IA Aplicada.",
      skip: "Ir para o conteúdo principal",
      "nav.projects": "Projetos",
      "nav.cases": "Estudos de caso",
      "nav.experience": "Trajetória",
      "nav.skills": "Competências",
      "nav.contact": "Contato",

      "hero.eyebrow": "Portfólio Executivo de Projetos",
      "hero.role": "Coordenadora de Projetos e Operações | PMO, Transformação Digital, Gestão Ágil, BI e IA Aplicada",
      "hero.subtitle":
        "AI Project Manager | Operações de IA (AI Ops) | Automação de Processos | Governança e Integração de Sistemas",
      "hero.lead":
        "Mais de 10 anos liderando projetos digitais, operações e transformação digital de ponta a ponta. Experiência na estruturação de PMO, governança ágil e híbrida (Scrum, Kanban, OKRs e KPIs) para squads multidisciplinares e liderança executiva (C-level). Entregas recentes com integração de 22 sistemas corporativos via APIs, Business Intelligence (BI), automação de processos, inteligência artificial aplicada e redução de 50% nas despesas operacionais (OpEx).",
      "hero.ctaProjects": "Ver projetos",
      "hero.ctaPdf": "Baixar / Ver Portfólio em PDF",
      "hero.ctaLinkedin": "LinkedIn",
      "hero.asideLabel": "Atuação executiva",
      "hero.asideTitle": "Projetos, Operações e IA",
      "hero.location": "São Paulo, Brasil",
      "hero.fact1Label": "Experiência",
      "hero.fact1Value":
        "10+ anos em Gestão de Projetos, Operações, IA, BI e Transformação Digital",
      "hero.fact2Label": "Frentes principais",
      "hero.fact2Value":
        "AI Project Management, Integração via APIs REST e MCP, PMO, Scrum, Kanban e BI",
      "hero.fact3Label": "Formação recente",
      "hero.fact3Value":
        "MBA em Liderança e Inovação (FGV, 2025) e MBA em Gestão de Projetos (FIA, 2023)",

      "metrics.m1":
        "menos tempo de espera no atendimento com plataforma corporativa de IA",
      "metrics.m2":
        "de redução nas despesas operacionais (OpEx) com automação em produção",
      "metrics.m3": "sistemas e processos operacionais integrados em painel único",
      "metrics.m4": "profissionais coordenados em squads ágeis multidisciplinares",

      "projects.kicker": "Portfólio de entregas",
      "projects.title": "Projetos que entraram na rotina da operação",
      "projects.desc":
        "Iniciativas lideradas de ponta a ponta em ambientes corporativos e laboratório de pesquisa aplicada, sempre conectando arquitetura funcional, governança e indicadores reais.",
      "projects.filterAll": "Todos (5)",
      "projects.filterAi": "IA e Automação",
      "projects.filterInt": "Transformação e Integração",
      "projects.filterPmo": "Governança e PMO",

      "labels.objective": "Objetivo",
      "labels.action": "Minha atuação",
      "labels.results": "Resultados medidos",
      "labels.highlights": "Destaques validados",
      "labels.problem": "Problema operacional:",
      "labels.decisions": "Decisões de gestão e governança",
      "labels.outcomes": "Resultados e aprendizados validados",

      "p1.org": "H8 Brasil",
      "p1.role": "Coordenadora de Operações e Gestão de Projetos",
      "p1.period": "2023 a 2026",
      "p1.title": "Plataforma Corporativa de IA Omnichannel",
      "p1.cat": "Inteligência Artificial",
      "p1.objective":
        "Reduzir o tempo de espera e a perda de clientes, levando o atendimento para uma plataforma única de IA conectada a todos os canais e aos sistemas da empresa.",
      "p1.a1":
        "Liderança de ponta a ponta em <strong>gestão de projetos</strong>: concepção, implantação e <strong>governança</strong> da plataforma.",
      "p1.a2":
        "Definição de escopo, <strong>arquitetura funcional</strong>, <strong>roadmap</strong> e priorização do <strong>backlog</strong>.",
      "p1.a3":
        "Integração de <strong>agentes multimodais</strong> a web, mensageria, <strong>Zoho CRM</strong> e ERPs.",
      "p1.a4":
        "Coordenação do <strong>squad multidisciplinar</strong> e acompanhamento dos <strong>KPIs</strong> operacionais.",
      "p1.r1": "tempo de espera no atendimento",
      "p1.r2": "churn de clientes",
      "p1.t1": "Gestão de projetos",
      "p1.t2": "IA generativa",
      "p1.t3": "Automação de processos",
      "p1.t4": "Integração de sistemas",
      "p1.t5": "Governança",

      "p2.org": "H8 Brasil",
      "p2.role": "Coordenadora de Operações e Gestão de Projetos",
      "p2.period": "2023 a 2026",
      "p2.title":
        "Migração de Ecossistema de Gestão e Operações (Zoho One para Plataforma Proprietária)",
      "p2.cat": "Transformação Digital",
      "p2.objective":
        "Levar dados, rotinas administrativas e fluxos operacionais da suíte Zoho One para a plataforma proprietária de CRM e gestão da empresa, sem interromper a operação.",
      "p2.a1":
        "<strong>Mapeamento de processos</strong> comerciais e administrativos e definição das regras de negócio.",
      "p2.a2":
        "Acompanhamento da <strong>migração de dados</strong> e validação da base corporativa.",
      "p2.a3":
        "<strong>Homologação funcional</strong> com as áreas usuárias para garantir aderência operacional.",
      "p2.a4":
        "Transição e adaptação das equipes ao novo ambiente com foco em <strong>gestão de mudanças</strong>.",
      "p2.r1": "Continuidade operacional durante toda a transição.",
      "p2.r2": "Governança das informações em uma base única.",
      "p2.r3": "Menor dependência de licenças e customizações externas.",
      "p2.t1": "Transformação digital",
      "p2.t2": "Migração de dados",
      "p2.t3": "Gestão de mudanças",
      "p2.t4": "Implantação de CRM",
      "p2.t5": "Mapeamento de processos",

      "p3.org": "H8 Brasil",
      "p3.role": "Coordenadora de Operações e Gestão de Projetos",
      "p3.period": "2023 a 2026",
      "p3.title":
        "Centralização Operacional e Integração de Sistemas via APIs e MCP",
      "p3.cat": "Operações e Integração",
      "p3.objective":
        "Acabar com ferramentas e dados espalhados entre departamentos, reunindo a operação em um painel único com informação confiável para decidir mais rápido.",
      "p3.a1":
        "Unificação de ferramentas, dados e fluxos em painel centralizado via <strong>APIs REST</strong> e <strong>Model Context Protocol (MCP)</strong>.",
      "p3.a2":
        "<strong>Business Intelligence (BI)</strong> e automação de <strong>80% dos relatórios gerenciais</strong>, além da estruturação de agentes autônomos em produção com redução de <strong>50% em OpEx</strong>.",
      "p3.a3":
        "Gestão de portfólio, <strong>backlog</strong>, cronogramas, rituais ágeis, <strong>OKRs</strong> e <strong>KPIs</strong> do squad de 15 profissionais.",
      "p3.r1": "sistemas e processos conectados",
      "p3.r2": "velocidade de entrega dos projetos",
      "p3.r3": "despesas operacionais (OpEx)",
      "p3.r4": "dos relatórios gerenciais de BI automatizados",
      "p3.note":
        "Também: 67% menos demanda por desenvolvimento customizado de CRM e 70% menos tarefas manuais.",
      "p3.t1": "Business Intelligence (BI)",
      "p3.t2": "APIs REST",
      "p3.t3": "MCP",
      "p3.t4": "Redução de OpEx",
      "p3.t5": "Automação",

      "p4.org": "Eu Faço Seu Marketing",
      "p4.role": "Coordenadora de Operações e Projetos",
      "p4.period": "2020 a 2023",
      "p4.title": "Implantação de Governança Ágil, PMO e OKRs",
      "p4.cat": "Governança e PMO",
      "p4.objective":
        "Dar previsibilidade a um portfólio corporativo com contas de até R$ 12 milhões de faturamento anual, com regras claras de priorização, entrega e acompanhamento.",
      "p4.a1":
        "Estruturação do <strong>PMO</strong> e padronização do controle de escopo, cronogramas, alocação de recursos e <strong>KPIs</strong>.",
      "p4.a2":
        "Implantação de <strong>Scrum</strong> e <strong>Kanban</strong> orientados por <strong>OKRs</strong> trimestrais.",
      "p4.a3":
        "<strong>Governança</strong> dos projetos e alinhamento contínuo com <strong>stakeholders C-level</strong>.",
      "p4.r1": "eficiência na execução das entregas",
      "p4.r2": "gargalos operacionais",
      "p4.r3": "churn de clientes",
      "p4.r4": "de NPS",
      "p4.t1": "PMO",
      "p4.t2": "Metodologias ágeis",
      "p4.t3": "Scrum",
      "p4.t4": "Kanban",
      "p4.t5": "OKRs e KPIs",

      "p5.org": "Projeto pessoal de pesquisa aplicada e PoCs",
      "p5.period": "2025 até hoje",
      "p5.title": "Laboratório de Arquitetura de IA e Automação",
      "p5.cat": "Pesquisa Aplicada e AI Ops",
      "p5.objective":
        "Testar na prática viabilidade técnica, governança operacional e custo de soluções de IA antes de levá-las a projetos corporativos, para definir requisitos, prazos, riscos e critérios de aceite realistas com equipes técnicas.",
      "p5.a1":
        "Ciclo completo de um orquestrador de agentes autônomos (<strong>Agent Harness</strong>): requisitos, arquitetura funcional e validação.",
      "p5.a2":
        "Ambiente contínuo em servidor <strong>VPS Linux 24/7</strong> com monitoramento, filas de prioridade e recuperação automática.",
      "p5.a3":
        "Integrações com <strong>APIs REST</strong>, webhooks, bancos relacionais (<strong>SQL</strong>) e servidores <strong>MCP</strong>, com memória contínua e <strong>RAG</strong>.",
      "p5.r1":
        "Arquitetura agnóstica de modelos: Claude, OpenAI, Gemini e modelos locais via Ollama (DeepSeek, Qwen, Mistral, Gemma).",
      "p5.r2":
        "Rotinas fixas sem custo de IA e controle de cotas para reduzir gasto com APIs e proteger dados.",
      "p5.r3": "Dois estudos de caso detalhados na seção seguinte.",
      "p5.t1": "Sistemas multiagentes",
      "p5.t2": "MCP",
      "p5.t3": "RAG",
      "p5.t4": "Custos de API",
      "p5.t5": "AI Ops",

      "cases.kicker": "Estudos de caso de arquitetura funcional",
      "cases.title": "Como a governança de IA funciona na prática",
      "cases.desc":
        "Exemplos validados em ambiente próprio de testes que detalham arquitetura operacional, travas de segurança, roteamento entre modelos e disciplina de custos de API.",

      "c1.badge": "Estudo de caso 01 | Arquitetura e governança",
      "c1.title": "Orquestração Multiagente e Governança Operacional 24/7",
      "c1.problem":
        "demandas espalhadas entre mensageria, painel web, agenda, documentos e CRM geravam perda de contexto, retrabalho manual e risco de respostas ou envios sem conferência prévia.",
      "c1.diagramTitle": "Arquitetura funcional validada (fluxo ponta a ponta)",
      "c1.s1Stage": "Entrada",
      "c1.s1Title": "Canais",
      "c1.s1Desc": "Mensageria e voz, painel web de gestão e rotinas agendadas.",
      "c1.s2Stage": "Triagem",
      "c1.s2Title": "Fila de prioridade",
      "c1.s2Desc":
        "Urgências não esperam lote; tarefas longas em fila separada.",
      "c1.s3Stage": "Orquestração",
      "c1.s3Title": "Subagentes por papel",
      "c1.s3Desc": "Memória contínua e RAG; conectores MCP, APIs REST e SQL.",
      "c1.s4Stage": "Governança",
      "c1.s4Title": "Aprovação humana",
      "c1.s4Desc":
        "Rascunho antes de envio externo; regras fixas no código; validação da saída.",
      "c1.s5Stage": "Operação 24/7",
      "c1.s5Title": "Entrega durável",
      "c1.s5Desc":
        "Retentativa e prova de envio; vigia automático, reconexão e alertas em VPS.",
      "c1.obsLabel":
        "Camada de observabilidade e painel único (visão do gestor):",
      "c1.obsText":
        "diário único de ações entre canais | fila de pendências e tarefas | indicadores de disponibilidade e erros | auditoria de aprovações",
      "c1.d1":
        "<strong>Regra crítica no código</strong>, não só no texto: restrições de destino, anti-repetição e aprovações rodam em travas programadas para eliminar falhas de interpretação da IA.",
      "c1.d2":
        "<strong>Isolamento de carga pesada</strong>: tarefas longas rodam em fila separada para nunca travar respostas prioritárias.",
      "c1.d3":
        "<strong>Rastreabilidade completa</strong>: toda alteração compartilhada grava registro no diário de ações, mantendo contexto igual em todos os canais.",
      "c1.o1":
        "<strong>Disponibilidade contínua 24/7</strong>: operação estável em servidor Linux com monitoramento periódico, detecção de quedas e recuperação automática.",
      "c1.o2":
        "<strong>Zero erro externo sem validação</strong>: ações sensíveis passam por prévia e aprovação humana antes de sair para destinatários externos.",
      "c1.o3":
        "Base concreta para definir <strong>requisitos, prazos, riscos e critérios de aceite</strong> realistas junto a equipes técnicas.",

      "c2.badge": "Estudo de caso 02 | Eficiência e privacidade",
      "c2.title":
        "Arquitetura Híbrida Agnóstica de Modelos e Controle de Custos de API",
      "c2.problem":
        "depender de um único fornecedor de IA gera risco de custos imprevisíveis de API, bloqueios por limite de cota, instabilidade externa e exposição desnecessária de dados sensíveis.",
      "c2.diagramTitle":
        "Modelo de roteamento por complexidade, custo e privacidade",
      "c2.inKicker": "Entrada e controle",
      "c2.inTitle": "Demanda e Roteador",
      "c2.inDesc":
        "Cada pedido é classificado por complexidade, volume e sensibilidade do dado. Uma camada agnóstica separa o processo do modelo, com vigia de cotas e troca automática.",
      "c2.t1Title": "Nível 1 | Sem IA",
      "c2.t1Badge": "Custo de token zero",
      "c2.t1Desc":
        "Rotinas determinísticas e scripts fixos: validações, webhooks, coleta, alertas de agenda, checagens de status e integrações diretas.",
      "c2.t2Title": "Nível 2 | Modelos locais (VPS própria)",
      "c2.t2Badge": "Privacidade máxima",
      "c2.t2Desc":
        "Open-source via Ollama (DeepSeek, Qwen, Mistral e Gemma) para triagem, classificação, resumos e dados sensíveis.",
      "c2.t3Title": "Nível 3 | Múltiplos provedores em nuvem",
      "c2.t3Badge": "Alto raciocínio",
      "c2.t3Desc":
        "Claude, OpenAI e Gemini reservados para planejamento, análise estratégica, síntese executiva e múltiplos conectores.",
      "c2.outKicker": "Resultado operacional",
      "c2.outTitle": "Governança e ROI",
      "c2.outDesc":
        "Medição de consumo real por rotina e continuidade (failover): troca de motor sem parada quando um provedor atinge cota ou instabilidade.",
      "c2.d1":
        "<strong>Sem dependência de fornecedor (zero lock-in)</strong>: regras, memória e conectores ficam em arquivos e APIs padronizadas, permitindo alternar provedores sem refazer o projeto.",
      "c2.d2":
        "<strong>Disciplina de custo por camada (OpEx)</strong>: o que pode ser resolvido por script fixo não consome IA; modelos caros entram apenas onde geram retorno claro.",
      "c2.d3":
        "<strong>Critério de privacidade</strong>: separação explícita entre dados que podem trafegar em nuvem e informações tratadas em ambiente local.",
      "c2.o1":
        "<strong>Previsibilidade orçamentária</strong>: medições práticas de consumo por fluxo evitam surpresas de fatura de API em escala corporativa.",
      "c2.o2":
        "<strong>Resiliência operacional (failover)</strong>: quando um provedor atinge limite de cota ou instabilidade, o roteamento preserva a continuidade do serviço.",
      "c2.o3":
        "Matriz concreta de <strong>custo, latência e qualidade</strong> para negociar escopo com fornecedores e <strong>stakeholders C-level</strong>.",

      "exp.kicker": "Trajetória profissional",
      "exp.title": "Mais de 10 anos conectando estratégia, operações e entrega",
      "exp.e1Date": "03/2023 a 10/2026",
      "exp.e1Sub": "Inteligência em Negócios | Soluções de Marketing e BI",
      "exp.e1Role": "Coordenadora de Operações e Gestão de Projetos",
      "exp.e1Desc":
        "Liderança de operações integradas de Tecnologia, IA, Dados e Marketing em ambientes B2B e B2C. Plataforma corporativa de IA omnichannel (-90% espera, -60% churn), integração de 22 sistemas e 29 processos via APIs REST e MCP (+50% velocidade), automações em produção (-50% OpEx, -67% demanda de CRM customizado, 80% relatórios automatizados) e squads ágeis de 15 profissionais (-70% tarefas manuais).",
      "exp.e2Date": "11/2020 a 01/2023",
      "exp.e2Sub": "Agência de Marketing",
      "exp.e2Role": "Coordenadora de Operações e Projetos",
      "exp.e2Desc":
        "Gestão de portfólio corporativo e contas com faturamento anual de até R$ 12 milhões. Implantação de PMO, Scrum e Kanban orientados por OKRs trimestrais (+38% eficiência na execução, -27% gargalos operacionais) e governança executiva com C-level (NPS 92 e -35% churn).",
      "exp.e3Date": "03/2016 a 08/2020",
      "exp.e3Sub": "Agência de Marketing",
      "exp.e3Role": "Coordenadora de Projetos e Líder de Marketing Digital",
      "exp.e3Desc":
        "Coordenação de equipes multidisciplinares em projetos digitais e desenvolvimento web do briefing à homologação e lançamento (+55% de produtividade do time) e análises de viabilidade financeira que apoiaram crescimento de 30% na receita anual.",

      "skills.kicker": "Competências e formação",
      "skills.title":
        "Método de gestão com repertório técnico para conversar com qualquer equipe",
      "skills.g1Title": "Gestão e transformação",
      "skills.g1i1": "Ciclo de vida de projetos (E2E)",
      "skills.g1i2": "PMO e governança de portfólio",
      "skills.g1i3": "Ágil (Scrum e Kanban)",
      "skills.g1i4": "Escopo, roadmap, backlog, riscos e PoCs",
      "skills.g1i5": "Stakeholders C-level, OKRs e KPIs",
      "skills.g2Title": "IA e Operações de IA (AI Ops)",
      "skills.g2i1": "Projetos de IA e automação de processos",
      "skills.g2i2": "Sistemas multiagentes (Agent Harness)",
      "skills.g2i3": "LLMs: Claude, OpenAI, Gemini e Ollama",
      "skills.g2i4": "RAG, MCP e engenharia de prompt",
      "skills.g2i5": "Gestão e controle de custos de API",
      "skills.g3Title": "Dados, BI e integrações",
      "skills.g3i1":
        "Business Intelligence (Looker Studio, GA4, Zoho Analytics)",
      "skills.g3i2": "APIs REST e webhooks",
      "skills.g3i3": "Fundamentos de bancos relacionais (SQL)",
      "skills.g3i4": "Ambientes VPS Linux",
      "skills.g4Title": "Ferramentas de gestão",
      "skills.g4i1": "Zoho Projects, ClickUp e Trello",
      "skills.g4i2": "Zoho CRM e Salesforce",
      "skills.g4i3": "GitHub e Gitea (versões e governança de entregas)",

      "edu.title": "Formação acadêmica",
      "edu.e1": "MBA em Gestão: Liderança e Inovação",
      "edu.e2": "MBA em Gestão de Projetos",
      "edu.e3":
        "Pós-graduação em Neuroeconomia e Neurociência do Consumidor",
      "edu.e3Inst": "Instituto Brasileiro de Neuromarketing | 2021",
      "edu.e4": "Bacharelado em Marketing e Propaganda",

      "courses.title": "Cursos e formação complementar",
      "courses.c1": "Escola de Automação e IA",
      "courses.c2": "Análise Avançada de Dados e Pensamento Analítico",
      "courses.c3": "Liderança e Customer Experience",
      "courses.c4":
        "Branding (O Impacto do Branding, Brand Insider, Branding e Data)",

      "langs.title": "Idiomas",
      "langs.pt": "Português",
      "langs.ptLevel": "Nativo",
      "langs.en": "Inglês",
      "langs.enLevel":
        "Intermediário (leitura e escrita avançadas; conversação em desenvolvimento)",
      "langs.es": "Espanhol",
      "langs.esLevel":
        "Intermediário (leitura, escrita e compreensão auditiva; conversação em desenvolvimento)",

      "contact.kicker": "Contato",
      "contact.title":
        "Vamos conversar sobre projetos de IA, operações e transformação digital",
      "contact.lead":
        "Disponível para posições de Coordenação e Gestão de Projetos de IA (AI Project Manager), Operações de IA (AI Ops), Automação, Transformação Digital, PMO e Business Intelligence (BI).",
      "contact.emailLabel": "E-mail",
      "contact.copy": "Copiar",
      "contact.copied": "Copiado",
      "contact.pdfLabel": "Versão em PDF",
      "contact.pdfLink": "Baixar / Ver Portfólio em PDF",
      "contact.locLabel": "Localização",
      "contact.locValue": "São Paulo, Brasil",
      "footer.note": "Portfólio de Projetos e Operações de IA"
    },

    en: {
      pageTitle: "Talita Leite Silva | AI Project Management and Operations Portfolio",
      metaDesc:
        "Executive portfolio of Talita Leite Silva: Project and Operations Coordinator, PMO, Digital Transformation, Agile Management, Business Intelligence (BI), and Applied AI.",
      skip: "Skip to main content",
      "nav.projects": "Projects",
      "nav.cases": "Case Studies",
      "nav.experience": "Experience",
      "nav.skills": "Competencies",
      "nav.contact": "Contact",

      "hero.eyebrow": "Executive Project Portfolio",
      "hero.role": "Project and Operations Manager | PMO, Digital Transformation, Agile, Business Intelligence, Applied AI",
      "hero.subtitle":
        "AI Project Manager | AI Operations (AI Ops) | Process Automation | Governance & Systems Integration",
      "hero.lead":
        "Over 10 years leading end-to-end digital projects, operations, and business transformation. Proven track record structuring PMO governance, Agile and Hybrid delivery (Scrum, Kanban, OKRs, and KPIs) for cross-functional squads and C-level executives. Recent deliveries include integrating 22 enterprise systems via APIs, Business Intelligence (BI), process automation, applied artificial intelligence, and reducing operating expenses (OpEx) by 50%.",
      "hero.ctaProjects": "View projects",
      "hero.ctaPdf": "Download / View PDF Portfolio",
      "hero.ctaLinkedin": "LinkedIn",
      "hero.asideLabel": "Executive profile",
      "hero.asideTitle": "Projects, Operations & AI",
      "hero.location": "São Paulo, Brazil",
      "hero.fact1Label": "Experience",
      "hero.fact1Value":
        "10+ years in Project Management, Operations, AI, BI, and Digital Transformation",
      "hero.fact2Label": "Core focus",
      "hero.fact2Value":
        "AI Project Management, REST API & MCP Integration, PMO, Scrum, Kanban, and BI",
      "hero.fact3Label": "Recent education",
      "hero.fact3Value":
        "MBA in Leadership & Innovation (FGV, 2025) and MBA in Project Management (FIA, 2023)",

      "metrics.m1":
        "reduction in customer support wait times via enterprise omnichannel AI platform",
      "metrics.m2":
        "reduction in operating expenses (OpEx) with production automation workflows",
      "metrics.m3":
        "corporate systems and operational workflows unified in a single dashboard",
      "metrics.m4":
        "professionals led in cross-functional agile squads across tech, data, and marketing",

      "projects.kicker": "Project portfolio",
      "projects.title": "Initiatives built to run in daily operations",
      "projects.desc":
        "End-to-end initiatives delivered across corporate environments and applied AI research, always connecting functional architecture, governance, and measurable KPIs.",
      "projects.filterAll": "All (5)",
      "projects.filterAi": "AI & Automation",
      "projects.filterInt": "Transformation & Integration",
      "projects.filterPmo": "Governance & PMO",

      "labels.objective": "Objective",
      "labels.action": "My role",
      "labels.results": "Measured results",
      "labels.highlights": "Validated highlights",
      "labels.problem": "Operational challenge:",
      "labels.decisions": "Management and governance decisions",
      "labels.outcomes": "Validated results and learnings",

      "p1.org": "H8 Brasil (Harvey's 8)",
      "p1.role": "Operations and Project Management Coordinator",
      "p1.period": "2023 to 2026",
      "p1.title": "Enterprise Omnichannel AI Platform",
      "p1.cat": "Artificial Intelligence",
      "p1.objective":
        "Reduce customer wait times and churn by consolidating support into a single AI platform connected across all channels and core business systems.",
      "p1.a1":
        "End-to-end <strong>project management</strong> leadership: conception, deployment, and <strong>governance</strong> of the proprietary platform.",
      "p1.a2":
        "Scope definition, <strong>functional architecture</strong>, <strong>roadmap</strong>, and <strong>backlog</strong> prioritization.",
      "p1.a3":
        "Integration of <strong>multimodal agents</strong> with web interfaces, messaging channels, <strong>Zoho CRM</strong>, and ERPs.",
      "p1.a4":
        "Coordination of the <strong>cross-functional squad</strong> and tracking of operational <strong>KPIs</strong>.",
      "p1.r1": "customer support wait times",
      "p1.r2": "client churn",
      "p1.t1": "Project management",
      "p1.t2": "Generative AI",
      "p1.t3": "Process automation",
      "p1.t4": "System integration",
      "p1.t5": "Governance",

      "p2.org": "H8 Brasil (Harvey's 8)",
      "p2.role": "Operations and Project Management Coordinator",
      "p2.period": "2023 to 2026",
      "p2.title":
        "Operations and Management Ecosystem Migration (Zoho One to Proprietary Platform)",
      "p2.cat": "Digital Transformation",
      "p2.objective":
        "Migrate data, administrative routines, and operational workflows from Zoho One to the company's proprietary CRM and management platform without disrupting operations.",
      "p2.a1":
        "<strong>Process mapping</strong> of commercial and administrative workflows and definition of business rules.",
      "p2.a2":
        "Oversight of <strong>data migration</strong> and corporate database integrity validation.",
      "p2.a3":
        "<strong>Functional QA</strong> and sign-off with business user teams.",
      "p2.a4":
        "Team transition, onboarding, and <strong>change management</strong> for the new environment.",
      "p2.r1": "Full operational continuity throughout the transition.",
      "p2.r2": "Centralized information governance in a single database.",
      "p2.r3": "Lower dependency on external licenses and custom add-ons.",
      "p2.t1": "Digital transformation",
      "p2.t2": "Data migration",
      "p2.t3": "Change management",
      "p2.t4": "CRM rollout",
      "p2.t5": "Process mapping",

      "p3.org": "H8 Brasil (Harvey's 8)",
      "p3.role": "Operations and Project Management Coordinator",
      "p3.period": "2023 to 2026",
      "p3.title":
        "Operational Centralization and System Integration via REST APIs and MCP",
      "p3.cat": "Operations & Integration",
      "p3.objective":
        "Eliminate fragmented tools and data silos across departments by unifying operations into a single control dashboard with reliable information for faster decisions.",
      "p3.a1":
        "Unification of tools, data, and workflows in a centralized dashboard via <strong>REST APIs</strong> and <strong>Model Context Protocol (MCP)</strong>.",
      "p3.a2":
        "<strong>Business Intelligence (BI)</strong> and automation of <strong>80% of executive reporting</strong>, alongside production autonomous agents reducing <strong>OpEx by 50%</strong>.",
      "p3.a3":
        "Portfolio governance, <strong>backlog</strong> prioritization, delivery schedules, agile ceremonies, <strong>OKRs</strong>, and <strong>KPIs</strong> for a 15-person squad.",
      "p3.r1": "systems and workflows connected",
      "p3.r2": "project delivery speed",
      "p3.r3": "operating expenses (OpEx)",
      "p3.r4": "of BI executive reports automated",
      "p3.note":
        "Also: 67% less demand for custom CRM development and 70% fewer manual tasks.",
      "p3.t1": "Business Intelligence (BI)",
      "p3.t2": "REST APIs",
      "p3.t3": "MCP",
      "p3.t4": "OpEx reduction",
      "p3.t5": "Automation",

      "p4.org": "Eu Faço Seu Marketing",
      "p4.role": "Operations and Project Coordinator",
      "p4.period": "2020 to 2023",
      "p4.title": "Agile Governance, PMO, and Quarterly OKRs Rollout",
      "p4.cat": "Governance & PMO",
      "p4.objective":
        "Bring predictability to a corporate project portfolio serving accounts with up to BRL 12M in annual revenue through clear prioritization, delivery, and tracking standards.",
      "p4.a1":
        "<strong>PMO</strong> structuring and standardization of scope control, schedules, resource allocation, and <strong>KPIs</strong>.",
      "p4.a2":
        "Implementation of <strong>Scrum</strong> and <strong>Kanban</strong> frameworks aligned with quarterly <strong>OKRs</strong>.",
      "p4.a3":
        "Project <strong>governance</strong> and ongoing strategic alignment with <strong>C-level stakeholders</strong>.",
      "p4.r1": "delivery execution efficiency",
      "p4.r2": "operational bottlenecks",
      "p4.r3": "client churn",
      "p4.r4": "Net Promoter Score (NPS)",
      "p4.t1": "PMO",
      "p4.t2": "Agile methodologies",
      "p4.t3": "Scrum",
      "p4.t4": "Kanban",
      "p4.t5": "OKRs & KPIs",

      "p5.org": "Personal applied research and PoC project",
      "p5.period": "Jan 2025 to Present",
      "p5.title": "AI Architecture and Automation Lab",
      "p5.cat": "Applied R&D & AI Ops",
      "p5.objective":
        "Validate technical feasibility, operational governance, and API cost controls for AI solutions prior to enterprise adoption, enabling realistic scope, timeline, risk, and acceptance criteria with engineering teams.",
      "p5.a1":
        "Full lifecycle of a multi-purpose autonomous agent orchestrator (<strong>Agent Harness</strong>), from requirements and functional architecture to practical validation.",
      "p5.a2":
        "<strong>24/7 Linux VPS</strong> laboratory with automated health monitoring, priority queues, and self-healing recovery.",
      "p5.a3":
        "Integrations across <strong>REST APIs</strong>, webhooks, relational databases (<strong>SQL</strong>), and <strong>MCP</strong> servers with continuous memory and <strong>RAG</strong>.",
      "p5.r1":
        "Hybrid LLM-agnostic framework: Claude, OpenAI, Gemini, and local open-source models via Ollama (DeepSeek, Qwen, Mistral, Gemma).",
      "p5.r2":
        "Zero-token deterministic scripts and quota controls to optimize API spend and protect sensitive data.",
      "p5.r3": "Two detailed architecture case studies in the next section.",
      "p5.t1": "Multi-agent systems",
      "p5.t2": "MCP",
      "p5.t3": "RAG",
      "p5.t4": "API cost control",
      "p5.t5": "AI Ops",

      "cases.kicker": "Functional architecture case studies",
      "cases.title": "How AI governance works in production",
      "cases.desc":
        "Practical examples validated in an applied research environment detailing operational architecture, human-in-the-loop safety gates, model routing, and API cost discipline.",

      "c1.badge": "Case study 01 | Architecture & governance",
      "c1.title": "Multi-Agent Orchestration and 24/7 Operational Governance",
      "c1.problem":
        "requests scattered across messaging apps, web dashboards, calendars, documents, and CRM caused context loss, manual rework, and the risk of sending unverified external replies.",
      "c1.diagramTitle": "Validated functional architecture (end-to-end flow)",
      "c1.s1Stage": "Input",
      "c1.s1Title": "Channels",
      "c1.s1Desc": "Messaging and voice, web management panel, and scheduled routines.",
      "c1.s2Stage": "Triage",
      "c1.s2Title": "Priority queue",
      "c1.s2Desc":
        "Urgent requests bypass batch jobs; heavy tasks run in a separate queue.",
      "c1.s3Stage": "Orchestration",
      "c1.s3Title": "Role-based subagents",
      "c1.s3Desc": "Continuous memory and RAG; MCP, REST API, and SQL connectors.",
      "c1.s4Stage": "Governance",
      "c1.s4Title": "Human approval",
      "c1.s4Desc":
        "Draft preview before external delivery; hard-coded rules; output verification.",
      "c1.s5Stage": "24/7 Operations",
      "c1.s5Title": "Durable delivery",
      "c1.s5Desc":
        "Retries and delivery proof; automated watchdog, reconnection, and VPS alerts.",
      "c1.obsLabel":
        "Observability layer and unified panel (manager view):",
      "c1.obsText":
        "single cross-channel action log | pending tasks queue | uptime and error metrics | approval audit trail",
      "c1.d1":
        "<strong>Critical rules enforced in code</strong>, not just prompts: recipient checks, deduplication, and approval gates run deterministically to prevent AI interpretation errors.",
      "c1.d2":
        "<strong>Heavy workload isolation</strong>: long-running jobs execute in a separate queue so priority responses are never blocked.",
      "c1.d3":
        "<strong>Full traceability</strong>: every shared change is logged in a central action journal, preserving identical context across channels.",
      "c1.o1":
        "<strong>Continuous 24/7 availability</strong>: stable Linux VPS operation with periodic health checks, outage detection, and automated recovery.",
      "c1.o2":
        "<strong>Zero unverified external actions</strong>: sensitive outputs require preview and human approval before reaching external recipients.",
      "c1.o3":
        "Concrete foundation to align <strong>requirements, timelines, risks, and acceptance criteria</strong> with engineering teams.",

      "c2.badge": "Case study 02 | Efficiency & privacy",
      "c2.title":
        "Hybrid LLM-Agnostic Architecture and API Cost Control",
      "c2.problem":
        "relying on a single AI vendor creates unpredictable API spend, quota bottlenecks, external downtime risks, and unnecessary exposure of sensitive data.",
      "c2.diagramTitle":
        "Routing model by complexity, cost, and data privacy",
      "c2.inKicker": "Intake and control",
      "c2.inTitle": "Demand & Router",
      "c2.inDesc":
        "Each request is classified by complexity, volume, and data sensitivity. An agnostic layer decouples workflows from LLMs with quota monitoring and automatic failover.",
      "c2.t1Title": "Tier 1 | No AI",
      "c2.t1Badge": "Zero token cost",
      "c2.t1Desc":
        "Deterministic routines and fixed scripts: validations, webhooks, data collection, calendar alerts, status checks, and direct integrations.",
      "c2.t2Title": "Tier 2 | Local models (private VPS)",
      "c2.t2Badge": "Maximum privacy",
      "c2.t2Desc":
        "Open-source models via Ollama (DeepSeek, Qwen, Mistral, and Gemma) for triage, classification, summaries, and sensitive records.",
      "c2.t3Title": "Tier 3 | Multi-provider cloud LLMs",
      "c2.t3Badge": "Deep reasoning",
      "c2.t3Desc":
        "Claude, OpenAI, and Gemini reserved for planning, strategic analysis, executive synthesis, and multi-connector reasoning.",
      "c2.outKicker": "Operational outcome",
      "c2.outTitle": "Governance & ROI",
      "c2.outDesc":
        "Real cost tracking per workflow and continuous failover: seamless engine switching when a provider hits rate limits or instability.",
      "c2.d1":
        "<strong>Zero vendor lock-in</strong>: rules, memory, and connectors live in standardized files and APIs, allowing provider swaps without rebuilding the workflow.",
      "c2.d2":
        "<strong>Cost discipline by layer (OpEx)</strong>: anything solvable with a deterministic script never spends AI tokens; frontier models run only where ROI is clear.",
      "c2.d3":
        "<strong>Explicit privacy boundary</strong>: clear separation between cloud-safe payloads and sensitive information processed locally.",
      "c2.o1":
        "<strong>Budget predictability</strong>: measured consumption per workflow prevents surprise API bills at corporate scale.",
      "c2.o2":
        "<strong>Operational resilience (failover)</strong>: routing preserves continuity whenever a vendor faces quota limits or outages.",
      "c2.o3":
        "Decision-ready matrix of <strong>cost, latency, and quality</strong> to negotiate scope with vendors and <strong>C-level stakeholders</strong>.",

      "exp.kicker": "Professional experience",
      "exp.title": "10+ years connecting strategy, operations, and delivery",
      "exp.e1Date": "Mar 2023 to Oct 2026",
      "exp.e1Sub": "Marketing and BI Solutions",
      "exp.e1Role": "Operations and Project Management Coordinator",
      "exp.e1Desc":
        "Led integrated Technology, AI, Data, and Marketing operations across B2B and B2C environments. Delivered a proprietary omnichannel AI platform (-90% wait times, -60% churn), unified 22 systems and 29 workflows via REST APIs and MCP (+50% delivery speed), operationalized production automations (-50% OpEx, -67% custom CRM demand, 80% automated executive reporting), and managed 15-person cross-functional agile squads (-70% manual tasks).",
      "exp.e2Date": "Nov 2020 to Jan 2023",
      "exp.e2Sub": "Marketing Agency",
      "exp.e2Role": "Operations and Project Coordinator",
      "exp.e2Desc":
        "Managed corporate project portfolios and client accounts with up to BRL 12M in annual revenue. Implemented PMO, Scrum, and Kanban aligned with quarterly OKRs (+38% execution efficiency, -27% bottlenecks) and C-level governance (NPS 92 and -35% churn).",
      "exp.e3Date": "Mar 2016 to Aug 2020",
      "exp.e3Sub": "Marketing Agency",
      "exp.e3Role": "Project Coordinator and Digital Marketing Lead",
      "exp.e3Desc":
        "Coordinated cross-functional teams across digital marketing and web development projects from briefing through QA and launch (+55% team productivity) and built financial feasibility analyses supporting 30% annual agency revenue growth.",

      "skills.kicker": "Competencies and education",
      "skills.title":
        "Management rigor with technical fluency to align business and engineering",
      "skills.g1Title": "Management & transformation",
      "skills.g1i1": "End-to-end (E2E) project lifecycle",
      "skills.g1i2": "PMO and portfolio governance",
      "skills.g1i3": "Agile frameworks (Scrum and Kanban)",
      "skills.g1i4": "Scope, roadmap, backlog, risk, and PoCs",
      "skills.g1i5": "C-level stakeholders, OKRs, and KPIs",
      "skills.g2Title": "AI & AI Operations (AI Ops)",
      "skills.g2i1": "AI project management and process automation",
      "skills.g2i2": "Multi-agent systems (Agent Harness)",
      "skills.g2i3": "LLM-agnostic stack: Claude, OpenAI, Gemini, Ollama",
      "skills.g2i4": "RAG, MCP, and prompt engineering",
      "skills.g2i5": "API cost control and governance",
      "skills.g3Title": "Data, BI & integrations",
      "skills.g3i1":
        "Business Intelligence (Looker Studio, GA4, Zoho Analytics)",
      "skills.g3i2": "REST APIs and webhooks",
      "skills.g3i3": "Relational databases (SQL, functional knowledge)",
      "skills.g3i4": "Linux VPS environments",
      "skills.g4Title": "Management & operations tools",
      "skills.g4i1": "Zoho Projects, ClickUp, and Trello",
      "skills.g4i2": "Zoho CRM and Salesforce",
      "skills.g4i3": "GitHub and Gitea (version control and delivery governance)",

      "edu.title": "Education",
      "edu.e1": "MBA in Management: Leadership and Innovation",
      "edu.e2": "MBA in Project Management",
      "edu.e3":
        "Postgraduate Certificate in Neuroeconomics and Consumer Neuroscience",
      "edu.e3Inst": "Brazilian Institute of Neuromarketing | 2021",
      "edu.e4": "Bachelor's Degree in Marketing and Advertising",

      "courses.title": "Certifications and continuing education",
      "courses.c1": "Automation and AI School",
      "courses.c2": "Advanced Data Analysis and Analytical Thinking",
      "courses.c3": "Leadership and Customer Experience",
      "courses.c4":
        "Branding (The Impact of Branding, Brand Insider, Branding and Data)",

      "langs.title": "Languages",
      "langs.pt": "Portuguese",
      "langs.ptLevel": "Native",
      "langs.en": "English",
      "langs.enLevel":
        "Intermediate (Advanced Reading and Writing; Developing Speaking Fluency)",
      "langs.es": "Spanish",
      "langs.esLevel":
        "Intermediate (Proficient Reading, Writing, and Listening; Developing Speaking Fluency)",

      "contact.kicker": "Contact",
      "contact.title":
        "Let's discuss AI projects, operations, and digital transformation",
      "contact.lead":
        "Open to AI Project Manager, AI Operations (AI Ops), Process Automation, Digital Transformation, PMO, and Business Intelligence (BI) roles.",
      "contact.emailLabel": "Email",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.pdfLabel": "PDF Version",
      "contact.pdfLink": "Download / View PDF Portfolio",
      "contact.locLabel": "Location",
      "contact.locValue": "São Paulo, Brazil",
      "footer.note": "AI Project Management and Operations Portfolio"
    }
  };

  let currentLang = "pt";

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.pt;
    currentLang = lang === "en" ? "en" : "pt";

    document.documentElement.lang = currentLang === "en" ? "en" : "pt-BR";
    document.title = dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.metaDesc);
    }

    document.querySelectorAll("[data-pdf-link]").forEach(function (el) {
      el.setAttribute("href", currentLang === "en" ? "portfolio-ia-en.pdf" : "portfolio-ia-pt.pdf");
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      window.localStorage.setItem("portfolio-lang", currentLang);
    } catch (e) {
      // Ignore storage errors in private mode
    }
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "en" || paramLang === "pt") {
      return paramLang;
    }
    try {
      const saved = window.localStorage.getItem("portfolio-lang");
      if (saved === "en" || saved === "pt") {
        return saved;
      }
    } catch (e) {
      // Ignore storage errors
    }
    return "pt";
  }

  // Seletor de idioma
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  });

  // Filtro de projetos
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      projectCards.forEach(function (card) {
        const cat = card.getAttribute("data-category");
        card.hidden = filter !== "all" && cat !== filter;
      });
    });
  });

  // Menu mobile
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Botão copiar e-mail
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const text = copyBtn.getAttribute("data-copy");
      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        const dict = translations[currentLang];
        copyBtn.textContent = dict["contact.copied"];
        window.setTimeout(function () {
          copyBtn.textContent = dict["contact.copy"];
        }, 1800);
      });
    });
  }

  applyLanguage(detectInitialLang());
})();
