(function () {
  "use strict";

  const translations = {
    pt: {
      pageTitle: "Talita Leite Silva | Portfólio de Projetos, PMO e Transformação Digital",
      metaDesc:
        "Mais de 10 anos liderando projetos digitais, operações, PMO ágil e híbrido, transformação digital, integração de sistemas, BI e IA aplicada.",
      skip: "Pular para o conteúdo principal",
      "nav.projects": "Projetos",
      "nav.experience": "Trajetória",
      "nav.skills": "Competências",
      "nav.contact": "Contato",
      "hero.eyebrow": "Portfólio Executivo de Projetos",
      "hero.role": "Coordenadora de Projetos e Operações | Project Manager",
      "hero.subtitle":
        "PMO | Transformação Digital | Gestão Ágil e Híbrida | Integração de Sistemas | BI e IA Aplicada",
      "hero.lead":
        "Mais de 10 anos liderando projetos digitais, operações e transformação digital de ponta a ponta. Experiência na estruturação de PMO, governança ágil e híbrida (Scrum, Kanban, OKRs e KPIs) para squads multidisciplinares e liderança executiva (C-level). Entregas recentes com integração de 22 sistemas corporativos via APIs, Business Intelligence (BI), automação de processos, inteligência artificial aplicada e redução de 50% nas despesas operacionais (OpEx).",
      "hero.ctaProjects": "Ver projetos",
      "hero.ctaPdf": "Baixar / Ver Portfólio em PDF",
      "hero.ctaLinkedin": "LinkedIn",
      "hero.asideLabel": "Atuação executiva",
      "hero.asideTitle": "Projetos, PMO e Operações",
      "hero.location": "São Paulo, Brasil",
      "hero.asideK1": "Experiência",
      "hero.asideV1": "10+ anos em Gestão de Projetos, Operações, PMO, BI e Transformação Digital",
      "hero.asideK2": "Frentes principais",
      "hero.asideV2": "PMO, Gestão Híbrida (Scrum, Kanban, PMBOK), Integração de Sistemas, Orçamento e ROI",
      "hero.asideK3": "Formação recente",
      "hero.asideV3": "MBA em Liderança e Inovação (FGV, 2025) e MBA em Gestão de Projetos (FIA, 2023)",
      "metrics.m1": "de redução nas despesas operacionais (OpEx) com automação e integração",
      "metrics.m2": "sistemas corporativos e processos integrados em painel único",
      "metrics.m3": "em portfólio corporativo com contas de até R$ 12 milhões",
      "metrics.m4": "no tempo de espera no atendimento com plataforma omnichannel",
      "projects.kicker": "Portfólio de entregas",
      "projects.title": "Gestão de projetos, operações e tecnologia com resultado mensurável",
      "projects.desc":
        "Iniciativas lideradas de ponta a ponta em ambientes corporativos e laboratório de pesquisa aplicada, conectando governança de portfólio (PMO), orçamento (budget), integração de sistemas e entregas com ROI.",
      "projects.filterAll": "Todos (6)",
      "projects.filterPmo": "PMO e Governança",
      "projects.filterInt": "Transformação e Integração",
      "projects.filterAi": "IA Aplicada e PoCs",
      "labels.objective": "Objetivo",
      "labels.role": "Minha atuação",
      "labels.results": "Resultados",
      "labels.highlights": "Valor para o negócio",
      "p1.meta": "H8 Brasil | Coordenadora de Operações e Gestão de Projetos | 2023 - 2026",
      "p1.title": "Centralização Operacional e Integração de Sistemas via APIs e MCP",
      "p1.badge": "Operações e Integração",
      "p1.obj":
        "Eliminar ferramentas e dados espalhados entre departamentos, reunindo a operação em um painel único com governança, controle de orçamento e informação confiável para acelerar a tomada de decisão.",
      "p1.bullets": [
        "Unificação de ferramentas, dados e fluxos entre áreas em painel centralizado via <strong>APIs REST</strong> e <strong>Model Context Protocol (MCP)</strong>.",
        "Automação de 80% dos relatórios gerenciais em <strong>Business Intelligence (BI)</strong> e estruturação de rotinas automatizadas orientadas a <strong>ROI e controle de orçamento (budget)</strong>.",
        "<strong>Gestão de portfólio</strong>, priorização de <strong>backlog</strong>, cronogramas, <strong>rituais ágeis</strong>, <strong>OKRs e KPIs</strong> de squad multidisciplinar com 15 profissionais de tecnologia, dados e marketing.",
        "Alinhamento contínuo com <strong>diretoria C-level</strong> para acompanhamento de indicadores operacionais, capacidade do time e redução de retrabalho."
      ],
      "p1.r1": "sistemas e processos conectados em painel único",
      "p1.r2": "aumento na velocidade de entrega dos projetos",
      "p1.r3": "redução nas despesas operacionais (OpEx)",
      "p1.r4": "dos relatórios gerenciais automatizados em BI",
      "p1.note":
        "Impacto adicional: redução de 67% na demanda por desenvolvimento customizado de CRM e redução de 70% em tarefas manuais repetitivas.",
      "p1.tags": [
        "Gestão de Projetos E2E",
        "Integração de Sistemas",
        "Business Intelligence (BI)",
        "APIs REST e MCP",
        "Orçamento e OpEx",
        "Squads Ágeis",
        "OKRs e KPIs"
      ],
      "p2.meta": "Eu Faço Seu Marketing | Coordenadora de Operações e Projetos | 2020 - 2023",
      "p2.title": "Implantação de Governança Ágil, PMO e OKRs",
      "p2.badge": "Governança e PMO",
      "p2.obj":
        "Dar previsibilidade, controle financeiro e cadência a um portfólio corporativo com contas de até R$ 12 milhões de faturamento anual, estabelecendo regras claras de priorização, entrega e SLA.",
      "p2.bullets": [
        "Estruturação de <strong>PMO</strong> e padronização do controle de <strong>escopo</strong>, <strong>orçamento (budget)</strong>, cronogramas, <strong>alocação de recursos</strong> e <strong>gestão de riscos</strong>.",
        "Implantação de <strong>gestão híbrida</strong> com frameworks ágeis (<strong>Scrum e Kanban</strong>) orientados por <strong>OKRs trimestrais</strong> e indicadores de desempenho (<strong>KPIs</strong>).",
        "<strong>Governança de portfólio</strong>, monitoramento de <strong>SLAs</strong> e alinhamento executivo contínuo junto a <strong>stakeholders C-level</strong>."
      ],
      "p2.r1": "aumento na eficiência da execução das entregas",
      "p2.r2": "redução nos gargalos operacionais entre áreas",
      "p2.r3": "redução no churn de clientes da carteira",
      "p2.r4": "de NPS consolidado nas contas atendidas",
      "p2.tags": [
        "PMO",
        "Governança de Portfólio",
        "Gestão Híbrida",
        "Scrum e Kanban",
        "OKRs e KPIs",
        "Orçamento (Budget)",
        "Stakeholders C-level"
      ],
      "p3.meta": "H8 Brasil | Coordenadora de Operações e Gestão de Projetos | 2023 - 2026",
      "p3.title": "Migração de Ecossistema de Gestão e Operações (Zoho One para Plataforma Proprietária)",
      "p3.badge": "Transformação Digital",
      "p3.obj":
        "Migrar dados, rotinas administrativas e fluxos comerciais da suíte Zoho One para a plataforma proprietária de CRM e gestão da empresa, preservando a integridade da base e sem interromper a operação.",
      "p3.bullets": [
        "<strong>Mapeamento ponta a ponta</strong> dos processos comerciais e administrativos e definição das <strong>regras de negócio</strong> no novo ambiente.",
        "Acompanhamento técnico da <strong>migração</strong>, saneamento e <strong>validação da base de dados</strong> entre os sistemas.",
        "Coordenação da <strong>homologação funcional (UAT)</strong> com as áreas usuárias e condução do <strong>Go-Live controlado</strong>.",
        "<strong>Gestão de mudanças</strong>, treinamento e adaptação das equipes operacionais ao novo ecossistema de CRM e gestão."
      ],
      "p3.results": [
        "<strong>Continuidade operacional durante toda a transição e Go-Live:</strong> migração concluída sem interrupção das rotinas críticas.",
        "<strong>Governança das informações em base única:</strong> unificação das regras de negócio e dados operacionais com rastreabilidade.",
        "<strong>Menor dependência de licenças e customizações externas:</strong> redução de custos recorrentes com terceiros."
      ],
      "p3.tags": [
        "Transformação Digital",
        "Migração de Sistemas",
        "Gestão de Mudanças",
        "Implantação de CRM",
        "Go-Live e Homologação",
        "Mapeamento de Processos"
      ],
      "p4.meta": "H8 Brasil | Coordenadora de Operações e Gestão de Projetos | 2026",
      "p4.title": "Plataforma Corporativa de IA Omnichannel",
      "p4.badge": "IA Aplicada",
      "p4.obj":
        "Reduzir o tempo de espera no atendimento e a perda de clientes, unificando os canais de contato em uma plataforma corporativa de IA integrada aos sistemas de CRM e ERP da operação.",
      "p4.bullets": [
        "Liderança de ponta a ponta: <strong>concepção, definição de escopo, arquitetura funcional, Go-Live e governança</strong> da plataforma.",
        "Priorização de <strong>backlog</strong>, <strong>gestão de riscos</strong> e coordenação de <strong>squad multidisciplinar</strong> entre negócio e execução técnica.",
        "Integração de <strong>agentes multimodais</strong> a web, mensageria, <strong>Zoho CRM e ERPs</strong>, garantindo continuidade de contexto e rastreabilidade.",
        "Acompanhamento contínuo de <strong>SLAs</strong>, indicadores operacionais de atendimento e <strong>retenção de clientes</strong>."
      ],
      "p4.r1": "no tempo de espera no atendimento (melhoria direta de SLA)",
      "p4.r2": "na taxa de churn de clientes da operação",
      "p4.note":
        "Diferencial de gestão: projeto entregue em produção real conectando atendimento, CRM e ERP com métricas claras de SLA e retenção.",
      "p4.tags": [
        "Gestão de Projetos de IA",
        "IA Generativa",
        "Automação de Processos",
        "Integração CRM e ERP",
        "SLA e Governança",
        "Go-Live"
      ],
      "p5.meta": "Med Prime | Coordenadora de Projetos e Líder de Marketing Digital | 2016 - 2020",
      "p5.title": "Gestão de Projetos Digitais, Web e Expansão Comercial",
      "p5.badge": "Projetos Digitais",
      "p5.obj":
        "Estruturar a entrega de projetos digitais e de desenvolvimento web de ponta a ponta e embasar decisões de investimento e expansão da agência com análises financeiras e de ROI.",
      "p5.bullets": [
        "Coordenação de equipes multidisciplinares em <strong>projetos digitais e desenvolvimento web</strong>, do levantamento de briefing e <strong>escopo</strong> até <strong>homologação e Go-Live</strong>.",
        "Organização de <strong>cronogramas</strong>, <strong>alocação de recursos</strong> e padronização de entregas para aumentar previsibilidade e produtividade do time.",
        "Elaboração de <strong>análises de viabilidade financeira</strong>, planejamento de <strong>orçamento (budget)</strong>, cálculo de <strong>ROI</strong> e planos de expansão de mercado junto à diretoria."
      ],
      "p5.r1": "de aumento na produtividade da equipe multidisciplinar",
      "p5.r2": "de crescimento na receita anual apoiado por viabilidade e ROI",
      "p5.tags": [
        "Ciclo de Vida de Projetos",
        "Projetos Web e Digitais",
        "Viabilidade Financeira",
        "Orçamento e ROI",
        "Alocação de Recursos",
        "Homologação e Go-Live"
      ],
      "p6.meta": "Projeto Pessoal de Pesquisa Aplicada e Provas de Conceito (PoCs) | 2025 - Presente",
      "p6.title": "Laboratório de Arquitetura de IA, Governança e Controle de Custos",
      "p6.badge": "Pesquisa Aplicada e Governança",
      "p6.obj":
        "Validar na prática viabilidade técnica, SLA, privacidade de dados, riscos operacionais e controle orçamentário de soluções de automação e IA antes de levá-las a projetos corporativos.",
      "p6.bullets": [
        "Operação contínua 24/7 em <strong>servidor VPS Linux</strong> com monitoramento automático, filas de prioridade e recuperação sem intervenção manual para <strong>provas de conceito (PoCs)</strong>.",
        "<strong>Governança aplicada:</strong> regras críticas travadas no código, rastreabilidade de ações e aprovação humana obrigatória antes de envios externos.",
        "Integrações práticas com <strong>APIs REST</strong>, <strong>webhooks</strong>, bancos relacionais (<strong>SQL</strong>), servidores <strong>MCP</strong>, memória contínua e <strong>RAG</strong> para definir requisitos e critérios de aceite realistas com times técnicos."
      ],
      "p6.tiersTitle": "Arquitetura em 3 camadas para governança, privacidade e ROI",
      "p6.t1k": "Nível 1 | Custo zero",
      "p6.t1t": "Sem IA (Scripts Fixos)",
      "p6.t1d": "Validações, webhooks, coleta, alertas e integrações diretas rodando sem gasto de tokens.",
      "p6.t2k": "Nível 2 | Privacidade",
      "p6.t2t": "Modelos Locais (Ollama)",
      "p6.t2d": "Modelos open-source (DeepSeek, Qwen, Mistral, Gemma) para triagem, resumos e dados sensíveis.",
      "p6.t3k": "Nível 3 | Alto raciocínio",
      "p6.t3t": "LLMs em Nuvem",
      "p6.t3d": "Claude, OpenAI e Gemini acionados apenas onde há retorno claro em análise estratégica e síntese.",
      "p6.highlights": [
        "<strong>Zero dependência de fornecedor único</strong> (failover entre provedores).",
        "<strong>Previsibilidade orçamentária</strong> por fluxo antes de escalar em produção.",
        "<strong>Base concreta de custo e latência</strong> para negociar escopo com fornecedores e diretoria."
      ],
      "p6.tags": [
        "Provas de Conceito (PoCs)",
        "Governança de IA",
        "Gestão de Custos de API",
        "AI Ops",
        "Sistemas Multiagentes",
        "MCP e RAG",
        "Privacidade de Dados"
      ],
      "exp.kicker": "Trajetória executiva",
      "exp.title": "Mais de 10 anos conectando estratégia, operações e entrega",
      "exp.e1period": "03/2023 - 10/2026",
      "exp.e1sector": "Inteligência em Negócios | Soluções de Marketing e BI",
      "exp.e1role": "Coordenadora de Operações e Gestão de Projetos",
      "exp.e1desc":
        "Integração de 22 sistemas via APIs e MCP, migração do ecossistema Zoho One para plataforma proprietária, gestão de squad de 15 pessoas, automação de BI (-50% OpEx) e implantação de plataforma corporativa de IA omnichannel (-90% espera).",
      "exp.e2period": "11/2020 - 01/2023",
      "exp.e2sector": "Agência de Marketing",
      "exp.e2role": "Coordenadora de Operações e Projetos",
      "exp.e2desc":
        "Estruturação de PMO, gestão híbrida, Scrum, Kanban e OKRs em portfólio corporativo com contas de até R$ 12 milhões de faturamento anual (+38% eficiência de entregas, -27% gargalos e NPS 92).",
      "exp.e3period": "03/2016 - 08/2020",
      "exp.e3sector": "Agência de Marketing",
      "exp.e3role": "Coordenadora de Projetos e Líder de Marketing Digital",
      "exp.e3desc":
        "Coordenação de projetos digitais e web do briefing ao Go-Live e homologação (+55% produtividade do time) e análises de viabilidade financeira, orçamento e ROI que apoiaram +30% de receita anual.",
      "skills.kicker": "Competências e formação",
      "skills.title": "Método de gestão com repertório técnico para conversar com qualquer equipe",
      "skills.c1Title": "Gestão, PMO e Transformação",
      "skills.c1List": [
        "Ciclo de vida de projetos (E2E) e Go-Live",
        "PMO, governança de portfólio e gestão de riscos",
        "Gestão híbrida (Ágil, Scrum, Kanban, Preditivo e PMBOK)",
        "Escopo, cronograma, orçamento (budget) e ROI",
        "Roadmap, priorização de backlog, gestão de mudanças e SLAs",
        "Stakeholders C-level, OKRs e KPIs"
      ],
      "skills.c2Title": "Ferramentas de Gestão e CRM",
      "skills.c2List": [
        "Zoho Projects, ClickUp e Trello",
        "Zoho CRM, Zoho One e Salesforce",
        "GitHub e Gitea (versionamento e governança de entregas)",
        "Mapeamento de processos e homologação funcional (UAT)"
      ],
      "skills.c3Title": "Dados, BI e Integrações",
      "skills.c3List": [
        "Business Intelligence (BI): Looker Studio, GA4 e Zoho Analytics",
        "Integração de sistemas corporativos (CRM e ERP)",
        "APIs REST e webhooks",
        "Fundamentos de bancos relacionais (SQL)",
        "Ambientes de servidor VPS Linux (24/7)"
      ],
      "skills.c4Title": "IA Aplicada e AI Ops",
      "skills.c4List": [
        "Projetos de IA corporativa e automação de processos",
        "Sistemas multiagentes (Agent Harness) e governança",
        "LLMs: Claude, OpenAI, Gemini e modelos locais via Ollama",
        "RAG, Model Context Protocol (MCP) e engenharia de prompt",
        "Gestão de custos de API, privacidade e failover"
      ],
      "edu.title": "Formação acadêmica",
      "edu.items": [
        "<strong>MBA em Gestão: Liderança e Inovação</strong><span>FGV (Fundação Getulio Vargas) | 2025</span>",
        "<strong>MBA em Gestão de Projetos</strong><span>FIA Business School | 2023</span>",
        "<strong>Pós-graduação em Neuroeconomia e Neurociência do Consumidor</strong><span>Instituto Brasileiro de Neuromarketing | 2021</span>",
        "<strong>Bacharelado em Marketing e Propaganda</strong><span>Universidade do Grande ABC | 2011</span>"
      ],
      "courses.title": "Cursos e certificações",
      "courses.items": [
        "<strong>Escola de Automação e IA</strong><span>Thales Laray</span>",
        "<strong>Análise Avançada de Dados e Pensamento Analítico</strong><span>Market Masters</span>",
        "<strong>Liderança e Customer Experience</strong><span>Escola Conquer</span>",
        "<strong>Branding (Impacto do Branding, Brand Insider, Branding e Data)</strong><span>Ana Couto</span>"
      ],
      "lang.title": "Idiomas",
      "lang.items": [
        "<strong>Português</strong><span>Nativo</span>",
        "<strong>Inglês</strong><span>Intermediário (leitura e escrita avançadas; conversação em desenvolvimento)</span>",
        "<strong>Espanhol</strong><span>Intermediário (leitura, escrita e compreensão auditiva; conversação em desenvolvimento)</span>"
      ],
      "contact.kicker": "Contato",
      "contact.title": "Vamos conversar sobre projetos, PMO e transformação digital",
      "contact.desc":
        "Disponível para posições de Coordenação ou Gerência de Projetos (Project Manager), Operações, PMO, Transformação Digital e Business Intelligence.",
      "contact.emailLabel": "E-mail",
      "contact.phoneLabel": "Telefone",
      "contact.copy": "Copiar",
      "contact.copied": "Copiado",
      "contact.pdfLabel": "Versão em PDF",
      "contact.pdfLink": "Baixar / Ver Portfólio em PDF",
      "contact.locLabel": "Localização",
      "contact.locValue": "São Paulo, Brasil",
      "footer.right": "Portfólio de Projetos e Operações"
    },
    en: {
      pageTitle: "Talita Leite Silva | Project Portfolio, PMO & Digital Transformation",
      metaDesc:
        "Over 10 years leading digital projects, operations, agile and hybrid PMO, digital transformation, systems integration, BI, and applied AI.",
      skip: "Skip to main content",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "hero.eyebrow": "Executive Project Portfolio",
      "hero.role": "Project and Operations Manager | PMO and Digital Transformation",
      "hero.subtitle":
        "PMO | Digital Transformation | Agile and Hybrid Delivery | Systems Integration | BI and Applied AI",
      "hero.lead":
        "Over 10 years leading end-to-end digital projects, operations, and business transformation. Proven track record structuring PMO governance, Agile and Hybrid delivery (Scrum, Kanban, OKRs, and KPIs) for cross-functional squads and C-level executives. Recent deliveries include integrating 22 enterprise systems via APIs, Business Intelligence (BI), process automation, applied artificial intelligence, and reducing operating expenses (OpEx) by 50%.",
      "hero.ctaProjects": "View projects",
      "hero.ctaPdf": "Download / View PDF Portfolio",
      "hero.ctaLinkedin": "LinkedIn",
      "hero.asideLabel": "Executive profile",
      "hero.asideTitle": "Projects, PMO & Operations",
      "hero.location": "São Paulo, Brazil",
      "hero.asideK1": "Experience",
      "hero.asideV1": "10+ years in Project Management, Operations, PMO, BI, and Digital Transformation",
      "hero.asideK2": "Core focus",
      "hero.asideV2": "PMO, Hybrid Delivery (Scrum, Kanban, PMBOK), Systems Integration, Budget & ROI",
      "hero.asideK3": "Recent education",
      "hero.asideV3": "MBA in Leadership and Innovation (FGV, 2025) & MBA in Project Management (FIA, 2023)",
      "metrics.m1": "reduction in operational expenses (OpEx) through automation and integration",
      "metrics.m2": "enterprise systems and operational processes unified in one dashboard",
      "metrics.m3": "NPS achieved across a corporate portfolio with accounts up to BRL 12M",
      "metrics.m4": "reduction in customer support wait times with omnichannel platform",
      "projects.kicker": "Delivery portfolio",
      "projects.title": "Project management, operations, and technology in live production",
      "projects.desc":
        "End-to-end initiatives led in corporate environments and an applied R&D lab, connecting portfolio governance (PMO), budget control, systems integration, and measurable ROI.",
      "projects.filterAll": "All (6)",
      "projects.filterPmo": "PMO & Governance",
      "projects.filterInt": "Transformation & Integration",
      "projects.filterAi": "Applied AI & PoCs",
      "labels.objective": "Objective",
      "labels.role": "My role",
      "labels.results": "Results",
      "labels.highlights": "Business value",
      "p1.meta": "H8 Brasil | Project and Operations Manager | 2023 - 2026",
      "p1.title": "Operational Centralization and Systems Integration via APIs and MCP",
      "p1.badge": "Operations & Integration",
      "p1.obj":
        "Eliminate fragmented tools and data silos across departments by consolidating operations into a single dashboard with governance, budget control, and reliable information for faster decision-making.",
      "p1.bullets": [
        "Unified cross-departmental tools, data, and operational workflows into a centralized dashboard using <strong>REST APIs</strong> and <strong>Model Context Protocol (MCP)</strong>.",
        "Automated 80% of <strong>Business Intelligence (BI)</strong> management reports and structured autonomous operational workflows anchored in <strong>ROI and budget control</strong>.",
        "Managed <strong>portfolio governance</strong>, <strong>backlog prioritization</strong>, delivery timelines, <strong>agile ceremonies</strong>, <strong>OKRs, and KPIs</strong> for a cross-functional squad of 15 professionals across technology, data, and marketing.",
        "Maintained continuous executive alignment with <strong>C-level leadership</strong> to track operational KPIs, team capacity, and process efficiency."
      ],
      "p1.r1": "corporate systems and processes connected in one dashboard",
      "p1.r2": "increase in overall project delivery speed",
      "p1.r3": "reduction in operational expenses (OpEx)",
      "p1.r4": "of management reports automated in BI",
      "p1.note":
        "Additional impact: 67% lower demand for custom CRM development and 70% reduction in repetitive manual tasks.",
      "p1.tags": [
        "End-to-End Project Management",
        "Systems Integration",
        "Business Intelligence (BI)",
        "REST APIs and MCP",
        "Budget and OpEx",
        "Agile Squads",
        "OKRs and KPIs"
      ],
      "p2.meta": "Eu Faço Seu Marketing | Operations and Project Coordinator | 2020 - 2023",
      "p2.title": "Agile Governance, PMO, and OKR Implementation",
      "p2.badge": "Governance & PMO",
      "p2.obj":
        "Bring predictability, financial oversight, and execution cadence to a corporate portfolio serving accounts with up to BRL 12M in annual revenue, setting clear rules for prioritization, delivery, and SLA.",
      "p2.bullets": [
        "Established <strong>PMO governance</strong> and standardized <strong>scope control</strong>, <strong>budget tracking</strong>, delivery schedules, <strong>resource allocation</strong>, and <strong>risk management</strong>.",
        "Implemented <strong>hybrid project management</strong> with Agile frameworks (<strong>Scrum and Kanban</strong>) aligned to <strong>quarterly OKRs</strong> and performance <strong>KPIs</strong>.",
        "Led <strong>portfolio governance</strong>, <strong>SLA monitoring</strong>, and continuous executive alignment with <strong>C-level stakeholders</strong>."
      ],
      "p2.r1": "increase in delivery execution efficiency",
      "p2.r2": "reduction in cross-departmental operational bottlenecks",
      "p2.r3": "reduction in client churn across the portfolio",
      "p2.r4": "Net Promoter Score (NPS) across managed accounts",
      "p2.tags": [
        "PMO",
        "Portfolio Governance",
        "Hybrid Management",
        "Scrum and Kanban",
        "OKRs and KPIs",
        "Budget Management",
        "C-Level Stakeholders"
      ],
      "p3.meta": "H8 Brasil | Project and Operations Manager | 2023 - 2026",
      "p3.title": "Management Ecosystem Migration (Zoho One to Proprietary Platform)",
      "p3.badge": "Digital Transformation",
      "p3.obj":
        "Migrate corporate data, administrative routines, and commercial workflows from the Zoho One suite to the company's proprietary CRM and management platform without disrupting daily operations.",
      "p3.bullets": [
        "<strong>Mapped end-to-end</strong> commercial and administrative processes and defined <strong>business rules</strong> for the new platform.",
        "Oversaw technical <strong>migration milestones</strong>, data cleansing, and <strong>database validation</strong> across environments.",
        "Coordinated functional <strong>user acceptance testing (UAT)</strong> with business units and managed a controlled <strong>Go-Live</strong>.",
        "Led <strong>change management</strong>, training, and team onboarding to ensure smooth adoption of the new CRM and management ecosystem."
      ],
      "p3.results": [
        "<strong>Full operational continuity throughout transition and Go-Live:</strong> migration completed without interrupting critical routines.",
        "<strong>Information governance in a single source of truth:</strong> unified business rules and operational records with full traceability.",
        "<strong>Lower reliance on external licenses and custom work:</strong> reduced recurring third-party software spend."
      ],
      "p3.tags": [
        "Digital Transformation",
        "Systems Migration",
        "Change Management",
        "CRM Rollout",
        "Go-Live and UAT",
        "Process Mapping"
      ],
      "p4.meta": "H8 Brasil | Project and Operations Manager | 2026",
      "p4.title": "Enterprise Omnichannel AI Platform",
      "p4.badge": "Applied AI",
      "p4.obj":
        "Reduce customer wait times and client churn by unifying support channels into a single enterprise AI platform connected directly to CRM and ERP systems.",
      "p4.bullets": [
        "End-to-end project leadership covering <strong>conception, scope definition, functional architecture, Go-Live, and governance</strong>.",
        "<strong>Backlog prioritization</strong>, <strong>risk management</strong>, and coordination of a <strong>cross-functional squad</strong> connecting business and technical execution.",
        "Integration of <strong>multimodal agents</strong> across web, messaging channels, <strong>Zoho CRM, and ERPs</strong> with shared context and auditability.",
        "Ongoing tracking of <strong>service SLAs</strong>, operational support metrics, and <strong>client retention</strong>."
      ],
      "p4.r1": "reduction in customer support wait times (direct SLA gain)",
      "p4.r2": "reduction in client churn across operations",
      "p4.note":
        "Management differentiator: production rollout bridging customer channels, CRM, and ERP with clear SLA and retention metrics.",
      "p4.tags": [
        "AI Project Management",
        "Generative AI",
        "Process Automation",
        "CRM and ERP Integration",
        "SLA and Governance",
        "Go-Live"
      ],
      "p5.meta": "Med Prime | Project Coordinator and Digital Marketing Lead | 2016 - 2020",
      "p5.title": "Digital, Web Delivery, and Commercial Expansion Projects",
      "p5.badge": "Digital Projects",
      "p5.obj":
        "Structure end-to-end delivery for digital marketing and web development projects while supporting agency investment and growth decisions through financial feasibility and ROI modeling.",
      "p5.bullets": [
        "Coordinated multidisciplinary teams across <strong>digital and web development projects</strong> from briefing and <strong>scope definition</strong> through <strong>QA validation and Go-Live</strong>.",
        "Organized <strong>delivery schedules</strong>, <strong>resource allocation</strong>, and workflow standards to improve team predictability and productivity.",
        "Built <strong>financial feasibility analyses</strong>, <strong>budget plans</strong>, <strong>ROI assessments</strong>, and market expansion plans in partnership with executive leadership."
      ],
      "p5.r1": "increase in cross-functional team productivity",
      "p5.r2": "annual agency revenue growth supported by feasibility and ROI",
      "p5.tags": [
        "Project Lifecycle",
        "Web and Digital Projects",
        "Financial Feasibility",
        "Budget and ROI",
        "Resource Allocation",
        "QA and Go-Live"
      ],
      "p6.meta": "Personal Applied Research and Proofs of Concept (PoCs) | 2025 - Present",
      "p6.title": "AI Architecture, Governance, and Cost Control Lab",
      "p6.badge": "Applied Research & Governance",
      "p6.obj":
        "Validate technical feasibility, SLA reliability, data privacy, operational risk, and budget control for automation and AI initiatives before taking them into corporate production environments.",
      "p6.bullets": [
        "Continuous 24/7 operation on a <strong>Linux VPS server</strong> with automated monitoring, priority queues, and self-healing recovery for <strong>proofs of concept (PoCs)</strong>.",
        "<strong>Applied governance:</strong> critical rules enforced in code, full action traceability, and mandatory human approval prior to external dispatches.",
        "Hands-on integrations with <strong>REST APIs</strong>, <strong>webhooks</strong>, relational databases (<strong>SQL</strong>), <strong>MCP</strong> servers, continuous memory, and <strong>RAG</strong> to set realistic requirements and acceptance criteria with technical teams."
      ],
      "p6.tiersTitle": "3-Tier Architecture for Governance, Privacy, and ROI",
      "p6.t1k": "Tier 1 | Zero Token Cost",
      "p6.t1t": "Deterministic Scripts",
      "p6.t1d": "Validations, webhooks, collection, alerts, and direct integrations running without AI spend.",
      "p6.t2k": "Tier 2 | Max Privacy",
      "p6.t2t": "Local Models (Ollama)",
      "p6.t2d": "Open-source models (DeepSeek, Qwen, Mistral, Gemma) for triage, summaries, and sensitive data.",
      "p6.t3k": "Tier 3 | Deep Reasoning",
      "p6.t3t": "Cloud LLMs",
      "p6.t3d": "Claude, OpenAI, and Gemini triggered only where clear ROI exists in strategic synthesis.",
      "p6.highlights": [
        "<strong>Zero vendor lock-in</strong> (seamless provider failover).",
        "<strong>Predictable per-workflow budget control</strong> prior to production scale.",
        "<strong>Concrete cost-latency benchmarks</strong> to negotiate scope with vendors and leadership."
      ],
      "p6.tags": [
        "Proofs of Concept (PoCs)",
        "AI Governance",
        "API Cost Control",
        "AI Ops",
        "Multi-Agent Systems",
        "MCP and RAG",
        "Data Privacy"
      ],
      "exp.kicker": "Career timeline",
      "exp.title": "Over 10 years connecting strategy, operations, and delivery",
      "exp.e1period": "03/2023 - 10/2026",
      "exp.e1sector": "Business Intelligence Solutions",
      "exp.e1role": "Project and Operations Manager",
      "exp.e1desc":
        "Integration of 22 systems via REST APIs and MCP, migration from Zoho One to a proprietary management platform, coordination of a 15-person squad, BI automation (-50% OpEx), and rollout of an enterprise omnichannel AI platform (-90% wait times).",
      "exp.e2period": "11/2020 - 01/2023",
      "exp.e2sector": "Marketing Agency",
      "exp.e2role": "Operations and Project Coordinator",
      "exp.e2desc":
        "Rollout of PMO, hybrid management, Scrum, Kanban, and quarterly OKRs across a corporate portfolio serving accounts with up to BRL 12M in annual revenue (+38% delivery efficiency, -27% bottlenecks, 92 NPS).",
      "exp.e3period": "03/2016 - 08/2020",
      "exp.e3sector": "Marketing Agency",
      "exp.e3role": "Project Coordinator and Digital Marketing Lead",
      "exp.e3desc":
        "End-to-end delivery of digital and web projects from briefing to UAT and Go-Live (+55% team productivity), alongside financial feasibility, budget, and ROI analyses supporting +30% annual revenue growth.",
      "skills.kicker": "Skills & Education",
      "skills.title": "Management rigor with technical fluency to bridge business and engineering",
      "skills.c1Title": "Project Management, PMO & Transformation",
      "skills.c1List": [
        "End-to-end project lifecycle (E2E) and Go-Live",
        "PMO, portfolio governance, and risk management",
        "Hybrid management (Agile, Scrum, Kanban, Predictive, PMBOK)",
        "Scope, schedule, budget management, and ROI",
        "Roadmap, backlog prioritization, change management, and SLAs",
        "C-level stakeholders, OKRs, and KPIs"
      ],
      "skills.c2Title": "Management, CRM & Governance Tools",
      "skills.c2List": [
        "Zoho Projects, ClickUp, and Trello",
        "Zoho CRM, Zoho One, and Salesforce",
        "GitHub and Gitea (version control and delivery governance)",
        "Process mapping and user acceptance testing (UAT)"
      ],
      "skills.c3Title": "Data, BI & Systems Integration",
      "skills.c3List": [
        "Business Intelligence (BI): Looker Studio, GA4, and Zoho Analytics",
        "Enterprise systems integration (CRM and ERP)",
        "REST APIs and webhooks",
        "Relational database fundamentals (SQL)",
        "Linux VPS server environments (24/7)"
      ],
      "skills.c4Title": "Applied AI & AI Operations (AI Ops)",
      "skills.c4List": [
        "Enterprise AI project delivery and process automation",
        "Multi-agent systems (Agent Harness) and governance",
        "LLMs: Claude, OpenAI, Gemini, and local models via Ollama",
        "RAG, Model Context Protocol (MCP), and prompt engineering",
        "API cost management, data privacy, and provider failover"
      ],
      "edu.title": "Education",
      "edu.items": [
        "<strong>MBA in Management: Leadership and Innovation</strong><span>FGV (Fundação Getulio Vargas) | 2025</span>",
        "<strong>MBA in Project Management</strong><span>FIA Business School | 2023</span>",
        "<strong>Postgraduate Degree in Neuroeconomics and Consumer Neuroscience</strong><span>Instituto Brasileiro de Neuromarketing | 2021</span>",
        "<strong>Bachelor's Degree in Marketing and Advertising</strong><span>Universidade do Grande ABC | 2011</span>"
      ],
      "courses.title": "Courses and certifications",
      "courses.items": [
        "<strong>School of Automation and AI</strong><span>Thales Laray</span>",
        "<strong>Advanced Data Analysis and Analytical Thinking</strong><span>Market Masters</span>",
        "<strong>Leadership and Customer Experience</strong><span>Escola Conquer</span>",
        "<strong>Branding (Impact of Branding, Brand Insider, Branding and Data)</strong><span>Ana Couto</span>"
      ],
      "lang.title": "Languages",
      "lang.items": [
        "<strong>Portuguese</strong><span>Native</span>",
        "<strong>English</strong><span>Intermediate (advanced reading and writing; speaking in progress)</span>",
        "<strong>Spanish</strong><span>Intermediate (reading, writing, and listening; speaking in progress)</span>"
      ],
      "contact.kicker": "Contact",
      "contact.title": "Let's talk about projects, PMO, and digital transformation",
      "contact.desc":
        "Available for Project Management, Operations, PMO, Digital Transformation, and Business Intelligence roles.",
      "contact.emailLabel": "E-mail",
      "contact.phoneLabel": "Phone",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.pdfLabel": "PDF Version",
      "contact.pdfLink": "Download / View PDF Portfolio",
      "contact.locLabel": "Location",
      "contact.locValue": "São Paulo, Brazil",
      "footer.right": "Project and Operations Portfolio"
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
      el.setAttribute("href", currentLang === "en" ? "../portfolio-projetos-en.pdf" : "../portfolio-projetos-pt.pdf");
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
      // Ignore storage errors in private mode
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
