(function () {
  "use strict";

  const translations = {
    pt: {
      pageTitle: "Talita Leite Silva | Portfólio de Projetos de Comunicação, Marketing Digital e Martech",
      metaDesc:
        "Estudos de caso de projetos de comunicação, marketing digital, Martech, CRM, automação de WhatsApp e BI: diagnóstico, fases do ciclo de vida, governança, entregáveis e resultados.",
      skip: "Ir para o conteúdo principal",
      "nav.projects": "Estudos de Caso",
      "nav.experience": "Trajetória",
      "nav.skills": "Competências",
      "nav.contact": "Contato",
      "hero.eyebrow": "Portfólio Executivo de Projetos | Estudos de Caso",
      "hero.role": "Coordenadora de Projetos | Comunicação, Marketing Digital e Martech",
      "hero.subtitle":
        "Estruturação de Projetos | Ciclos e Governança Híbrida | CRM, WhatsApp e Automação | BI e Performance",
      "hero.lead":
        "Mais de 10 anos estruturando e conduzindo projetos de ponta a ponta em comunicação, marketing digital e tecnologias para marketing (Martech). Este portfólio detalha a estruturação de 5 projetos: o cenário inicial, as 4 fases do ciclo de vida de cada projeto, os ritos de governança, os entregáveis construídos e o impacto mensurado no negócio.",
      "hero.ctaProjects": "Explorar estudos de caso",
      "hero.ctaPdf": "Baixar / Ver Portfólio em PDF",
      "hero.ctaLinkedin": "LinkedIn",
      "hero.asideLabel": "Como eu conduzo projetos",
      "hero.asideTitle": "Método, Ciclo e Entrega",
      "hero.location": "São Paulo, Brasil",
      "hero.asideK1": "Arquitetura de gestão",
      "hero.asideV1": "Gestão híbrida: governança PMBOK (escopo, orçamento e riscos), ciclos Scrum, fluxo Kanban e OKRs",
      "hero.asideK2": "Domínio de negócio",
      "hero.asideV2": "Comunicação, mídia paga e orgânica, jornada do usuário, CRM, WhatsApp Business, BI e Martech",
      "hero.asideK3": "Formação recente",
      "hero.asideV3": "MBA FGV (2025), Pós-graduação em Big Data e Marketing Intelligence (PUC-PR, 2024) e MBA FIA (2023)",
      "metrics.m1": "em faturamento anual e +40,9% em contratos com reestruturação de funil",
      "metrics.m2": "no tempo de espera e -60% no churn com projeto de WhatsApp e CRM",
      "metrics.m3": "em OpEx integrando 22 sistemas e automatizando 80% dos relatórios em BI",
      "metrics.m4": "em leads qualificados com redução de 28% no custo por lead (CPL)",
      "projects.kicker": "Estudos de caso",
      "projects.title": "Como cada projeto foi estruturado, conduzido e entregue",
      "projects.desc":
        "Cada estudo de caso apresenta o diagnóstico inicial, o ciclo do projeto em 4 fases, os mecanismos de governança e gestão de riscos aplicados, os entregáveis construídos e os resultados medidos.",
      "projects.filterAll": "Todos (5)",
      "projects.filterMartech": "Martech, CRM e BI",
      "projects.filterGrowth": "Jornada e Performance",
      "projects.filterPmo": "Governança e Portfólio",
      "labels.cycle": "Ciclo de vida e estruturação do projeto",
      "labels.scenario": "Cenário e desafio inicial",
      "labels.governance": "Governança e decisões de projeto",
      "labels.deliverables": "Entregáveis que ficaram na operação",
      "labels.results": "Impacto medido",
      "p1.meta": "Case 01 | H8 Brasil | Squad multidisciplinar de 15 profissionais | 2023 a 2026",
      "p1.title": "Implantação de CRM e Jornadas Automatizadas em WhatsApp Business",
      "p1.badge": "Martech, CRM e Automação",
      "p1.phases": [
        {
          num: "Fase 1",
          name: "Diagnóstico e Escopo",
          desc: "Mapeamento de gargalos na jornada, definição de requisitos com áreas usuárias, matriz de riscos e plano de trabalho."
        },
        {
          num: "Fase 2",
          name: "Arquitetura e Fluxos",
          desc: "Desenho das réguas de relacionamento, segmentação de bases, gatilhos comportamentais e integrações entre WhatsApp, web e Zoho CRM."
        },
        {
          num: "Fase 3",
          name: "Implantação em Ciclos",
          desc: "Sprints técnicos de integração com ERPs e canais de mensageria, validação de disparos em massa e controle semanal de cronograma."
        },
        {
          num: "Fase 4",
          name: "UAT, Go-Live e SLA",
          desc: "Homologação funcional com equipes, gestão de mudanças, entrada em produção assistida e monitoramento contínuo de SLA e retenção."
        }
      ],
      "p1.obj":
        "O atendimento e o relacionamento com clientes aconteciam de forma manual e fragmentada entre canais, gerando filas longas, falta de histórico no CRM, perda de oportunidades e aumento de cancelamentos.",
      "p1.bullets": [
        "<strong>Controle de escopo e fases:</strong> dividi a implantação em entregas incrementais para colocar fluxos críticos em produção sem interromper o atendimento ativo.",
        "<strong>Supervisão técnica sem silos:</strong> alinhei comunicação, operação e desenvolvimento em ritos semanais com critérios objetivos de aceite antes de cada liberação.",
        "<strong>Gestão de riscos e mudanças:</strong> criei rotina de validação das bases, regras de disparo e acompanhamento de barreiras na jornada para proteger retenção e <strong>LTV</strong>."
      ],
      "p1.deliv":
        "Arquitetura omnichannel integrada (WhatsApp Business, web, Zoho CRM e ERPs), réguas automatizadas segmentadas, playbook de operação e painel de SLA e retenção.",
      "p1.r1": "redução no tempo de espera no atendimento",
      "p1.r2": "redução no churn de clientes",
      "p1.r3": "demanda por desenvolvimento customizado de CRM",
      "p1.tags": ["Ciclo E2E", "UAT e Go-Live", "WhatsApp Business", "Zoho CRM", "Gestão de Mudanças", "SLA e LTV"],
      "p2.meta": "Case 02 | H8 Brasil | Planejamento anual e ciclos trimestrais | 2023 a 2026",
      "p2.title": "Reestruturação Omnichannel, Execução Orçamentária e Eficiência de Funil",
      "p2.badge": "Jornada e Performance",
      "p2.phases": [
        {
          num: "Fase 1",
          name: "Auditoria de Funil e Verba",
          desc: "Cruzamento histórico de investimento e conversão entre Google Ads, Meta Ads, orgânico, indicações e mídia offline."
        },
        {
          num: "Fase 2",
          name: "Plano Tático e Metas",
          desc: "Definição do plano de trabalho anual, metas por etapa do funil (MQL e SQL), orçamento por praça e critérios de ROI e ROAS."
        },
        {
          num: "Fase 3",
          name: "Realocação em Ciclos",
          desc: "Execução de testes comparativos e redistribuição progressiva de verba priorizando regiões e canais de menor CAC e CPL."
        },
        {
          num: "Fase 4",
          name: "Governança e Escala",
          desc: "Ritos mensais com marketing, vendas e diretoria via status reports executivos para ajustar rotas e escalar o que gerava margem."
        }
      ],
      "p2.obj":
        "O orçamento de mídia era distribuído sem visão integrada da jornada até o fechamento de contrato, gerando volume de leads pouco qualificados e retorno desigual entre canais e regiões.",
      "p2.bullets": [
        "<strong>Gestão de riscos de verba:</strong> estabeleci limites de desvio de <strong>CAC, CPR e CPL</strong> com revisões periódicas para realocar orçamento antes de desperdiçar investimento.",
        "<strong>Alinhamento entre áreas:</strong> conectei os indicadores de marketing (<strong>MQL</strong>) aos critérios de vendas (<strong>SQL</strong> e contratos fechados) em um único comitê de acompanhamento.",
        "<strong>Priorização orientada a dados:</strong> modelei o comportamento da jornada por região para concentrar recursos onde o <strong>ROI e ROAS</strong> eram comprovadamente maiores."
      ],
      "p2.deliv":
        "Plano tático-operacional anual, matriz de alocação orçamentária por canal e região, modelo de acompanhamento MQL/SQL e rito mensal de status report executivo.",
      "p2.r1": "crescimento no faturamento anual",
      "p2.r2": "contratos fechados mesmo com menor volume de leads",
      "p2.r3": "crescimento a partir da modelagem da jornada",
      "p2.r4": "de expansão com priorização geográfica de recursos",
      "p2.tags": ["Plano Tático-Operacional", "Execução Orçamentária", "MQL e SQL", "ROI, ROAS, CAC, CPR e CPL", "Status Reports"],
      "p3.meta": "Case 03 | H8 Brasil | Squad multidisciplinar de 15 profissionais | 2023 a 2026",
      "p3.title": "Governança de Marketing Intelligence, BI e Integração de Operações",
      "p3.badge": "Martech, Dados e BI",
      "p3.phases": [
        {
          num: "Fase 1",
          name: "Inventário e Dependências",
          desc: "Levantamento de 22 ferramentas desconectadas, 29 processos críticos, gargalos de retrabalho e mapa de dependências técnicas."
        },
        {
          num: "Fase 2",
          name: "PMO e Gestão Híbrida",
          desc: "Estruturação do roadmap em gestão híbrida: governança PMBOK para orçamento e riscos, Scrum para integrações e Kanban para fluxo contínuo."
        },
        {
          num: "Fase 3",
          name: "Integração e Automação",
          desc: "Conexão via APIs REST, webhooks e MCP com automação de relatórios em BI e rotinas operacionais com IA aplicada."
        },
        {
          num: "Fase 4",
          name: "Operação em Painel Único",
          desc: "Adoção pelos squads e lideranças com indicadores de SLA, Lead Time e alertas preventivos de desvio de prazo ou custo."
        }
      ],
      "p3.obj":
        "Marketing, vendas, dados e tecnologia operavam em ferramentas isoladas, exigindo horas semanais de consolidação manual de planilhas e atrasando a identificação de riscos e desvios de projeto.",
      "p3.bullets": [
        "<strong>Priorização por impacto em OpEx:</strong> ordenei o backlog conectando primeiro os processos de maior retrabalho manual para gerar ganho financeiro rápido.",
        "<strong>Cadência híbrida na prática:</strong> combinei OKRs trimestrais, sprints quinzenais para entregas técnicas e quadro Kanban para demandas contínuas, medindo <strong>Lead Time</strong> e capacidade.",
        "<strong>Antecipação de riscos:</strong> os painéis passaram a sinalizar desvios de SLA e gargalos de fornecedores antes de virarem atrasos no cronograma."
      ],
      "p3.deliv":
        "Painel unificado de BI e governança de PMO conectando 22 sistemas e 29 processos, relatórios gerenciais automatizados e rito de gestão híbrida documentado.",
      "p3.r1": "sistemas e processos integrados em painel único",
      "p3.r2": "dos relatórios gerenciais automatizados em BI",
      "p3.r3": "aumento na velocidade de entrega dos projetos",
      "p3.r4": "redução em OpEx e -70% em tarefas manuais",
      "p3.tags": ["Governança de PMO", "Gestão Híbrida", "Lead Time e SLA", "APIs REST e Webhooks", "Business Intelligence"],
      "p4.meta": "Case 04 | Eu Faço Seu Marketing | Squads de 7 a 10 profissionais | 2020 a 2023",
      "p4.title": "Governança de Portfólio de Projetos de Comunicação e Marketing (OKRs e Ágil)",
      "p4.badge": "Governança e Portfólio",
      "p4.phases": [
        {
          num: "Fase 1",
          name: "Diagnóstico do Portfólio",
          desc: "Mapeamento de prazos atrasados, sobrecarga de equipe, escopos sem formalização e causas de cancelamento em contas B2B e B2C."
        },
        {
          num: "Fase 2",
          name: "Padronização e PMO",
          desc: "Criação de planos de trabalho padrão, matriz de responsabilidades, controle orçamentário e regras claras de SLA e aprovação."
        },
        {
          num: "Fase 3",
          name: "Ciclos de OKRs e Ágil",
          desc: "Implantação de Scrum e Kanban com metas trimestrais (OKRs), alocação balanceada de recursos e revisão quinzenal de gargalos."
        },
        {
          num: "Fase 4",
          name: "Comitês e Expansão",
          desc: "Reuniões executivas periódicas com clientes e diretoria apresentando status reports, rentabilidade e planos de expansão de conta."
        }
      ],
      "p4.obj":
        "Geriu projetos e contas B2B e B2C, incluindo empresas com faturamento anual de R$ 12 milhões. O crescimento simultâneo das contas gerou gargalos operacionais, falta de previsibilidade nos cronogramas e pressão sobre a retenção de contratos.",
      "p4.bullets": [
        "<strong>Gestão de escopo e capacidade:</strong> implementei controle formal de planos de trabalho e alocação de recursos para evitar promessas fora da capacidade do squad.",
        "<strong>Ritos transparentes com stakeholders:</strong> padronizei reuniões de acompanhamento e <strong>status reports</strong> unindo entregas, risco e impacto financeiro junto a parceiros e diretoria.",
        "<strong>Decisões comerciais baseadas em dados:</strong> incorporei análises de mercado, concorrência e margem para orientar expansão de contas e mix de mídia."
      ],
      "p4.deliv":
        "Metodologia de PMO para contas de marketing, quadros Scrum e Kanban padronizados, cadência trimestral de OKRs e modelo executivo de status report e rentabilidade.",
      "p4.r1": "eficiência na execução das entregas e -27% em gargalos",
      "p4.r2": "satisfação de clientes com redução de 35% no churn",
      "p4.r3": "avanço em share em segmentos-chave",
      "p4.r4": "aumento no lucro operacional",
      "p4.tags": ["PMO e Portfólio", "Scrum e Kanban", "OKRs e KPIs", "Alocação de Recursos", "NPS e Retenção"],
      "p5.meta": "Case 05 | Med Prime | Equipe multidisciplinar de 10 profissionais | 2016 a 2020",
      "p5.title": "Coordenação de Projetos de Aquisição Digital, Conteúdo e Implantação Web",
      "p5.badge": "Projetos Digitais e Aquisição",
      "p5.phases": [
        {
          num: "Fase 1",
          name: "Briefing e Escopo",
          desc: "Alinhamento de objetivos comerciais, definição de escopo, viabilidade financeira, orçamento e alocação dos 10 profissionais."
        },
        {
          num: "Fase 2",
          name: "Cronograma e Produção",
          desc: "Condução paralela das frentes de conteúdo, inbound, mídia paga e desenvolvimento web com controle de prazos e dependências."
        },
        {
          num: "Fase 3",
          name: "Homologação e Go-Live",
          desc: "Testes funcionais (UAT), validação de rastreamento, lançamento assistido das campanhas e páginas de conversão."
        },
        {
          num: "Fase 4",
          name: "Otimização e ROI",
          desc: "Acompanhamento de MQL, SQL, CAC, CPR e CPL em status reports executivos para ajustar funil e sustentar expansão."
        }
      ],
      "p5.obj":
        "Projetos digitais e lançamentos web sofriam com retrabalho entre criação, mídia e tecnologia, elevando o custo por lead (CPL) e comprometendo a previsibilidade de entrega e a margem da agência.",
      "p5.bullets": [
        "<strong>Fluxo de entrega estruturado:</strong> padronizei as passagens entre briefing, produção, homologação (UAT) e Go-Live com donos e prazos claros para cada frente.",
        "<strong>Foco em qualidade do lead:</strong> conectei conteúdo, inbound e mídia paga a critérios de qualificação (<strong>MQL e SQL</strong>) para derrubar o <strong>CPL</strong> sem perder volume.",
        "<strong>Controle financeiro por projeto:</strong> implantei relatórios consolidando orçamento, margem e viabilidade para embasar decisões de expansão comercial."
      ],
      "p5.deliv":
        "Esteira padronizada de projetos digitais e web, checklist de homologação (UAT) e Go-Live, funis de aquisição B2B/B2C e painel executivo de viabilidade e margem.",
      "p5.r1": "crescimento médio em leads qualificados",
      "p5.r2": "redução no custo por lead (CPL)",
      "p5.r3": "produtividade da equipe e +37% ao ano em KPIs",
      "p5.r4": "crescimento no faturamento anual e +24% em margem",
      "p5.tags": ["Ciclo E2E", "Implantação Web", "MQL e SQL", "CAC, CPR e CPL", "UAT e Go-Live", "Orçamento e ROI"],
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
        "Geriu projetos e contas B2B e B2C, incluindo empresas com faturamento anual de R$ 12 milhões. Implantação de OKRs, Scrum e Kanban (+38% eficiência, -27% gargalos), governança com parceiros e diretoria (NPS 92, -35% churn) e expansão comercial (+45% share, +28% lucro operacional).",
      "exp.e3period": "03/2016 a 08/2020",
      "exp.e3sector": "Agência de Marketing",
      "exp.e3role": "Coordenadora de Projetos e Marketing Digital",
      "exp.e3desc":
        "Coordenação de projetos de aquisição, inbound marketing e implantação web do briefing ao lançamento com equipe de 10 profissionais (+55% produtividade, +42% leads qualificados, -28% CPL) e controle orçamentário apoiando +30% de crescimento na receita anual e +24% em margem.",
      "skills.kicker": "Competências e formação",
      "skills.title": "Rigor de gestão de projetos com domínio prático de comunicação, Martech e IA",
      "skills.c1Title": "Gestão e Coordenação de Projetos",
      "skills.c1List": [
        "Planejamento tático-operacional, planos de trabalho, escopo, roadmap, backlog e cronogramas",
        "Gestão híbrida (governança PMBOK, ciclos Scrum, fluxo Kanban e OKRs) e PMO",
        "Execução orçamentária (budget), cumprimento de prazos, SLA, Lead Time e gestão de riscos",
        "Gestão de mudanças, homologação (UAT), Go-Live e supervisão técnica de equipes",
        "Articulação com áreas internas, parceiros e fornecedores"
      ],
      "skills.c2Title": "Comunicação e Marketing Digital",
      "skills.c2List": [
        "Mídia paga (Meta Ads e Google Ads) e estratégias orgânicas",
        "Jornada completa do usuário (atração de leads, conversão, engajamento, permanência e conclusão)",
        "SEO, Inbound Marketing, Branding e gestão de conteúdo",
        "Testes A/B, otimização de funil (MQL e SQL), CAC, LTV, ROI, ROAS, CPR e CPL"
      ],
      "skills.c3Title": "Martech, CRM e Automação",
      "skills.c3List": [
        "WhatsApp Business, WhatsApp Cloud API, Zenvia, Manychat e Typebot",
        "Campanhas de disparo em massa, segmentação de bases e réguas de relacionamento",
        "Zoho CRM, Hubspot, RD Station e Salesforce",
        "N8n, Make, APIs REST e webhooks"
      ],
      "skills.c4Title": "Dados, BI e IA Aplicada",
      "skills.c4List": [
        "GA4, Google Tag Manager (GTM), Google Search Console e Pixel da Meta",
        "Looker Studio, Zoho Analytics, ClickUp, Monday e Trello",
        "IA Generativa aplicada a projetos, comunicação, automação de processos e análise de dados (Claude, OpenAI e Gemini)"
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
      "contact.copy": "Copiar",
      "contact.copied": "Copiado",
      "contact.phoneLabel": "Telefone",
      "contact.pdfLabel": "Versão em PDF",
      "contact.pdfLink": "Baixar / Ver Portfólio em PDF",
      "contact.locLabel": "Localização",
      "contact.locValue": "São Paulo, Brasil",
      "footer.right": "Portfólio de Projetos de Comunicação, Marketing Digital e Martech"
    },

    en: {
      pageTitle: "Talita Leite Silva | Communication, Digital Marketing and Martech Project Portfolio",
      metaDesc:
        "Project case studies in communication, digital marketing, Martech, CRM, WhatsApp automation and BI: initial diagnosis, 4-phase project lifecycle, governance, deliverables and measured business impact.",
      skip: "Skip to main content",
      "nav.projects": "Case Studies",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "hero.eyebrow": "Executive Project Portfolio | Case Studies",
      "hero.role": "Project Manager | Communication, Digital Marketing and Martech",
      "hero.subtitle":
        "Project Structuring | Hybrid Governance and Lifecycles | CRM, WhatsApp and Automation | BI and Performance",
      "hero.lead":
        "Over 10 years structuring and leading end-to-end projects across communication, digital marketing and marketing technology (Martech). This portfolio breaks down 5 initiatives from start to finish: the initial operational bottleneck, the 4 lifecycle phases of each project, governance routines, operational deliverables and measured business impact.",
      "hero.ctaProjects": "Explore case studies",
      "hero.ctaPdf": "Download / View PDF Portfolio",
      "hero.ctaLinkedin": "LinkedIn",
      "hero.asideLabel": "How I lead projects",
      "hero.asideTitle": "Method, Lifecycle and Delivery",
      "hero.location": "São Paulo, Brazil",
      "hero.asideK1": "Management architecture",
      "hero.asideV1": "Hybrid management: PMBOK governance (scope, budget and risks), Scrum cycles, Kanban flow and OKRs",
      "hero.asideK2": "Business domain",
      "hero.asideV2": "Communication, paid and organic media, user journey, CRM, WhatsApp Business, BI and Martech",
      "hero.asideK3": "Recent education",
      "hero.asideV3": "MBA FGV (2025), Pós-graduação em Big Data e Marketing Intelligence (PUC-PR, 2024) and MBA FIA (2023)",
      "metrics.m1": "in annual revenue and +40.9% in closed contracts through funnel restructuring",
      "metrics.m2": "in wait time and -60% in churn via WhatsApp and CRM implementation",
      "metrics.m3": "in OpEx integrating 22 systems and automating 80% of BI reports",
      "metrics.m4": "in qualified leads with a 28% reduction in cost per lead (CPL)",
      "projects.kicker": "Case studies",
      "projects.title": "How each project was structured, governed and delivered",
      "projects.desc":
        "Each case study details the initial operational diagnosis, the 4-phase project lifecycle, governance and risk management mechanisms, concrete deliverables left in production and measured business impact.",
      "projects.filterAll": "All (5)",
      "projects.filterMartech": "Martech, CRM and BI",
      "projects.filterGrowth": "Journey and Performance",
      "projects.filterPmo": "Governance and Portfolio",
      "labels.cycle": "Project lifecycle and structuring",
      "labels.scenario": "Initial scenario and challenge",
      "labels.governance": "Governance and project decisions",
      "labels.deliverables": "Deliverables left in production",
      "labels.results": "Measured impact",
      "p1.meta": "Case 01 | H8 Brasil | Cross-functional squad of 15 professionals | 2023 to 2026",
      "p1.title": "CRM Implementation and Automated Journeys on WhatsApp Business",
      "p1.badge": "Martech, CRM and Automation",
      "p1.phases": [
        {
          num: "Phase 1",
          name: "Diagnosis and Scope",
          desc: "Journey bottleneck mapping, requirements alignment with user teams, risk matrix and work plan."
        },
        {
          num: "Phase 2",
          name: "Architecture and Flows",
          desc: "Design of lifecycle communication rules, database segmentation, behavioral triggers and WhatsApp, web and Zoho CRM integrations."
        },
        {
          num: "Phase 3",
          name: "Phased Implementation",
          desc: "Technical integration sprints with ERPs and messaging channels, bulk broadcast validation and weekly schedule control."
        },
        {
          num: "Phase 4",
          name: "UAT, Go-Live and SLA",
          desc: "Functional testing with operational teams, change management, assisted production rollout and ongoing SLA and retention tracking."
        }
      ],
      "p1.obj":
        "Customer service and relationship workflows ran manually across disconnected channels, causing long wait queues, missing CRM history, lost sales opportunities and rising cancellations.",
      "p1.bullets": [
        "<strong>Scope and phased rollout:</strong> split deployment into incremental releases so critical flows went live without disrupting ongoing operations.",
        "<strong>Cross-functional technical oversight:</strong> aligned communication, operations and engineering in weekly ceremonies with clear acceptance criteria before each release.",
        "<strong>Risk and change management:</strong> established database validation routines, broadcast rules and journey friction tracking to protect retention and <strong>LTV</strong>."
      ],
      "p1.deliv":
        "Integrated omnichannel architecture (WhatsApp Business, web, Zoho CRM and ERPs), segmented automated workflows, operations playbook and SLA and retention dashboard.",
      "p1.r1": "reduction in customer service wait time",
      "p1.r2": "reduction in customer churn",
      "p1.r3": "demand for custom CRM development",
      "p1.tags": ["E2E Lifecycle", "UAT and Go-Live", "WhatsApp Business", "Zoho CRM", "Change Management", "SLA and LTV"],
      "p2.meta": "Case 02 | H8 Brasil | Annual planning and quarterly cycles | 2023 to 2026",
      "p2.title": "Omnichannel Restructuring, Budget Execution and Funnel Efficiency",
      "p2.badge": "Journey and Performance",
      "p2.phases": [
        {
          num: "Phase 1",
          name: "Funnel and Budget Audit",
          desc: "Historical cross-analysis of spend and conversion across Google Ads, Meta Ads, organic channels, referrals and offline media."
        },
        {
          num: "Phase 2",
          name: "Tactical Plan and Targets",
          desc: "Annual work plan definition, stage targets (MQL and SQL), regional budget allocation and ROI and ROAS guardrails."
        },
        {
          num: "Phase 3",
          name: "Iterative Reallocation",
          desc: "Comparative testing cycles and progressive budget shifts prioritizing regions and channels with lower CAC and CPL."
        },
        {
          num: "Phase 4",
          name: "Governance and Scale",
          desc: "Monthly executive status reports with marketing, sales and leadership to adjust direction and scale high-margin channels."
        }
      ],
      "p2.obj":
        "Media budgets were allocated without an integrated view of the journey through contract closing, producing unqualified lead volume and uneven return across channels and regions.",
      "p2.bullets": [
        "<strong>Budget risk management:</strong> set deviation thresholds for <strong>CAC, CPR and CPL</strong> with scheduled reviews to reallocate spend before waste accumulated.",
        "<strong>Cross-department alignment:</strong> connected marketing metrics (<strong>MQL</strong>) to sales qualification standards (<strong>SQL</strong> and closed contracts) inside one review committee.",
        "<strong>Data-driven prioritization:</strong> modeled regional journey behavior to concentrate investment where <strong>ROI and ROAS</strong> proved strongest."
      ],
      "p2.deliv":
        "Annual tactical-operational plan, channel and regional budget allocation matrix, MQL/SQL tracking framework and monthly executive status report cadence.",
      "p2.r1": "growth in annual revenue",
      "p2.r2": "closed contracts even with lower lead volume",
      "p2.r3": "growth driven by journey modeling",
      "p2.r4": "expansion via geographic resource prioritization",
      "p2.tags": ["Tactical-Operational Plan", "Budget Execution", "MQL and SQL", "ROI, ROAS, CAC, CPR and CPL", "Status Reports"],
      "p3.meta": "Case 03 | H8 Brasil | Cross-functional squad of 15 professionals | 2023 to 2026",
      "p3.title": "Marketing Intelligence Governance, BI and Operations Integration",
      "p3.badge": "Martech, Data and BI",
      "p3.phases": [
        {
          num: "Phase 1",
          name: "Inventory and Dependencies",
          desc: "Audit of 22 disconnected tools, 29 critical processes, manual rework bottlenecks and technical dependency map."
        },
        {
          num: "Phase 2",
          name: "PMO and Hybrid Setup",
          desc: "Roadmap structured in hybrid mode: PMBOK governance for budget and risks, Scrum for integrations and Kanban for continuous flow."
        },
        {
          num: "Phase 3",
          name: "Integration and Automation",
          desc: "System connections via REST APIs, webhooks and MCP servers with automated BI reporting and applied AI operational routines."
        },
        {
          num: "Phase 4",
          name: "Unified Control Panel",
          desc: "Adoption across squads and leadership with SLA, Lead Time indicators and early alerts for schedule or cost deviation."
        }
      ],
      "p3.obj":
        "Marketing, sales, data and engineering worked in isolated tools, consuming hours every week in manual spreadsheet consolidation and delaying risk and schedule deviation detection.",
      "p3.bullets": [
        "<strong>OpEx-driven prioritization:</strong> sequenced the backlog by connecting the highest manual-rework processes first to unlock fast financial gains.",
        "<strong>Practical hybrid cadence:</strong> combined quarterly OKRs, two-week sprints for technical releases and Kanban boards for continuous requests, tracking <strong>Lead Time</strong> and capacity.",
        "<strong>Proactive risk alerts:</strong> dashboards began flagging SLA deviations and vendor bottlenecks before they turned into project delays."
      ],
      "p3.deliv":
        "Unified BI and PMO governance panel connecting 22 systems and 29 processes, automated executive reports and documented hybrid management routines.",
      "p3.r1": "systems and processes unified in one dashboard",
      "p3.r2": "of executive management reports automated in BI",
      "p3.r3": "increase in project delivery speed",
      "p3.r4": "reduction in OpEx and -70% in manual tasks",
      "p3.tags": ["PMO Governance", "Hybrid Management", "Lead Time and SLA", "REST APIs and Webhooks", "Business Intelligence"],
      "p4.meta": "Case 04 | Eu Faço Seu Marketing | Squads of 7 to 10 professionals | 2020 to 2023",
      "p4.title": "Communication and Marketing Project Portfolio Governance (OKRs and Agile)",
      "p4.badge": "Governance and Portfolio",
      "p4.phases": [
        {
          num: "Phase 1",
          name: "Portfolio Diagnosis",
          desc: "Mapping of missed deadlines, team overload, informal scopes and root causes of cancellations across B2B and B2C accounts."
        },
        {
          num: "Phase 2",
          name: "Standardization and PMO",
          desc: "Creation of standard work plans, responsibility matrices, budget controls and clear SLA and approval gates."
        },
        {
          num: "Phase 3",
          name: "OKRs and Agile Cycles",
          desc: "Rollout of Scrum and Kanban with quarterly OKRs, balanced resource allocation and biweekly bottleneck reviews."
        },
        {
          num: "Phase 4",
          name: "Committees and Growth",
          desc: "Recurring executive committees with clients and leadership covering status reports, profitability and account expansion plans."
        }
      ],
      "p4.obj":
        "Managed B2B and B2C projects and accounts, including companies with BRL 12 million in annual revenue. Simultaneous growth across accounts created delivery bottlenecks, low schedule predictability and pressure on contract retention.",
      "p4.bullets": [
        "<strong>Scope and capacity control:</strong> implemented formal work plans and resource allocation rules to prevent commitments beyond squad capacity.",
        "<strong>Transparent stakeholder governance:</strong> standardized review committees and <strong>status reports</strong> linking deliverables, risks and financial impact for partners and executives.",
        "<strong>Data-backed commercial decisions:</strong> embedded market, competitor and margin analysis to guide account expansion and media mix."
      ],
      "p4.deliv":
        "Marketing PMO methodology, standardized Scrum and Kanban boards, quarterly OKR cadence and executive status report and margin template.",
      "p4.r1": "delivery efficiency and -27% in operational bottlenecks",
      "p4.r2": "client satisfaction with a 35% churn reduction",
      "p4.r3": "market share expansion in key segments",
      "p4.r4": "increase in operating profit",
      "p4.tags": ["PMO and Portfolio", "Scrum and Kanban", "OKRs and KPIs", "Resource Allocation", "NPS and Retention"],
      "p5.meta": "Case 05 | Med Prime | Cross-functional team of 10 professionals | 2016 to 2020",
      "p5.title": "Digital Acquisition, Content and Web Implementation Project Coordination",
      "p5.badge": "Digital Projects and Acquisition",
      "p5.phases": [
        {
          num: "Phase 1",
          name: "Briefing and Scope",
          desc: "Commercial goal alignment, scope definition, financial feasibility, budget setup and allocation of the 10-person team."
        },
        {
          num: "Phase 2",
          name: "Schedule and Production",
          desc: "Parallel coordination of content, inbound, paid media and web development tracks with deadline and dependency control."
        },
        {
          num: "Phase 3",
          name: "UAT and Go-Live",
          desc: "Functional testing (UAT), tracking validation and assisted launch of conversion pages and acquisition campaigns."
        },
        {
          num: "Phase 4",
          name: "Optimization and ROI",
          desc: "Ongoing tracking of MQL, SQL, CAC, CPR and CPL in executive status reports to refine funnels and sustain margin growth."
        }
      ],
      "p5.obj":
        "Digital campaigns and web launches suffered from rework across creative, media and tech teams, driving up cost per lead (CPL) and eroding delivery predictability and agency margin.",
      "p5.bullets": [
        "<strong>Structured delivery pipeline:</strong> standardized handoffs across briefing, production, functional testing (UAT) and Go-Live with clear owners and dates.",
        "<strong>Lead quality discipline:</strong> linked content, inbound and paid media to qualification criteria (<strong>MQL and SQL</strong>) to lower <strong>CPL</strong> without sacrificing volume.",
        "<strong>Project-level financial control:</strong> built consolidated budget, margin and feasibility reports to support commercial expansion decisions."
      ],
      "p5.deliv":
        "Standardized digital and web project pipeline, UAT and Go-Live checklist, B2B/B2C acquisition funnels and executive feasibility and margin dashboard.",
      "p5.r1": "average growth in qualified leads",
      "p5.r2": "reduction in cost per lead (CPL)",
      "p5.r3": "team productivity and +37% YoY in KPIs",
      "p5.r4": "annual revenue growth and +24% in margin",
      "p5.tags": ["E2E Lifecycle", "Web Implementation", "MQL and SQL", "CAC, CPR and CPL", "UAT and Go-Live", "Budget and ROI"],
      "exp.kicker": "Professional experience",
      "exp.title": "Over 10 years uniting project coordination, digital communication and Martech",
      "exp.e1period": "03/2023 to 10/2026",
      "exp.e1sector": "Business Intelligence | Marketing and BI Solutions",
      "exp.e1role": "Project, Operations and Digital Marketing Manager",
      "exp.e1desc":
        "Tactical-operational planning and budget execution for a 15-person cross-functional squad, omnichannel deployment on WhatsApp Business and Zoho CRM (-90% wait time, -60% churn), integration of 22 systems in BI (-50% OpEx, 80% automated reports) and funnel efficiency (+51.5% annual revenue).",
      "exp.e2period": "11/2020 to 01/2023",
      "exp.e2sector": "Marketing Agency",
      "exp.e2role": "Project and Marketing Manager",
      "exp.e2desc":
        "Managed B2B and B2C projects and accounts, including companies with BRL 12 million in annual revenue. Rollout of OKRs, Scrum and Kanban (+38% efficiency, -27% bottlenecks), governance with partners and executives (NPS 92, -35% churn) and commercial growth (+45% share, +28% operating profit).",
      "exp.e3period": "03/2016 to 08/2020",
      "exp.e3sector": "Marketing Agency",
      "exp.e3role": "Digital Marketing and Project Coordinator",
      "exp.e3desc":
        "Coordination of acquisition, inbound marketing and web implementation projects from briefing to launch with a 10-person team (+55% productivity, +42% qualified leads, -28% CPL) and budget control supporting +30% annual revenue growth and +24% margin.",
      "skills.kicker": "Skills and education",
      "skills.title": "Project management rigor paired with hands-on communication, Martech and AI",
      "skills.c1Title": "Project Management and Coordination",
      "skills.c1List": [
        "Tactical-operational planning, work plans, scope, roadmap, backlog and schedules",
        "Hybrid management (PMBOK governance, Scrum cycles, Kanban flow and OKRs) and PMO",
        "Budget execution, deadline compliance, SLA, Lead Time and risk management",
        "Change management, functional testing (UAT), Go-Live and technical team oversight",
        "Cross-functional alignment with internal teams, partners and vendors"
      ],
      "skills.c2Title": "Communication and Digital Marketing",
      "skills.c2List": [
        "Paid media (Meta Ads and Google Ads) and organic growth strategies",
        "End-to-end user journey (lead attraction, conversion, engagement, retention and completion)",
        "SEO, Inbound Marketing, Branding and content management",
        "A/B testing, funnel optimization (MQL and SQL), CAC, LTV, ROI, ROAS, CPR and CPL"
      ],
      "skills.c3Title": "Martech, CRM and Automation",
      "skills.c3List": [
        "WhatsApp Business, WhatsApp Cloud API, Zenvia, Manychat and Typebot",
        "Bulk broadcast campaigns, database segmentation and lifecycle workflows",
        "Zoho CRM, Hubspot, RD Station and Salesforce",
        "N8n, Make, REST APIs and webhooks"
      ],
      "skills.c4Title": "Data, BI and Applied AI",
      "skills.c4List": [
        "GA4, Google Tag Manager (GTM), Google Search Console and Meta Pixel",
        "Looker Studio, Zoho Analytics, ClickUp, Monday and Trello",
        "Generative AI applied to projects, communication, process automation and data analysis (Claude, OpenAI and Gemini)"
      ],
      "edu.title": "Academic background",
      "edu.items": [
        "<strong>MBA in Management: Leadership and Innovation</strong><span>FGV (Fundação Getulio Vargas) | 2025</span>",
        "<strong>Pós-graduação em Big Data e Marketing Intelligence</strong><span>PUC-PR | 2024</span>",
        "<strong>MBA in Project Management</strong><span>FIA Business School | 2023</span>",
        "<strong>Postgraduate Degree in Neuroeconomics and Consumer Neuroscience</strong><span>Instituto Brasileiro de Neuromarketing | 2021</span>",
        "<strong>Bachelor in Marketing and Advertising</strong><span>Universidade do Grande ABC | 2011</span>"
      ],
      "courses.title": "Courses and certifications",
      "courses.items": [
        "<strong>Mentorship in Marketing Analytics and Growth</strong><span>Market Masters</span>",
        "<strong>Branding (Brand Impact, Brand Insider, Branding and Data)</strong><span>Ana Couto</span>",
        "<strong>Leadership and Customer Experience</strong><span>Escola Conquer</span>",
        "<strong>Automation and AI School</strong><span>Thales Laray</span>",
        "<strong>Paid Traffic | SEO, Inbound and Funnel</strong><span>Tiago Tessmann, Rock Content and Marketing Com Digital</span>"
      ],
      "lang.title": "Languages",
      "lang.items": [
        "<strong>Portuguese</strong><span>Native</span>",
        "<strong>English</strong><span>Intermediate (advanced reading and writing; speaking in development)</span>",
        "<strong>Spanish</strong><span>Intermediate (reading, writing and listening; speaking in development)</span>"
      ],
      "contact.kicker": "Contact",
      "contact.desc":
        "Available for Project Coordination and Project Management roles at companies and marketing or advertising agencies, leading planning, operations, campaigns, accounts, branding, performance, data and growth technologies.",
      "contact.emailLabel": "Email",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.phoneLabel": "Phone",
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

    document.querySelectorAll("[data-i18n-phases]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-phases");
      const phases = dict[key];
      if (Array.isArray(phases)) {
        el.innerHTML = phases.map(function (ph, idx) {
          const midClass = idx === 1 || idx === 2 ? " is-mid" : "";
          return (
            '<div class="phase-step' + midClass + '">' +
              '<span class="phase-num">' + ph.num + "</span>" +
              '<span class="phase-name">' + ph.name + "</span>" +
              '<span class="phase-desc">' + ph.desc + "</span>" +
            "</div>"
          );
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
