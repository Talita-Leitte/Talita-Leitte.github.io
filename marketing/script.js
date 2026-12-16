(function () {
  "use strict";

  const translations = {
    pt: {
      pageTitle: "Talita Leite Silva | Portfólio de Projetos de Comunicação, Marketing Digital e Martech",
      metaDesc:
        "Mais de 10 anos liderando projetos de comunicação, marketing digital, Martech, CRM, automação de WhatsApp, BI e IA aplicada com foco em governança, orçamento e ROI.",
      skip: "Ir para o conteúdo principal",
      "nav.projects": "Projetos",
      "nav.experience": "Trajetória",
      "nav.skills": "Competências",
      "nav.contact": "Contato",
      "hero.eyebrow": "Portfólio Executivo de Projetos",
      "hero.role": "Coordenadora de Projetos | Comunicação, Marketing Digital e Martech",
      "hero.subtitle":
        "Planejamento Tático-Operacional | Governança e Orçamento | CRM, WhatsApp e Automação | BI e IA Aplicada",
      "hero.lead":
        "Mais de 10 anos coordenando projetos de ponta a ponta na interseção entre gestão (planos de trabalho, cronogramas, execução orçamentária, gestão de riscos e governança), comunicação estratégica, marketing digital e tecnologias para marketing (Martech). Experiência comprovada na liderança de squads multidisciplinares, implantação de CRM e jornadas automatizadas em WhatsApp Business, integração de 22 sistemas, Business Intelligence e IA aplicada para escalar conversão, retenção e eficiência operacional.",
      "hero.ctaProjects": "Ver projetos",
      "hero.ctaPdf": "Baixar / Ver Portfólio em PDF",
      "hero.ctaLinkedin": "LinkedIn",
      "hero.asideLabel": "Atuação executiva",
      "hero.asideTitle": "Projetos de Marketing e Martech",
      "hero.location": "São Paulo, Brasil",
      "hero.asideK1": "Experiência",
      "hero.asideV1": "10+ anos em Coordenação de Projetos, Comunicação Digital, Martech, CRM, BI e IA",
      "hero.asideK2": "Frentes principais",
      "hero.asideV2": "Planos de Trabalho, Orçamento, Riscos, Jornada Omnichannel, WhatsApp, CRM e Dados",
      "hero.asideK3": "Formação recente",
      "hero.asideV3": "MBA FGV (2025), Pós-graduação em Big Data e Marketing Intelligence (PUC-PR, 2024) e MBA FIA (2023)",
      "metrics.m1": "em faturamento anual e +40,9% em contratos com eficiência de funil",
      "metrics.m2": "no tempo de espera e -60% no churn com jornadas em WhatsApp e CRM",
      "metrics.m3": "em despesas operacionais (OpEx) integrando 22 sistemas e 80% de BI",
      "metrics.m4": "em leads qualificados com redução de 28% no custo por lead (CPL)",
      "projects.kicker": "Portfólio de projetos",
      "projects.title": "Projetos de comunicação, marketing digital e Martech com resultado mensurável",
      "projects.desc":
        "Iniciativas conduzidas de ponta a ponta com método de gestão de projetos (escopo, cronograma, execução orçamentária, gestão de riscos e governança), integrando estratégias digitais, automação de relacionamento, dados e tecnologias para marketing.",
      "projects.filterAll": "Todos (5)",
      "projects.filterMartech": "Martech, CRM e BI",
      "projects.filterGrowth": "Jornada e Performance",
      "projects.filterPmo": "Governança e Portfólio",
      "labels.objective": "Objetivo do projeto",
      "labels.role": "Atuação na coordenação do projeto",
      "labels.results": "Resultados medidos",
      "p1.meta": "H8 Brasil | Coordenadora de Projetos, Operações e Marketing Digital | 2023 a 2026",
      "p1.title": "Projeto de Implantação de CRM e Jornadas Automatizadas em WhatsApp Business",
      "p1.badge": "Martech, CRM e Automação",
      "p1.obj":
        "Estruturar e implantar uma operação omnichannel integrada para eliminar barreiras na jornada do usuário, acelerar respostas e sustentar réguas automatizadas de relacionamento e retenção com rastreabilidade.",
      "p1.bullets": [
        "Condução ponta a ponta (<strong>E2E</strong>) do <strong>plano de trabalho</strong>, <strong>escopo</strong>, <strong>cronograma</strong>, <strong>cumprimento de prazos</strong>, <strong>gestão de riscos e mudanças</strong>, <strong>homologação funcional (UAT)</strong> e <strong>Go-Live</strong>.",
        "Supervisão técnica de <strong>squad multidisciplinar de 15 profissionais</strong> (comunicação, implantação e tecnologia) na integração entre <strong>WhatsApp Business</strong>, web, <strong>Zoho CRM</strong> e ERPs.",
        "Estruturação de <strong>segmentação de bases</strong>, <strong>campanhas de disparo em massa</strong>, gatilhos comportamentais e <strong>fluxos automatizados</strong> com controle de <strong>SLA</strong> e rastreabilidade.",
        "Monitoramento contínuo de barreiras na jornada e <strong>indicadores de desempenho</strong> para ampliar retenção, <strong>LTV</strong> e reduzir perda de clientes."
      ],
      "p1.r1": "redução no tempo de espera no atendimento",
      "p1.r2": "redução no churn de clientes",
      "p1.note":
        "Entrega adicional: redução de 67% na demanda por desenvolvimentos customizados de CRM com governança centralizada dos fluxos.",
      "p1.tags": [
        "Coordenação de Projetos E2E",
        "WhatsApp Business",
        "CRM e Réguas",
        "Disparos em Massa",
        "Fluxos Automatizados",
        "Martech"
      ],
      "p2.meta": "H8 Brasil | Coordenadora de Projetos, Operações e Marketing Digital | 2023 a 2026",
      "p2.title": "Projeto de Reestruturação Omnichannel, Execução Orçamentária e Eficiência de Funil",
      "p2.badge": "Jornada e Performance",
      "p2.obj":
        "Reorganizar a alocação de orçamento entre canais pagos e orgânicos e modelar a jornada completa de aquisição e conversão para ampliar faturamento e contratos fechados com maior retorno sobre investimento (ROAS).",
      "p2.bullets": [
        "Elaboração do <strong>planejamento tático-operacional</strong> anual, <strong>planos de trabalho</strong>, <strong>escopo</strong>, <strong>cronograma</strong>, metas de funil (<strong>MQL e SQL</strong>) e <strong>execução orçamentária (budget)</strong> integrada entre marketing, vendas e operações.",
        "Coordenação de análises omnichannel envolvendo <strong>Google Ads</strong>, <strong>Meta Ads</strong>, tráfego orgânico, indicações e mídia offline com <strong>gestão de riscos de verba</strong> para maximização de <strong>ROI, ROAS, CAC, CPR e CPL</strong>.",
        "Modelagem comportamental da jornada e <strong>alocação estratégica de recursos</strong> com priorização geográfica para aumentar qualificação de tráfego e taxa de conversão.",
        "Condução de <strong>governança por OKRs e KPIs</strong>, ciclos comparativos de performance e <strong>status reports executivos</strong> para tomada de decisão junto às lideranças."
      ],
      "p2.r1": "crescimento no faturamento anual",
      "p2.r2": "evolução nos contratos fechados com menor volume de leads",
      "p2.r3": "crescimento a partir da modelagem da jornada",
      "p2.r4": "de expansão com priorização geográfica de recursos",
      "p2.tags": [
        "Planejamento Tático-Operacional",
        "Execução Orçamentária",
        "Google Ads e Meta Ads",
        "Eficiência de Funil (MQL e SQL)",
        "ROI, ROAS, CAC, CPR e CPL",
        "Marketing Analytics"
      ],
      "p3.meta": "H8 Brasil | Coordenadora de Projetos, Operações e Marketing Digital | 2023 a 2026",
      "p3.title": "Projeto de Governança de Marketing Intelligence, BI e Integração de Operações",
      "p3.badge": "Martech, Dados e BI",
      "p3.obj":
        "Eliminar silos de informação entre marketing, comercial e tecnologia, unificando dados de campanhas, CRM e operações em um painel central de BI para antecipar riscos e reduzir custos operacionais.",
      "p3.bullets": [
        "Coordenação de <strong>squad multidisciplinar de 15 profissionais</strong> (comunicação, marketing, dados e tecnologia) em <strong>gestão híbrida (governança PMBOK, ciclos Scrum, fluxo Kanban e OKRs)</strong> com gestão de roadmap, backlog, cronogramas e KPIs.",
        "Integração de <strong>22 sistemas e 29 processos</strong> via <strong>APIs REST</strong>, <strong>webhooks</strong> e servidores <strong>MCP</strong>, conectando ferramentas de mídia, mensageria e gestão.",
        "Estruturação de <strong>governança de PMO</strong> e painéis de <strong>indicadores de desempenho, SLA e BI</strong> para <strong>gestão e antecipação de riscos</strong>, redução de <strong>Lead Time</strong> e articulação com áreas internas, parceiros e fornecedores.",
        "Aplicação de <strong>automação e IA</strong> em produção para eliminar rotinas manuais de consolidação de relatórios."
      ],
      "p3.r1": "sistemas e processos integrados em painel único",
      "p3.r2": "dos relatórios gerenciais e de performance automatizados",
      "p3.r3": "aumento na velocidade de entrega dos projetos",
      "p3.r4": "redução nas despesas operacionais (OpEx)",
      "p3.note": "Impacto adicional: redução de 70% em tarefas manuais repetitivas na rotina dos squads.",
      "p3.tags": [
        "Marketing Intelligence",
        "Business Intelligence (BI)",
        "APIs REST e Webhooks",
        "Gestão de Riscos",
        "IA Aplicada e AI Ops",
        "Squads Multidisciplinares"
      ],
      "p4.meta": "Eu Faço Seu Marketing | Coordenadora de Projetos e Marketing | 2020 a 2023",
      "p4.title": "Governança de Portfólio de Projetos de Comunicação e Marketing (OKRs e Ágil)",
      "p4.badge": "Governança e Portfólio",
      "p4.obj":
        "Dar previsibilidade, governança e rigor analítico a um portfólio de contas B2B e B2C com mais de R$ 12 milhões anuais em receita, reduzindo gargalos operacionais e sustentando crescimento de margem e retenção.",
      "p4.bullets": [
        "Condução de <strong>governança de PMO</strong>, <strong>planos de trabalho</strong>, escopo, cronogramas, <strong>cumprimento de prazos</strong>, <strong>alocação de recursos</strong>, <strong>gestão de riscos</strong> e <strong>execução orçamentária</strong> para contas de mídia paga, conteúdo e performance.",
        "Implantação de rotinas trimestrais por <strong>OKRs e KPIs</strong> com <strong>Scrum e Kanban</strong>, controle de <strong>SLA</strong> e supervisão técnica de squads de 7 a 10 profissionais.",
        "Realização de análises de mercado, concorrência e rentabilidade para orientar decisões de expansão e mix de canais.",
        "Condução de reuniões de acompanhamento, <strong>status reports</strong> e governança entre áreas internas, parceiros, fornecedores e diretoria."
      ],
      "p4.r1": "ganho de eficiência na execução das entregas",
      "p4.r2": "satisfação de clientes com redução de 35% no churn",
      "p4.r3": "avanço em share em segmentos-chave",
      "p4.r4": "aumento no lucro operacional e -27% em gargalos",
      "p4.tags": [
        "Governança de Portfólio",
        "Planos de Trabalho",
        "Scrum e Kanban",
        "OKRs e KPIs",
        "Fornecedores e Parceiros",
        "NPS e Retenção"
      ],
      "p5.meta": "Med Prime | Coordenadora de Projetos e Marketing Digital | 2016 a 2020",
      "p5.title": "Coordenação de Projetos de Aquisição Digital, Conteúdo e Implantação Web",
      "p5.badge": "Projetos Digitais e Aquisição",
      "p5.obj":
        "Estruturar o ciclo completo de projetos digitais (aquisição, inbound marketing e implantação web) com previsibilidade de entrega, redução do custo por lead e expansão sustentável de receita.",
      "p5.bullets": [
        "Coordenação de equipe de 10 profissionais na entrega ponta a ponta (<strong>E2E</strong>) de projetos de <strong>comunicação digital e implantação web</strong> com <strong>métodos ágeis e preditivos</strong> (briefing, definição de escopo, alocação de recursos, cronograma, gestão de riscos, <strong>homologação UAT e Go-Live</strong>).",
        "Liderança de projetos de <strong>aquisição e qualificação de leads (MQL e SQL)</strong>, mídia paga e <strong>inbound marketing</strong> para contas B2B e B2C, com foco em <strong>CAC, CPL, CPR e ROI</strong>.",
        "Consolidação de <strong>relatórios executivos e status reports</strong> com dados financeiros, operacionais e de marketing para <strong>gestão de orçamento (budget)</strong>, viabilidade e ROI."
      ],
      "p5.r1": "crescimento médio em leads qualificados",
      "p5.r2": "redução no custo por lead (CPL)",
      "p5.r3": "aumento na produtividade da equipe e +37% ao ano em KPIs",
      "p5.r4": "crescimento no faturamento anual e +24% em margem",
      "p5.tags": [
        "Ciclo de Vida de Projetos",
        "Implantação Web",
        "Inbound e Mídia Paga",
        "Redução de CPL",
        "Controle Orçamentário",
        "Homologação e Go-Live"
      ],
      "exp.kicker": "Trajetória profissional",
      "exp.title": "Mais de 10 anos unindo coordenação de projetos, comunicação digital e Martech",
      "exp.e1period": "03/2023 a 10/2026",
      "exp.e1sector": "Inteligência em Negócios | Soluções de Marketing e BI",
      "exp.e1role": "Coordenadora de Projetos, Operações e Marketing Digital",
      "exp.e1desc":
        "Planejamento tático-operacional e execução orçamentária de squad multidisciplinar de 15 profissionais, implantação omnichannel em WhatsApp Business e Zoho CRM (-90% espera, -60% churn), integração de 22 sistemas em BI (-50% OpEx, 80% relatórios automatizados) e eficiência de funil (+51,5% faturamento anual).",
      "exp.e2period": "11/2020 a 01/2023",
      "exp.e2sector": "Agência de Marketing",
      "exp.e2role": "Coordenadora de Projetos e Marketing",
      "exp.e2desc":
        "Gestão de portfólio de projetos e contas B2B e B2C com mais de R$ 12 milhões/ano em receita, implantação de OKRs, Scrum e Kanban (+38% eficiência, -27% gargalos), governança com parceiros e diretoria (NPS 92, -35% churn) e expansão comercial (+45% share, +28% lucro operacional).",
      "exp.e3period": "03/2016 a 08/2020",
      "exp.e3sector": "Agência de Marketing",
      "exp.e3role": "Coordenadora de Projetos e Marketing Digital",
      "exp.e3desc":
        "Coordenação de projetos de aquisição, inbound marketing e implantação web do briefing ao lançamento (+55% produtividade, +42% leads qualificados, -28% CPL) e controle orçamentário apoiando +30% de crescimento na receita anual e +24% em margem.",
      "skills.kicker": "Competências e formação",
      "skills.title": "Rigor de gestão de projetos com domínio prático de comunicação, Martech e IA",
      "skills.c1Title": "Gestão e Coordenação de Projetos",
      "skills.c1List": [
        "Planejamento tático-operacional, planos de trabalho, escopo, roadmap, backlog e cronogramas",
        "Gestão híbrida (Ágil, Scrum, Kanban, Preditivo e PMBOK), PMO, OKRs e KPIs",
        "Execução orçamentária (budget), cumprimento de prazos, SLA, Lead Time e gestão de riscos",
        "Gestão de mudanças, homologação (UAT), Go-Live e supervisão técnica de equipes",
        "Articulação com áreas internas, parceiros e fornecedores"
      ],
      "skills.c2Title": "Comunicação e Marketing Digital",
      "skills.c2List": [
        "Mídia paga (Meta Ads e Google Ads) e estratégias orgânicas",
        "Jornada completa do usuário (atração, conversão, engajamento, permanência e conclusão)",
        "SEO, Inbound Marketing, Branding e gestão de conteúdo",
        "Testes A/B, otimização de funil (MQL e SQL), CAC, LTV, ROI, ROAS, CPR e CPL"
      ],
      "skills.c3Title": "Martech, CRM e Automação",
      "skills.c3List": [
        "WhatsApp Business, WhatsApp Cloud API, Zenvia, Manychat e Typebot",
        "Campanhas de disparo em massa, segmentação de bases e réguas",
        "Zoho CRM, Hubspot, RD Station, Salesforce, Kommo e Leadster",
        "N8n, Make, Zapier, Evolution API, APIs REST e webhooks"
      ],
      "skills.c4Title": "Dados, BI e IA Aplicada (AI Ops)",
      "skills.c4List": [
        "GA4, Google Tag Manager (GTM), Search Console e Pixel da Meta",
        "Looker Studio, Zoho Analytics, ClickUp, Monday e Trello",
        "Projetos de IA, automação de processos e IA Generativa",
        "Sistemas multiagentes, LLMs (Claude, OpenAI, Gemini, Ollama), RAG, MCP e gestão de custos de API"
      ],
      "edu.title": "Formação acadêmica",
      "edu.items": [
        "<strong>MBA em Gestão: Liderança e Inovação</strong><span>FGV (Fundação Getulio Vargas) | 2025</span>",
        "<strong>Pós-graduação em Big Data e Marketing Intelligence</strong><span>PUC-PR | 2024</span>",
        "<strong>MBA em Gestão de Projetos</strong><span>FIA Business School | 2023</span>",
        "<strong>Pós-graduação em Neuroeconomia e Neurociência do Consumidor</strong><span>Instituto Brasileiro de Neuromarketing | 2021</span>",
        "<strong>Bacharelado em Marketing e Propaganda</strong><span>Universidade do Grande ABC | 2011</span>"
      ],
      "courses.title": "Cursos e certificações",
      "courses.items": [
        "<strong>Mentoria em Marketing Analytics e Growth</strong><span>Market Masters</span>",
        "<strong>Branding (Impacto do Branding, Brand Insider, Branding e Dados)</strong><span>Ana Couto</span>",
        "<strong>Liderança e Customer Experience</strong><span>Escola Conquer</span>",
        "<strong>Escola de Automação e IA</strong><span>Thales Laray</span>",
        "<strong>Tráfego Pago | SEO, Inbound e Funil</strong><span>Tiago Tessmann, Rock Content e Marketing Com Digital</span>"
      ],
      "lang.title": "Idiomas",
      "lang.items": [
        "<strong>Português</strong><span>Nativo</span>",
        "<strong>Inglês</strong><span>Intermediário (leitura e escrita avançadas; conversação em desenvolvimento)</span>",
        "<strong>Espanhol</strong><span>Intermediário (leitura, escrita e compreensão auditiva; conversação em desenvolvimento)</span>"
      ],
      "contact.kicker": "Contato",
      "contact.desc":
        "Disponível para posições de Coordenação e Gestão de Projetos em empresas e agências de marketing e publicidade, liderando planejamento, operações, campanhas, contas, branding, performance, dados e tecnologias aplicadas ao crescimento.",
      "contact.emailLabel": "E-mail",
      "contact.phoneLabel": "Telefone",
      "contact.copy": "Copiar",
      "contact.copied": "Copiado",
      "contact.pdfLabel": "Versão em PDF",
      "contact.pdfLink": "Baixar / Ver Portfólio em PDF",
      "contact.locLabel": "Localização",
      "contact.locValue": "São Paulo, Brasil",
      "footer.right": "Portfólio de Projetos de Comunicação, Marketing Digital e Martech"
    },
    en: {
      pageTitle: "Talita Leite Silva | Communication, Digital Marketing and Martech Project Portfolio",
      metaDesc:
        "Over 10 years leading communication, digital marketing, Martech, CRM, WhatsApp automation, BI, and applied AI projects focused on governance, budget, and ROI.",
      skip: "Skip to main content",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "hero.eyebrow": "Executive Project Portfolio",
      "hero.role": "Project Manager | Communication, Digital Marketing and Martech",
      "hero.subtitle":
        "Tactical-Operational Planning | Governance and Budget | CRM, WhatsApp and Automation | BI and Applied AI",
      "hero.lead":
        "Over 10 years leading end-to-end projects at the intersection of project management (work plans, schedules, budget execution, risk management, and governance), strategic communication, digital marketing, and marketing technologies (Martech). Proven track record leading cross-functional squads, rolling out CRM and automated WhatsApp Business journeys, integrating 22 systems, and applying BI and AI to scale conversion, retention, and operational efficiency.",
      "hero.ctaProjects": "View projects",
      "hero.ctaPdf": "Download / View PDF Portfolio",
      "hero.ctaLinkedin": "LinkedIn",
      "hero.asideLabel": "Executive focus",
      "hero.asideTitle": "Marketing and Martech Projects",
      "hero.location": "São Paulo, Brazil",
      "hero.asideK1": "Experience",
      "hero.asideV1": "10+ years in Project Coordination, Digital Communication, Martech, CRM, BI, and AI",
      "hero.asideK2": "Core pillars",
      "hero.asideV2": "Work Plans, Budget, Risks, Omnichannel Journeys, WhatsApp, CRM, and Data",
      "hero.asideK3": "Recent education",
      "hero.asideV3": "MBA FGV (2025), Postgrad Big Data and Marketing Intelligence PUC-PR (2024), MBA FIA (2023)",
      "metrics.m1": "annual revenue growth and +40.9% closed contracts through funnel efficiency",
      "metrics.m2": "wait time reduction and -60% churn via WhatsApp and CRM journeys",
      "metrics.m3": "OpEx reduction integrating 22 systems and automating 80% of BI reports",
      "metrics.m4": "qualified leads growth with 28% lower cost per lead (CPL)",
      "projects.kicker": "Project portfolio",
      "projects.title": "Communication, digital marketing, and Martech projects with measurable impact",
      "projects.desc":
        "End-to-end initiatives delivered with structured project management (scope, schedule, budget execution, risk management, and governance), connecting digital strategy, relationship automation, analytics, and marketing technologies.",
      "projects.filterAll": "All (5)",
      "projects.filterMartech": "Martech, CRM and BI",
      "projects.filterGrowth": "Journey and Performance",
      "projects.filterPmo": "Governance and Portfolio",
      "labels.objective": "Project objective",
      "labels.role": "Project coordination role",
      "labels.results": "Measured results",
      "p1.meta": "H8 Brasil | Project, Operations and Digital Marketing Coordinator | 2023 to 2026",
      "p1.title": "CRM Rollout and Automated WhatsApp Business Journeys Project",
      "p1.badge": "Martech, CRM and Automation",
      "p1.obj":
        "Structure and deploy an integrated omnichannel operation to remove friction across the user journey, accelerate response times, and sustain traceable automated relationship and retention flows.",
      "p1.bullets": [
        "End-to-end (<strong>E2E</strong>) ownership of <strong>work plan</strong>, <strong>scope</strong>, <strong>schedule</strong>, <strong>on-time delivery</strong>, <strong>risk and change management</strong>, <strong>functional UAT</strong>, and <strong>Go-Live</strong>.",
        "Technical supervision of a <strong>15-person multidisciplinary squad</strong> (communication, rollout, and tech) integrating <strong>WhatsApp Business</strong>, web, <strong>Zoho CRM</strong>, and ERPs.",
        "Design of <strong>audience segmentation</strong>, <strong>mass messaging campaigns</strong>, behavioral triggers, and <strong>automated workflows</strong> with <strong>SLA</strong> tracking and full traceability.",
        "Continuous monitoring of journey barriers and <strong>performance KPIs</strong> to expand retention, increase <strong>LTV</strong>, and reduce churn."
      ],
      "p1.r1": "reduction in customer response wait time",
      "p1.r2": "reduction in customer churn",
      "p1.note":
        "Additional outcome: 67% reduction in custom CRM development demand through centralized workflow governance.",
      "p1.tags": [
        "End-to-End Project Management",
        "WhatsApp Business",
        "CRM and Lifecycle",
        "Mass Campaigns",
        "Automated Workflows",
        "Martech"
      ],
      "p2.meta": "H8 Brasil | Project, Operations and Digital Marketing Coordinator | 2023 to 2026",
      "p2.title": "Omnichannel Restructuring, Budget Execution, and Funnel Efficiency Project",
      "p2.badge": "Journey and Performance",
      "p2.obj":
        "Reallocate budget across paid and organic channels and model the end-to-end acquisition and conversion journey to expand annual revenue and closed contracts with stronger return on ad spend (ROAS).",
      "p2.bullets": [
        "Annual <strong>tactical-operational planning</strong>, <strong>work plans</strong>, <strong>scope</strong>, <strong>schedule</strong>, funnel targets (<strong>MQL and SQL</strong>), and integrated <strong>budget execution</strong> across marketing, sales, and operations.",
        "Coordination of omnichannel performance analyses across <strong>Google Ads</strong>, <strong>Meta Ads</strong>, organic traffic, referrals, and offline media with <strong>budget risk management</strong> to maximize <strong>ROI, ROAS, CAC, CPR, and CPL</strong>.",
        "Behavioral journey modeling and <strong>strategic resource allocation</strong> with geographic prioritization to elevate traffic qualification and conversion rates.",
        "<strong>OKR and KPI governance</strong>, comparative performance cycles, and <strong>executive status reports</strong> supporting leadership decision-making."
      ],
      "p2.r1": "annual revenue growth",
      "p2.r2": "growth in closed contracts with lower lead volume",
      "p2.r3": "growth driven by behavioral journey modeling",
      "p2.r4": "expansion via geographic resource prioritization",
      "p2.tags": [
        "Tactical-Operational Planning",
        "Budget Execution",
        "Google Ads and Meta Ads",
        "Funnel Efficiency (MQL and SQL)",
        "ROI, ROAS, CAC, CPR and CPL",
        "Marketing Analytics"
      ],
      "p3.meta": "H8 Brasil | Project, Operations and Digital Marketing Coordinator | 2023 to 2026",
      "p3.title": "Marketing Intelligence Governance, BI, and Operations Integration Project",
      "p3.badge": "Martech, Data and BI",
      "p3.obj":
        "Eliminate information silos across marketing, sales, and technology by unifying campaign, CRM, and operational data in a central BI hub to anticipate risks and reduce operating expenses.",
      "p3.bullets": [
        "Coordination of a <strong>15-person multidisciplinary squad</strong> (communication, marketing, data, and tech) using <strong>hybrid management (PMBOK governance, Scrum cycles, Kanban flow, and OKRs)</strong> for roadmap, backlog, schedules, and KPIs.",
        "Integration of <strong>22 systems and 29 processes</strong> via <strong>REST APIs</strong>, <strong>webhooks</strong>, and <strong>MCP</strong> servers, connecting media, messaging, and management tools.",
        "Design of <strong>PMO governance</strong> and <strong>BI performance and SLA dashboards</strong> for <strong>risk anticipation</strong>, <strong>Lead Time</strong> reduction, and alignment with internal teams, partners, and vendors.",
        "Deployment of <strong>automation and applied AI</strong> in production to eliminate manual reporting routines."
      ],
      "p3.r1": "systems and processes unified in a single hub",
      "p3.r2": "management and performance reports automated",
      "p3.r3": "increase in project delivery speed",
      "p3.r4": "reduction in operating expenses (OpEx)",
      "p3.note": "Additional impact: 70% reduction in repetitive manual tasks across squads.",
      "p3.tags": [
        "Marketing Intelligence",
        "Business Intelligence (BI)",
        "REST APIs and Webhooks",
        "Risk Management",
        "Applied AI and AI Ops",
        "Cross-Functional Squads"
      ],
      "p4.meta": "Eu Faço Seu Marketing | Project and Marketing Coordinator | 2020 to 2023",
      "p4.title": "Communication and Marketing Project Portfolio Governance (OKRs and Agile)",
      "p4.badge": "Governance and Portfolio",
      "p4.obj":
        "Bring predictability, governance, and analytical rigor to a B2B and B2C portfolio exceeding BRL 12M in annual revenue, reducing bottlenecks while growing margin and retention.",
      "p4.bullets": [
        "Management of <strong>PMO governance</strong>, <strong>work plans</strong>, scope, schedules, <strong>on-time delivery</strong>, <strong>resource allocation</strong>, <strong>risk management</strong>, and <strong>budget execution</strong> across paid media, content, and performance accounts.",
        "Rollout of quarterly <strong>OKR and KPI</strong> cadences with <strong>Scrum and Kanban</strong>, <strong>SLA</strong> tracking, and technical supervision of squads of 7 to 10 professionals.",
        "Market, competitive, and profitability analyses to guide expansion decisions and channel mix.",
        "Governance meetings, <strong>status reports</strong>, and alignment across internal teams, partners, vendors, and executive leadership."
      ],
      "p4.r1": "gain in delivery execution efficiency",
      "p4.r2": "client satisfaction with 35% churn reduction",
      "p4.r3": "market share growth in key segments",
      "p4.r4": "operating profit growth and -27% bottlenecks",
      "p4.tags": [
        "Portfolio Governance",
        "Work Plans",
        "Scrum and Kanban",
        "OKRs and KPIs",
        "Vendors and Partners",
        "NPS and Retention"
      ],
      "p5.meta": "Med Prime | Project and Digital Marketing Coordinator | 2016 to 2020",
      "p5.title": "Digital Acquisition, Content, and Web Rollout Project Coordination",
      "p5.badge": "Digital Projects and Acquisition",
      "p5.obj":
        "Structure end-to-end delivery for digital projects (acquisition, inbound marketing, and web rollouts) with delivery predictability, lower cost per lead, and sustainable revenue expansion.",
      "p5.bullets": [
        "Coordination of a 10-person team delivering <strong>digital communication and web rollout projects</strong> end to end (<strong>E2E</strong>) with <strong>agile and predictive methods</strong> (briefing, scope definition, resource allocation, schedule, risk management, <strong>UAT, and Go-Live</strong>).",
        "Leadership of <strong>lead acquisition and qualification (MQL and SQL)</strong>, paid media, and <strong>inbound marketing</strong> projects for B2B and B2C accounts, focused on <strong>CAC, CPL, CPR, and ROI</strong>.",
        "Executive <strong>status reports</strong> consolidating financial, operational, and marketing data for <strong>budget management</strong>, feasibility, and project ROI."
      ],
      "p5.r1": "average growth in qualified leads",
      "p5.r2": "reduction in cost per lead (CPL)",
      "p5.r3": "team productivity gain and +37% annual KPI growth",
      "p5.r4": "annual revenue growth and +24% margin expansion",
      "p5.tags": [
        "Project Lifecycle",
        "Web Rollout",
        "Inbound and Paid Media",
        "CPL Reduction",
        "Budget Control",
        "QA and Go-Live"
      ],
      "exp.kicker": "Career timeline",
      "exp.title": "Over 10 years combining project coordination, digital communication, and Martech",
      "exp.e1period": "03/2023 to 10/2026",
      "exp.e1sector": "Business Intelligence | Marketing and BI Solutions",
      "exp.e1role": "Project, Operations and Digital Marketing Coordinator",
      "exp.e1desc":
        "Tactical-operational planning and budget execution for a 15-person multidisciplinary squad, omnichannel rollout in WhatsApp Business and Zoho CRM (-90% wait time, -60% churn), 22-system BI integration (-50% OpEx, 80% automated reports), and funnel optimization (+51.5% annual revenue).",
      "exp.e2period": "11/2020 to 01/2023",
      "exp.e2sector": "Marketing Agency",
      "exp.e2role": "Project and Marketing Coordinator",
      "exp.e2desc":
        "Portfolio management for B2B and B2C accounts exceeding BRL 12M/year, rollout of OKRs, Scrum, and Kanban (+38% efficiency, -27% bottlenecks), partner and executive governance (92 NPS, -35% churn), and commercial expansion (+45% share, +28% operating profit).",
      "exp.e3period": "03/2016 to 08/2020",
      "exp.e3sector": "Marketing Agency",
      "exp.e3role": "Project and Digital Marketing Coordinator",
      "exp.e3desc":
        "Coordination of acquisition, inbound marketing, and web rollout projects from briefing to Go-Live (+55% productivity, +42% qualified leads, -28% CPL) and budget control supporting +30% annual revenue growth and +24% margin expansion.",
      "skills.kicker": "Skills and Education",
      "skills.title": "Project management rigor with hands-on fluency in communication, Martech, and AI",
      "skills.c1Title": "Project Management and Coordination",
      "skills.c1List": [
        "Tactical-operational planning, work plans, scope, roadmap, backlog, and schedules",
        "Hybrid management (Agile, Scrum, Kanban, Predictive, PMBOK), PMO, OKRs, and KPIs",
        "Budget execution, on-time delivery, SLA, Lead Time, and risk management",
        "Change management, UAT, Go-Live, and technical team supervision",
        "Alignment with internal areas, partners, and vendors"
      ],
      "skills.c2Title": "Communication and Digital Marketing",
      "skills.c2List": [
        "Paid media (Meta Ads and Google Ads) and organic strategies",
        "Full user journey (acquisition, conversion, engagement, retention, and completion)",
        "SEO, Inbound Marketing, Branding, and content management",
        "A/B testing, funnel optimization (MQL and SQL), CAC, LTV, ROI, ROAS, CPR, and CPL"
      ],
      "skills.c3Title": "Martech, CRM and Automation",
      "skills.c3List": [
        "WhatsApp Business, WhatsApp Cloud API, Zenvia, Manychat, and Typebot",
        "Mass messaging campaigns, audience segmentation, and lifecycle flows",
        "Zoho CRM, Hubspot, RD Station, Salesforce, Kommo, and Leadster",
        "N8n, Make, Zapier, Evolution API, REST APIs, and webhooks"
      ],
      "skills.c4Title": "Data, BI and Applied AI (AI Ops)",
      "skills.c4List": [
        "GA4, Google Tag Manager (GTM), Search Console, and Meta Pixel",
        "Looker Studio, Zoho Analytics, ClickUp, Monday, and Trello",
        "AI projects, process automation, and Generative AI",
        "Multi-agent systems, LLMs (Claude, OpenAI, Gemini, Ollama), RAG, MCP, and API cost control"
      ],
      "edu.title": "Education",
      "edu.items": [
        "<strong>MBA in Management: Leadership and Innovation</strong><span>FGV (Fundação Getulio Vargas) | 2025</span>",
        "<strong>Postgraduate Degree in Big Data and Marketing Intelligence</strong><span>PUC-PR | 2024</span>",
        "<strong>MBA in Project Management</strong><span>FIA Business School | 2023</span>",
        "<strong>Postgraduate Degree in Neuroeconomics and Consumer Neuroscience</strong><span>Instituto Brasileiro de Neuromarketing | 2021</span>",
        "<strong>Bachelor's Degree in Marketing and Advertising</strong><span>Universidade do Grande ABC | 2011</span>"
      ],
      "courses.title": "Courses and certifications",
      "courses.items": [
        "<strong>Marketing Analytics and Growth Mentorship</strong><span>Market Masters</span>",
        "<strong>Branding (Impact of Branding, Brand Insider, Branding and Data)</strong><span>Ana Couto</span>",
        "<strong>Leadership and Customer Experience</strong><span>Escola Conquer</span>",
        "<strong>School of Automation and AI</strong><span>Thales Laray</span>",
        "<strong>Paid Traffic | SEO, Inbound and Funnel Optimization</strong><span>Tiago Tessmann, Rock Content, and Marketing Com Digital</span>"
      ],
      "lang.title": "Languages",
      "lang.items": [
        "<strong>Portuguese</strong><span>Native</span>",
        "<strong>English</strong><span>Intermediate (advanced reading and writing; speaking in progress)</span>",
        "<strong>Spanish</strong><span>Intermediate (reading, writing, and listening; speaking in progress)</span>"
      ],
      "contact.kicker": "Contact",
      "contact.desc":
        "Available for Project Coordination and Project Management roles in companies and marketing or advertising agencies, leading planning, operations, campaigns, accounts, branding, performance, data, and growth technologies.",
      "contact.emailLabel": "E-mail",
      "contact.phoneLabel": "Phone",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.pdfLabel": "PDF Version",
      "contact.pdfLink": "Download / View PDF Portfolio",
      "contact.locLabel": "Location",
      "contact.locValue": "São Paulo, Brazil",
      "footer.right": "Communication, Digital Marketing and Martech Project Portfolio"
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
      el.setAttribute("href", currentLang === "en" ? "../portfolio-marketing-en.pdf" : "../portfolio-marketing-pt.pdf");
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-list]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-list");
      const items = dict[key];
      if (Array.isArray(items)) {
        el.innerHTML = items.map(function (item) {
          return "<li>" + item + "</li>";
        }).join("");
      }
    });

    document.querySelectorAll("[data-i18n-tags]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-tags");
      const items = dict[key];
      if (Array.isArray(items)) {
        el.innerHTML = items.map(function (item) {
          return '<span class="chip">' + item + "</span>";
        }).join("");
      }
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const isCurrent = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    try {
      window.localStorage.setItem("portfolio-lang", currentLang);
    } catch (e) {
      // Ignore storage errors
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn && copyBtn.dataset.copiedState !== "1") {
      copyBtn.textContent = dict["contact.copy"];
    }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  });

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      document.querySelectorAll(".project-card").forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
      });
    });
  });

  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const value = copyBtn.getAttribute("data-copy") || "talitaleite.tls@gmail.com";
      const dict = translations[currentLang] || translations.pt;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).catch(function () {});
      }
      copyBtn.dataset.copiedState = "1";
      copyBtn.textContent = dict["contact.copied"];
      window.setTimeout(function () {
        copyBtn.dataset.copiedState = "0";
        const latestDict = translations[currentLang] || translations.pt;
        copyBtn.textContent = latestDict["contact.copy"];
      }, 1800);
    });
  }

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

  applyLanguage(detectInitialLang());
})();
