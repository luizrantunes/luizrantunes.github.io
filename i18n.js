/* Todos os textos do site, em português, inglês e espanhol.
   Chaves terminadas em ".h" aceitam <em> para o trecho em itálico. */
window.I18N = {
  /* ======================================================= PT */
  pt: {
    "meta.title": "Luiz Antunes · Senior QA Automation Engineer · Agentes de IA",
    "nav.1": "Agentes", "nav.2": "Jogo", "nav.3": "Offline", "nav.4": "Agora", "nav.5": "Auvo",
    "nav.6": "Recordes", "nav.7": "Trajetória", "nav.8": "Stack", "nav.9": "Método", "nav.10": "Certificações", "nav.11": "Contato",
    "rail.0": "Olá", "rail.next": "role", "rail.end": "fim", "rail.back": "voltar",
    "side": "O site anda de lado",

    "hero.status": "Senior QA Automation Engineer · Inmetrics",
    "hero.lead": "Engenheiro de qualidade que trata teste como produto. Monto o harness de IA para qualidade: um orquestrador no GitHub Copilot que aciona Claude e Gemini via MCP e agentes por domínio de negócio. Do card do Jira saem cenários, automações em Robot Framework e Playwright, execução e evidência. Eu valido a regra de negócio e reviso tudo antes de subir.",
    "hero.c1": "anos em tecnologia", "hero.c2": "certificações em IA desde 2025", "hero.c3": "Web · API · DB · IA",
    "hero.cta1": "Vamos conversar", "hero.cta2": "Ver os recordes →",
    "pyr.drag": "ARRASTE PARA GIRAR",
    "pyr.layers": ["Unitário · Jest", "API · Robot + contrato", "Integração · banco e filas", "E2E web · Playwright", "Regressão · Robot no CI", "Exploratório"],

    "agent.h": "Agentes de qualidade, <em>do card do Jira à evidência.</em>",
    "agent.body": "O orquestrador lê o card, a regra de negócio e o contrato da API, propõe os cenários felizes, de borda e negativos, registra no Zephyr, cria ou atualiza a automação, executa no pipeline e devolve o bug com evidência. Eu valido a regra, corto redundância e decido o que entra na regressão.",
    "agent.try": "Escolha uma regra e rode o agente.",
    "agent.rules": ["Transferência ≥ R$ 1.000 exige 2FA", "OS só fecha com assinatura e foto", "Cupom: 7 dias, 1 uso por CPF"],
    "agent.run": "Rodar agente", "agent.again": "Rodar de novo",
    "agent.k1": "cenários", "agent.k2": "specs", "agent.k3": "passou", "agent.k4": "falhou", "agent.k5": "duração",
    "agent.idle": "Aguardando uma regra de negócio.",
    "agent.log": [
      "[1/5] lendo card do Jira + regra de negócio + contrato OpenAPI ({api})",
      "[2/5] {n} cenários registrados no Zephyr: 2 de borda, 1 negativo, 1 de regressão",
      "[3/5] spec escrito: {file}",
      "[4/5] executando no CI · chromium · 4 workers",
      "[5/5] 3 passaram · 1 falhou · ciclo no Zephyr atualizado · bug aberto com evidência"
    ],
    "agent.bug": "Bug aberto",
    "agent.sev": "Severidade alta · evidência: trace.zip, video.webm, passos para reproduzir",
    "agent.bugs": ["Retomar a transferência após fechar o app pula o 2FA", "Assinatura capturada offline some após a sincronização", "Dois pedidos simultâneos aplicam o mesmo cupom"],
    "agent.note": "Simulação do fluxo real de trabalho. Nenhum dado de cliente.",

    "game.h": "Caça ao flaky. <em>Bug real, teste instável ou alarme falso?</em>",
    "game.body": "Os resultados chegam do pipeline em tempo real. Clique nos testes que falharam de verdade (+1) e nos flaky antes que sumam (+2). Clicar em teste que passou custa ponto (−1). Trinta segundos de sprint.",
    "game.k1": "pontos", "game.k2": "tempo", "game.k3": "recorde", "game.k4": "precisão",
    "game.start": "Começar a sprint", "game.again": "Nova sprint",
    "game.legend": "FAIL +1 · FLAKY +2 · PASS −1",
    "game.saved": "Recorde salvo neste navegador",
    "game.end": "Sprint encerrada: {n} pontos.", "game.rec": "Novo recorde.",
    "game.idle": "> pipeline parado. Aperte começar.",

    "off.h": "Fora do expediente. <em>Ler, correr, estudar, jogar.</em>",
    "off.body": "Curiosidade não tem horário. Foi ela que me tirou do suporte em campo e me trouxe até os agentes de IA.",
    "off.items": [
      ["ler", "O hábito que alimenta todo o resto."],
      ["correr", "Ritmo, constância e cabeça limpa."],
      ["estudar", "Sete certificações em IA em doze meses não aparecem do nada."],
      ["jogar", "Por isso tem um jogo dois painéis atrás."]
    ],
    "off.edu": "Formação", "off.e1": "Bacharelado em Tecnologia da Informação, UNINOVE (2015–2017)", "off.e2": "Comunicação Social, Publicidade e Propaganda, UNINOVE (2013–2014)",
    "off.lang": "Idiomas", "off.l": "Português nativo · Inglês profissional · Espanhol básico",

    "now.h": "Senior QA Automation Engineer na Inmetrics. <em>Desde julho de 2026, construindo o harness de IA para qualidade.</em>",
    "now.body": "Preparo o contexto, os agentes e o fluxo para que a IA trabalhe em qualidade com segurança. O GitHub Copilot no VS Code é o orquestrador e aciona Claude e Gemini via MCP, junto com agentes especializados por domínio de negócio, alimentados com a documentação e as regras do time. A partir do card, eles desenham os cenários, registram no Zephyr, criam ou atualizam as automações em Robot Framework para APIs, SQL Server e integrações, executam o ciclo e anexam as evidências. Eu valido a regra de negócio e reviso tudo antes de subir.",
    "now.s": ["Contexto do negócio", "Orquestrador + agentes", "Robot: API e banco de dados", "Ciclo e evidência no Zephyr"],
    "now.prev": "Antes: QA Automation Engineer na Auvo (2023–2026) e quatro anos na Neon, do atendimento ao QA e à engenharia de software.",
    "now.center": "Agentes de qualidade",
    "now.nodes": ["Regras de negócio", "Contratos OpenAPI", "Robot Framework", "APIs REST", "Banco de dados", "Pipeline CI/CD", "Métricas", "Jira · Zephyr"],

    "auvo.h": "Auvo Tecnologia. <em>Automação do zero e uma pipeline que se mede.</em>",
    "auvo.body": "Na Auvo, plataforma de gestão de equipes em campo, implementei a automação de testes: framework Playwright com TypeScript para web, Appium para Android e iOS e suítes de API sobre os contratos Swagger. Depois levei tudo para uma pipeline CI/CD executada por agentes, que roda a suíte a cada entrega e mede as métricas de qualidade do time.",
    "auvo.k": ["Web · Playwright + TypeScript", "Mobile · Appium Android/iOS", "API · Postman + Swagger", "CI/CD · agentes que medem"],
    "auvo.replay": "Repetir replay",
    "auvo.stages": ["checkout", "smoke de API", "E2E web", "mobile Android", "mobile iOS", "regressão", "agente de métricas"],
    "auvo.metrics": ["cobertura de fluxos críticos", "taxa de flaky", "tempo de suíte", "defeitos escapados"],
    "auvo.measured": "medido", "auvo.running": "rodando", "auvo.done": "pipeline verde · relatório publicado",

    "rec.h": "Reconhecimento e números. <em>Fatos, não adjetivos.</em>",
    "rec.big": "Sócio",
    "rec.bigd": "Sócio-embaixador da Neon em 2022, a maior premiação da empresa, depois de Destaque do Ano em 2021, por liderar melhorias culturais e técnicas que impactaram a qualidade dos produtos.",
    "rec.items": [
      ["2021", "Destaque do Ano na Neon."],
      ["12+", "Anos em tecnologia, do suporte em campo aos agentes de IA."],
      ["7", "Certificações em IA entre nov/2025 e out/2026."],
      ["4", "Certificações Anthropic: Claude Code, MCP, Agent Skills e Claude API."],
      ["Robot", "Framework na Inmetrics, com agentes automatizando APIs, banco de dados e integrações."],
      ["4", "Anos na Neon, passando por atendimento, QA e engenharia de software."]
    ],

    "path.h": "Trajetória, de 2011 até hoje. <em>Doze funções, do suporte em campo aos agentes de IA.</em>",
    "path.now": "hoje",
    "path": [
      ["Assistente administrativo", "Rotinas administrativas, documentos e operação de ERP. Primeiro emprego."],
      ["Analista de suporte de TI", "Suporte remoto e presencial, montagem e manutenção de computadores, redes e impressoras."],
      ["Fundador · especialista em TI", "Empresa própria de serviços de TI: hardware, redes e infraestrutura em nuvem com AWS e GCP."],
      ["Suporte sênior → gestor de field service", "Assumi a gestão da equipe técnica de campo: escala, prioridades e qualidade do atendimento na rua."],
      ["Analista de help desk", "Servidores Windows com AD e GPO, rotinas de backup, monitoramento com Zabbix e firewall Fortigate."],
      ["Business Analyst", "Experiência do cliente em produtos de crédito com Zendesk, Genesys e Salesforce. Aqui aprendi a dor do cliente."],
      ["QA Engineer", "App Android/iOS e backend: automações em Ruby, ciclos no Zephyr, testes de carga, performance e exploratórios. Entrei nas ideias e inovações do chatbot."],
      ["Sócio-embaixador", "Maior premiação da empresa. Disseminei a cultura e conduzi melhorias organizacionais em vários times."],
      ["Software Engineer", "APIs em C# e .NET, funções serverless em AWS Lambda com Python e testes unitários em tudo que entreguei."],
      ["QA Automation Engineer", "Automação do zero com Playwright, Appium e API. Pipeline CI/CD executada por agentes, com métricas de qualidade."],
      ["Senior QA Automation Engineer", "Robot Framework com agentes de IA automatizando APIs, banco de dados e integrações, da massa de dados à regressão. Harness de IA: Copilot orquestrando Claude e Gemini via MCP."]
    ],

    "stack.h": "Stack de trabalho. <em>Ferramentas que uso de verdade, não uma lista de desejos.</em>",
    "stack.g": { "auto": "Automação", "ai": "IA e agentes", "api": "API e dados", "ci": "CI/CD e observabilidade", "dev": "Desenvolvimento", "mgmt": "Gestão e processo" },

    "method.h": "Qualidade como sistema. <em>Quatro camadas, toda sprint.</em>",
    "method.body": "Teste bom pega o bug certo, cedo, e não quebra à toa. O resto é ruído no pipeline.",
    "method": [
      ["Mapear risco", "Regra de negócio, contrato de API e histórico de incidentes definem onde testar primeiro."],
      ["Gerar com agentes", "Agentes escrevem cenários e specs a partir das regras. Eu reviso, corto redundância e fecho as bordas."],
      ["Automatizar na camada certa", "Unitário, API e banco (Robot) onde é barato; E2E e mobile só nos fluxos críticos. Seletores estáveis e dados isolados."],
      ["Medir no pipeline", "Cada build devolve cobertura de fluxo, taxa de flaky e tempo de suíte. O que não é medido apodrece."]
    ],

    "certs.h": "Certificações. <em>Sete em IA nos últimos doze meses.</em>",
    "certs.body": "Quatro delas pela Anthropic, sobre Claude Code, Model Context Protocol, Agent Skills e a API do Claude. É a base técnica dos agentes que coloco em produção.",
    "certs.f": { "all": "todas", "ai": "IA", "qa": "qualidade", "other": "outras" },
    "certs.link": "Ver credenciais no LinkedIn ↗",

    "contact.h": "Vamos falar de qualidade <em>com agentes de IA.</em>",
    "contact.body": "Automação de testes, QA com IA, consultoria ou só trocar uma ideia. Respondo em português, inglês ou espanhol.",
    "contact.email": "E-mail", "contact.wa": "WhatsApp", "contact.wa2": "Me chame no WhatsApp", "contact.site": "Empresa",
    "foot": "São Paulo, Brasil · © 2026 Luiz Antunes · Feito à mão e testado antes de subir. Aperte / para abrir o terminal.",

    "term.title": "terminal · luiz@portfolio",
    "term.hello": "Digite help para ver os comandos.",
    "term.help": "help · whoami · skills · certs · contato · ir <0-11> · test · clear · exit",
    "term.whoami": "Luiz Antunes. Senior QA Automation Engineer na Inmetrics. Harness de IA para qualidade (Copilot, Claude, Gemini, MCP), Robot Framework, Playwright, CI/CD. São Paulo.",
    "term.unknown": "comando não encontrado: {c}. Digite help.",
    "term.go": "indo para o painel {n}…"
  },

  /* ======================================================= EN */
  en: {
    "meta.title": "Luiz Antunes · Senior QA Automation Engineer · AI agents",
    "nav.1": "Agents", "nav.2": "Game", "nav.3": "Offline", "nav.4": "Now", "nav.5": "Auvo",
    "nav.6": "Records", "nav.7": "Path", "nav.8": "Stack", "nav.9": "Method", "nav.10": "Certifications", "nav.11": "Contact",
    "rail.0": "Hello", "rail.next": "scroll", "rail.end": "end", "rail.back": "back",
    "side": "This site moves sideways",

    "hero.status": "Senior QA Automation Engineer · Inmetrics",
    "hero.lead": "A quality engineer who treats testing as a product. I build the AI harness for quality: a GitHub Copilot orchestrator that calls Claude and Gemini through MCP, plus domain-specific agents. From a Jira ticket come scenarios, Robot Framework and Playwright automation, execution and evidence. I validate the business rule and review everything before it ships.",
    "hero.c1": "years in tech", "hero.c2": "AI certifications since 2025", "hero.c3": "Web · API · DB · IA",
    "hero.cta1": "Let's talk", "hero.cta2": "See the records →",
    "pyr.drag": "DRAG TO ROTATE",
    "pyr.layers": ["Unit · Jest", "API · Robot + contract", "Integration · DB & queues", "E2E web · Playwright", "Regression · Robot in CI", "Exploratory"],

    "agent.h": "Quality agents, <em>from Jira ticket to evidence.</em>",
    "agent.body": "The orchestrator reads the ticket, the business rule and the API contract, proposes happy-path, edge and negative scenarios, registers them in Zephyr, creates or updates the automation, runs it in the pipeline and returns the bug with evidence. I validate the rule, cut redundancy and decide what goes into regression.",
    "agent.try": "Pick a rule and run the agent.",
    "agent.rules": ["Transfer ≥ R$ 1,000 requires 2FA", "Work order closes only with signature + photo", "Coupon: 7 days, 1 use per customer"],
    "agent.run": "Run agent", "agent.again": "Run again",
    "agent.k1": "scenarios", "agent.k2": "specs", "agent.k3": "passed", "agent.k4": "failed", "agent.k5": "duration",
    "agent.idle": "Waiting for a business rule.",
    "agent.log": [
      "[1/5] reading Jira ticket + business rule + OpenAPI contract ({api})",
      "[2/5] {n} scenarios registered in Zephyr: 2 edge, 1 negative, 1 regression",
      "[3/5] spec written: {file}",
      "[4/5] running in CI · chromium · 4 workers",
      "[5/5] 3 passed · 1 failed · Zephyr cycle updated · bug filed with evidence"
    ],
    "agent.bug": "Bug filed",
    "agent.sev": "High severity · evidence: trace.zip, video.webm, repro steps",
    "agent.bugs": ["Resuming a transfer after closing the app skips 2FA", "A signature captured offline disappears after sync", "Two simultaneous orders apply the same coupon"],
    "agent.note": "A simulation of the real workflow. No customer data.",

    "game.h": "Flaky hunt. <em>Real bug, unstable test or false alarm?</em>",
    "game.body": "Results stream in from the pipeline. Click tests that truly failed (+1) and flaky ones before they vanish (+2). Clicking a passing test costs a point (−1). A thirty-second sprint.",
    "game.k1": "score", "game.k2": "time", "game.k3": "best", "game.k4": "accuracy",
    "game.start": "Start the sprint", "game.again": "New sprint",
    "game.legend": "FAIL +1 · FLAKY +2 · PASS −1",
    "game.saved": "Best score saved in this browser",
    "game.end": "Sprint over: {n} points.", "game.rec": "New record.",
    "game.idle": "> pipeline idle. Press start.",

    "off.h": "Off the clock. <em>Reading, running, studying, gaming.</em>",
    "off.body": "Curiosity keeps no schedule. It took me from field support to AI agents.",
    "off.items": [
      ["reading", "The habit that feeds everything else."],
      ["running", "Pace, consistency and a clear head."],
      ["studying", "Seven AI certifications in twelve months don't happen by accident."],
      ["gaming", "Which is why there's a game two panels back."]
    ],
    "off.edu": "Education", "off.e1": "B.Sc. in Information Technology, UNINOVE (2015–2017)", "off.e2": "Social Communication, Advertising, UNINOVE (2013–2014)",
    "off.lang": "Languages", "off.l": "Portuguese native · English professional · Spanish basic",

    "now.h": "Senior QA Automation Engineer at Inmetrics. <em>Since July 2026, building the AI harness for quality.</em>",
    "now.body": "I set up the context, agents and workflow so AI can work on quality safely. GitHub Copilot in VS Code is the orchestrator and calls Claude and Gemini through MCP, along with domain-specific agents grounded in the team's documentation and rules. From a ticket, they design the scenarios, register them in Zephyr, create or update Robot Framework automation for APIs, SQL Server and integrations, run the cycle and attach the evidence. I validate the business rule and review everything before it ships.",
    "now.s": ["Business context", "Orchestrator + agents", "Robot: API and database", "Cycle and evidence in Zephyr"],
    "now.prev": "Before: QA Automation Engineer at Auvo (2023–2026) and four years at Neon, from customer service to QA to software engineering.",
    "now.center": "Quality agents",
    "now.nodes": ["Business rules", "OpenAPI contracts", "Robot Framework", "REST APIs", "Database", "CI/CD pipeline", "Metrics", "Jira · Zephyr"],

    "auvo.h": "Auvo Tecnologia. <em>Automation from scratch and a pipeline that measures itself.</em>",
    "auvo.body": "At Auvo, a field team management platform, I built test automation: a Playwright + TypeScript framework for web, Appium for Android and iOS, and API suites over the Swagger contracts. Then I moved everything into an agent-driven CI/CD pipeline that runs the suite on every release and measures the team's quality metrics.",
    "auvo.k": ["Web · Playwright + TypeScript", "Mobile · Appium Android/iOS", "API · Postman + Swagger", "CI/CD · agents that measure"],
    "auvo.replay": "Replay",
    "auvo.stages": ["checkout", "API smoke", "E2E web", "mobile Android", "mobile iOS", "regression", "metrics agent"],
    "auvo.metrics": ["critical-flow coverage", "flaky rate", "suite time", "escaped defects"],
    "auvo.measured": "measured", "auvo.running": "running", "auvo.done": "pipeline green · report published",

    "rec.h": "Recognition and numbers. <em>Facts, not adjectives.</em>",
    "rec.big": "Partner",
    "rec.bigd": "Partner Ambassador at Neon in 2022, the company's highest award, after Highlight of the Year in 2021, for leading cultural and technical improvements that raised product quality.",
    "rec.items": [
      ["2021", "Highlight of the Year at Neon."],
      ["12+", "Years in tech, from field support to AI agents."],
      ["7", "AI certifications between Nov 2025 and Oct 2026."],
      ["4", "Anthropic certifications: Claude Code, MCP, Agent Skills and the Claude API."],
      ["Robot", "Framework at Inmetrics, with agents automating APIs, databases and integrations."],
      ["4", "Years at Neon, across customer service, QA and software engineering."]
    ],

    "path.h": "My path, from 2011 to today. <em>Twelve roles, from field support to AI agents.</em>",
    "path.now": "now",
    "path": [
      ["Administrative assistant", "Administrative routines, documents and ERP operation. First job."],
      ["IT support analyst", "Remote and on-site support, building and servicing computers, networks and printers."],
      ["Founder · IT specialist", "My own IT services company: hardware, networking and cloud infrastructure on AWS and GCP."],
      ["Senior support → field service manager", "Took over the field technical team: scheduling, priorities and quality of on-site service."],
      ["Help desk analyst", "Windows servers with AD and GPO, backup routines, monitoring with Zabbix and Fortigate firewall."],
      ["Business Analyst", "Customer experience for credit products with Zendesk, Genesys and Salesforce. Where I learned the customer's pain."],
      ["QA Engineer", "Android/iOS app and backend: Ruby automation, Zephyr cycles, load, performance and exploratory testing. Part of the ideas and innovation behind the chatbot."],
      ["Partner Ambassador", "The company's highest award. Spread the culture and drove organizational improvements across teams."],
      ["Software Engineer", "APIs in C# and .NET, serverless functions on AWS Lambda with Python, and unit tests on everything I shipped."],
      ["QA Automation Engineer", "Automation from scratch with Playwright, Appium and API. Agent-driven CI/CD pipeline with quality metrics."],
      ["Senior QA Automation Engineer", "Robot Framework with AI agents automating APIs, databases and integrations, from test data to regression. AI harness: Copilot orchestrating Claude and Gemini through MCP."]
    ],

    "stack.h": "Working stack. <em>Tools I actually use, not a wish list.</em>",
    "stack.g": { "auto": "Automation", "ai": "AI and agents", "api": "API and data", "ci": "CI/CD and observability", "dev": "Development", "mgmt": "Management and process" },

    "method.h": "Quality as a system. <em>Four layers, every sprint.</em>",
    "method.body": "A good test catches the right bug, early, and doesn't break for no reason. Everything else is pipeline noise.",
    "method": [
      ["Map the risk", "Business rules, API contracts and incident history decide where to test first."],
      ["Generate with agents", "Agents write scenarios and specs from the rules. I review, cut redundancy and close the edges."],
      ["Automate at the right layer", "Unit, API and database (Robot) where it's cheap; E2E and mobile only for critical flows. Stable selectors, isolated data."],
      ["Measure in the pipeline", "Every build returns flow coverage, flaky rate and suite time. What isn't measured rots."]
    ],

    "certs.h": "Certifications. <em>Seven in AI over the last twelve months.</em>",
    "certs.body": "Four of them from Anthropic, on Claude Code, the Model Context Protocol, Agent Skills and the Claude API. The technical base of the agents I put into production.",
    "certs.f": { "all": "all", "ai": "AI", "qa": "quality", "other": "other" },
    "certs.link": "See credentials on LinkedIn ↗",

    "contact.h": "Let's talk about quality <em>with AI agents.</em>",
    "contact.body": "Test automation, AI-driven QA, consulting or just swapping ideas. I reply in Portuguese, English or Spanish.",
    "contact.email": "Email", "contact.wa": "WhatsApp", "contact.wa2": "Message me on WhatsApp", "contact.site": "Company",
    "foot": "São Paulo, Brazil · © 2026 Luiz Antunes · Handmade and tested before shipping. Press / to open the terminal.",

    "term.title": "terminal · luiz@portfolio",
    "term.hello": "Type help to see the commands.",
    "term.help": "help · whoami · skills · certs · contact · go <0-11> · test · clear · exit",
    "term.whoami": "Luiz Antunes. Senior QA Automation Engineer at Inmetrics. AI harness for quality (Copilot, Claude, Gemini, MCP), Robot Framework, Playwright, CI/CD. São Paulo.",
    "term.unknown": "command not found: {c}. Type help.",
    "term.go": "going to panel {n}…"
  },

  /* ======================================================= ES */
  es: {
    "meta.title": "Luiz Antunes · Senior QA Automation Engineer · Agentes de IA",
    "nav.1": "Agentes", "nav.2": "Juego", "nav.3": "Offline", "nav.4": "Ahora", "nav.5": "Auvo",
    "nav.6": "Récords", "nav.7": "Trayectoria", "nav.8": "Stack", "nav.9": "Método", "nav.10": "Certificaciones", "nav.11": "Contacto",
    "rail.0": "Hola", "rail.next": "desliza", "rail.end": "fin", "rail.back": "volver",
    "side": "El sitio anda de lado",

    "hero.status": "Senior QA Automation Engineer · Inmetrics",
    "hero.lead": "Ingeniero de calidad que trata las pruebas como producto. Armo el harness de IA para calidad: un orquestador en GitHub Copilot que invoca a Claude y Gemini vía MCP y agentes por dominio de negocio. Del ticket de Jira salen escenarios, automatizaciones en Robot Framework y Playwright, ejecución y evidencia. Yo valido la regla de negocio y reviso todo antes de publicar.",
    "hero.c1": "años en tecnología", "hero.c2": "certificaciones en IA desde 2025", "hero.c3": "Web · API · DB · IA",
    "hero.cta1": "Hablemos", "hero.cta2": "Ver los récords →",
    "pyr.drag": "ARRASTRA PARA GIRAR",
    "pyr.layers": ["Unitario · Jest", "API · Robot + contrato", "Integración · base y colas", "E2E web · Playwright", "Regresión · Robot en CI", "Exploratorio"],

    "agent.h": "Agentes de calidad, <em>del ticket de Jira a la evidencia.</em>",
    "agent.body": "El orquestador lee el ticket, la regla de negocio y el contrato de la API, propone escenarios felices, de borde y negativos, los registra en Zephyr, crea o actualiza la automatización, la ejecuta en el pipeline y devuelve el bug con evidencia. Yo valido la regla, recorto redundancia y decido qué entra en la regresión.",
    "agent.try": "Elige una regla y ejecuta el agente.",
    "agent.rules": ["Transferencia ≥ R$ 1.000 exige 2FA", "La orden solo cierra con firma y foto", "Cupón: 7 días, 1 uso por cliente"],
    "agent.run": "Ejecutar agente", "agent.again": "Ejecutar de nuevo",
    "agent.k1": "escenarios", "agent.k2": "specs", "agent.k3": "pasaron", "agent.k4": "fallaron", "agent.k5": "duración",
    "agent.idle": "Esperando una regla de negocio.",
    "agent.log": [
      "[1/5] leyendo ticket de Jira + regla de negocio + contrato OpenAPI ({api})",
      "[2/5] {n} escenarios registrados en Zephyr: 2 de borde, 1 negativo, 1 de regresión",
      "[3/5] spec escrito: {file}",
      "[4/5] ejecutando en CI · chromium · 4 workers",
      "[5/5] 3 pasaron · 1 falló · ciclo en Zephyr actualizado · bug abierto con evidencia"
    ],
    "agent.bug": "Bug abierto",
    "agent.sev": "Severidad alta · evidencia: trace.zip, video.webm, pasos para reproducir",
    "agent.bugs": ["Retomar la transferencia tras cerrar la app salta el 2FA", "La firma capturada offline desaparece tras sincronizar", "Dos pedidos simultáneos aplican el mismo cupón"],
    "agent.note": "Simulación del flujo real de trabajo. Sin datos de clientes.",

    "game.h": "Caza del flaky. <em>¿Bug real, prueba inestable o falsa alarma?</em>",
    "game.body": "Los resultados llegan del pipeline en tiempo real. Haz clic en las pruebas que fallaron de verdad (+1) y en las flaky antes de que desaparezcan (+2). Hacer clic en una que pasó resta un punto (−1). Treinta segundos de sprint.",
    "game.k1": "puntos", "game.k2": "tiempo", "game.k3": "récord", "game.k4": "precisión",
    "game.start": "Empezar el sprint", "game.again": "Nuevo sprint",
    "game.legend": "FAIL +1 · FLAKY +2 · PASS −1",
    "game.saved": "Récord guardado en este navegador",
    "game.end": "Sprint terminado: {n} puntos.", "game.rec": "Nuevo récord.",
    "game.idle": "> pipeline detenido. Pulsa empezar.",

    "off.h": "Fuera de horario. <em>Leer, correr, estudiar, jugar.</em>",
    "off.body": "La curiosidad no tiene horario. Me sacó del soporte en campo y me trajo a los agentes de IA.",
    "off.items": [
      ["leer", "El hábito que alimenta todo lo demás."],
      ["correr", "Ritmo, constancia y la mente despejada."],
      ["estudiar", "Siete certificaciones en IA en doce meses no salen de la nada."],
      ["jugar", "Por eso hay un juego dos paneles atrás."]
    ],
    "off.edu": "Formación", "off.e1": "Licenciatura en Tecnología de la Información, UNINOVE (2015–2017)", "off.e2": "Comunicación Social, Publicidad, UNINOVE (2013–2014)",
    "off.lang": "Idiomas", "off.l": "Portugués nativo · Inglés profesional · Español básico",

    "now.h": "Senior QA Automation Engineer en Inmetrics. <em>Desde julio de 2026, construyendo el harness de IA para calidad.</em>",
    "now.body": "Preparo el contexto, los agentes y el flujo para que la IA trabaje en calidad de forma segura. GitHub Copilot en VS Code es el orquestador e invoca a Claude y Gemini vía MCP, junto con agentes especializados por dominio de negocio, alimentados con la documentación y las reglas del equipo. A partir del ticket, diseñan los escenarios, los registran en Zephyr, crean o actualizan las automatizaciones en Robot Framework para APIs, SQL Server e integraciones, ejecutan el ciclo y adjuntan las evidencias. Yo valido la regla de negocio y reviso todo antes de publicar.",
    "now.s": ["Contexto del negocio", "Orquestador + agentes", "Robot: API y base de datos", "Ciclo y evidencia en Zephyr"],
    "now.prev": "Antes: QA Automation Engineer en Auvo (2023–2026) y cuatro años en Neon, de atención al cliente a QA y a ingeniería de software.",
    "now.center": "Agentes de calidad",
    "now.nodes": ["Reglas de negocio", "Contratos OpenAPI", "Robot Framework", "APIs REST", "Base de datos", "Pipeline CI/CD", "Métricas", "Jira · Zephyr"],

    "auvo.h": "Auvo Tecnologia. <em>Automatización desde cero y un pipeline que se mide.</em>",
    "auvo.body": "En Auvo, plataforma de gestión de equipos en campo, implementé la automatización de pruebas: framework Playwright con TypeScript para web, Appium para Android e iOS y suites de API sobre los contratos Swagger. Luego llevé todo a un pipeline CI/CD ejecutado por agentes, que corre la suite en cada entrega y mide las métricas de calidad del equipo.",
    "auvo.k": ["Web · Playwright + TypeScript", "Mobile · Appium Android/iOS", "API · Postman + Swagger", "CI/CD · agentes que miden"],
    "auvo.replay": "Repetir replay",
    "auvo.stages": ["checkout", "smoke de API", "E2E web", "mobile Android", "mobile iOS", "regresión", "agente de métricas"],
    "auvo.metrics": ["cobertura de flujos críticos", "tasa de flaky", "tiempo de suite", "defectos escapados"],
    "auvo.measured": "medido", "auvo.running": "corriendo", "auvo.done": "pipeline verde · reporte publicado",

    "rec.h": "Reconocimiento y números. <em>Hechos, no adjetivos.</em>",
    "rec.big": "Socio",
    "rec.bigd": "Socio Embajador de Neon en 2022, el mayor premio de la empresa, después de Destacado del Año en 2021, por liderar mejoras culturales y técnicas que elevaron la calidad de los productos.",
    "rec.items": [
      ["2021", "Destacado del Año en Neon."],
      ["12+", "Años en tecnología, del soporte en campo a los agentes de IA."],
      ["7", "Certificaciones en IA entre nov/2025 y oct/2026."],
      ["4", "Certificaciones Anthropic: Claude Code, MCP, Agent Skills y la API de Claude."],
      ["Robot", "Framework en Inmetrics, con agentes automatizando APIs, bases de datos e integraciones."],
      ["4", "Años en Neon, pasando por atención al cliente, QA e ingeniería de software."]
    ],

    "path.h": "Trayectoria, de 2011 a hoy. <em>Doce funciones, del soporte en campo a los agentes de IA.</em>",
    "path.now": "hoy",
    "path": [
      ["Asistente administrativo", "Rutinas administrativas, documentos y operación de ERP. Primer empleo."],
      ["Analista de soporte de TI", "Soporte remoto y presencial, armado y mantenimiento de computadoras, redes e impresoras."],
      ["Fundador · especialista en TI", "Empresa propia de servicios de TI: hardware, redes e infraestructura en la nube con AWS y GCP."],
      ["Soporte sénior → gerente de field service", "Asumí la gestión del equipo técnico de campo: turnos, prioridades y calidad de la atención en la calle."],
      ["Analista de help desk", "Servidores Windows con AD y GPO, rutinas de backup, monitoreo con Zabbix y firewall Fortigate."],
      ["Business Analyst", "Experiencia del cliente en productos de crédito con Zendesk, Genesys y Salesforce. Aquí aprendí el dolor del cliente."],
      ["QA Engineer", "App Android/iOS y backend: automatización en Ruby, ciclos en Zephyr, pruebas de carga, rendimiento y exploratorias. Participé en las ideas e innovaciones del chatbot."],
      ["Socio Embajador", "El mayor premio de la empresa. Difundí la cultura e impulsé mejoras organizacionales en varios equipos."],
      ["Software Engineer", "APIs en C# y .NET, funciones serverless en AWS Lambda con Python y pruebas unitarias en todo lo que entregué."],
      ["QA Automation Engineer", "Automatización desde cero con Playwright, Appium y API. Pipeline CI/CD ejecutado por agentes, con métricas de calidad."],
      ["Senior QA Automation Engineer", "Robot Framework con agentes de IA automatizando APIs, bases de datos e integraciones, de los datos de prueba a la regresión. Harness de IA: Copilot orquestando Claude y Gemini vía MCP."]
    ],

    "stack.h": "Stack de trabajo. <em>Herramientas que uso de verdad, no una lista de deseos.</em>",
    "stack.g": { "auto": "Automatización", "ai": "IA y agentes", "api": "API y datos", "ci": "CI/CD y observabilidad", "dev": "Desarrollo", "mgmt": "Gestión y proceso" },

    "method.h": "Calidad como sistema. <em>Cuatro capas, cada sprint.</em>",
    "method.body": "Una buena prueba atrapa el bug correcto, temprano, y no se rompe sin motivo. Lo demás es ruido en el pipeline.",
    "method": [
      ["Mapear el riesgo", "Reglas de negocio, contrato de API e historial de incidentes definen dónde probar primero."],
      ["Generar con agentes", "Los agentes escriben escenarios y specs desde las reglas. Yo reviso, recorto redundancia y cierro los bordes."],
      ["Automatizar en la capa correcta", "Unitario, API y base de datos (Robot) donde es barato; E2E y mobile solo en flujos críticos. Selectores estables y datos aislados."],
      ["Medir en el pipeline", "Cada build devuelve cobertura de flujo, tasa de flaky y tiempo de suite. Lo que no se mide se pudre."]
    ],

    "certs.h": "Certificaciones. <em>Siete en IA en los últimos doce meses.</em>",
    "certs.body": "Cuatro de ellas de Anthropic, sobre Claude Code, Model Context Protocol, Agent Skills y la API de Claude. Es la base técnica de los agentes que pongo en producción.",
    "certs.f": { "all": "todas", "ai": "IA", "qa": "calidad", "other": "otras" },
    "certs.link": "Ver credenciales en LinkedIn ↗",

    "contact.h": "Hablemos de calidad <em>con agentes de IA.</em>",
    "contact.body": "Automatización de pruebas, QA con IA, consultoría o simplemente intercambiar ideas. Respondo en portugués, inglés o español.",
    "contact.email": "E-mail", "contact.wa": "WhatsApp", "contact.wa2": "Escríbeme por WhatsApp", "contact.site": "Empresa",
    "foot": "São Paulo, Brasil · © 2026 Luiz Antunes · Hecho a mano y probado antes de publicar. Pulsa / para abrir la terminal.",

    "term.title": "terminal · luiz@portfolio",
    "term.hello": "Escribe help para ver los comandos.",
    "term.help": "help · whoami · skills · certs · contacto · ir <0-11> · test · clear · exit",
    "term.whoami": "Luiz Antunes. Senior QA Automation Engineer en Inmetrics. Harness de IA para calidad (Copilot, Claude, Gemini, MCP), Robot Framework, Playwright, CI/CD. São Paulo.",
    "term.unknown": "comando no encontrado: {c}. Escribe help.",
    "term.go": "yendo al panel {n}…"
  }
};
