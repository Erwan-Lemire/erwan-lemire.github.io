import type {
  Profile,
  Formation,
  Certification,
  Experience,
  Project,
  Skill,
  Language,
} from './profile_template';

export const profile: Profile = {
  name: 'Erwan Lemire',
  summary:
    "Diplômé en génie des technologies de l'information à l'ÉTS à Montréal, avec un profil orienté réseau et cybersécurité. J'aime structurer des solutions claires, documentées et maintenables.",
  location: 'Montréal, Québec',
  specialty: 'Réseau et cybersécurité',
  availability: "Ouvert aux opportunités, y compris à temps plein",
  email: 'erwan.lemire1@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/erwan-lemire-630675254/',
  githubUrl: 'https://github.com/Erwan-Lemire',
  cvPath: '/documents/Erwan_Lemire_CV.pdf',
};

export const formations = [
  {
    id: 'ets-bachelor' as const,
    period: '2026',
    timeline: { start: '2022-09-01', end: '2026-08-15' },
    title: "Baccalauréat en génie des technologies de l'information",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    link: 'https://www.etsmtl.ca/programmes-formations/baccalaureat-genie-des-ti',
  },
  {
    id: 'montmorency-dec' as const,
    period: '2022',
    timeline: { start: '2020-01-22', end: '2022-05-30' },
    title: "DEC en techniques de l'informatique - Spécialisation : Réseaux et sécurité informatiques",
    organization: 'Collège Montmorency',
    location: 'Laval',
    link: 'https://www.cmontmorency.qc.ca/programmes/nos-programmes-detudes/techniques/techniques-de-linformatique-specialisation-gestion-de-reseaux-informatiques/description-du-programme/',
  },
  {
    id: 'riverains-dep' as const,
    period: '2020',
    timeline: { start: '2017-08-29', end: '2020-01-09' },
    title: 'DEP en soutien informatique',
    organization: 'Centre de formation professionnelle des Riverains',
    location: 'Repentigny',
    link: 'https://lepisc.com/',
  },
] satisfies (Formation & { id: string })[];

export const certifications = [
  {
    id: 'microsoft-security' as const,
    title: 'Certificat professionnel sur les essentiels de Microsoft Security',
    issuer: 'LinkedIn Learning & Microsoft',
    date: '2026-11-06',
    link: 'https://www.linkedin.com/learning/certificates/3f8ddaa514df8ecf97906897cec90efc9898cc6e876f4d3fa3a5b2b2a7000fcc?trk=share_certificate',
  },
] satisfies (Certification & { id: string })[];

export const experiences = [
  {
    id: 'kinessor-network' as const,
    period: '2025',
    timeline: { start: '2025-09-02', end: '2025-12-18' },
    title: 'Conseiller en réseau',
    organization: 'Kinessor Groupe-Conseils',
    location: 'Montréal',
    description:
      "Stage en réseau chargé de l'intégration de solutions de documentation et d'audit réseau.",
    tasks: [
      "Déployer et migrer un wiki d'entreprise auto-hébergé pour améliorer le support et la documentation",
      "Implémenter un logiciel de supervision réseau pour la surveillance proactive",
      "Automatiser l'analyse des configurations réseaux pour l'audit",
      "Effectuer la validation et la documentation complète du câblage réseau sur site",
    ],
    type: 'stage',
  },
  {
    id: 'kinessor-telecommunications' as const,
    period: '2024',
    timeline: { start: '2024-05-06', end: '2024-08-30' },
    title: 'Conseiller en télécommunications',
    organization: 'Kinessor Groupe-Conseils',
    location: 'Montréal',
    description:
      "Stage en télécommunication chargé de l'optimisation et de la documentation des réseaux clients multisites.",
    tasks: [
      'Établir un standard de schématisation réseau pour les équipes',
      'Créer un processus de documentation logicielle structuré',
      'Assister des interventions techniques sur des réseaux clients multisites',
      "Réaliser des études de site Wi-Fi pour optimiser le déploiement des points d'accès",
    ],
    type: 'stage',
  },
  {
    id: 'loto-quebec-projects' as const,
    period: '2023',
    timeline: { start: '2023-08-28', end: '2023-12-15' },
    title: 'Chargé de projets',
    organization: 'Loto-Québec',
    location: 'Montréal',
    description:
      'Stage en gestion de projets en infrastructure TI chargé du suivi de projets TI et de la coordination des équipes techniques.',
    tasks: [
      "Coordonner un projet d'intégration au site web d'entreprise du processus de divulgation des vulnérabilités",
      "Assurer le suivi de projets d'infrastructure TI selon les pratiques PMBOK",
      "Planifier et prioriser les tâches selon les ressources, l'effort et le temps",
      "Coordonner les communications entre équipes techniques et parties prenantes",
      "Migrer des sites SharePoint",
    ],
    type: 'stage',
  },
  {
    id: 'mediavore-network' as const,
    period: '2022',
    timeline: { start: '2022-01-24', end: '2022-05-06' },
    title: 'Technicien en réseautique',
    organization: 'MEDIAVORE Interactif',
    location: 'Laval',
    description:
      "Stage de fin d'études en réseautique chargé de la cybersécurité et de l'administration des accès.",
    tasks: [
      'Développer une politique de cybersécurité et sensibiliser à la cybersécurité',
      'Effectuer une veille technologique et rechercher des solutions informatiques',
      "Administrer les accès et surveiller l'utilisation des ressources réseau (politiques AD/GP)",
      'Mettre en place un gestionnaire de mots de passe centralisé avec SSO/MFA',
      'Assurer un support technique auprès des utilisateurs',
    ],
    type: 'stage',
  },
] satisfies (Experience & { id: string })[];

export const projects = [
  {
    id: 'llm-requirements' as const,
    title: "Extraction des exigences logicielles à l'aide de LLMs",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2026',
    timeline: { start: '2026-05-04', end: '2026-08-15' },
    description:
      "Conception et développement d'un prototype web semi-automatique d'extraction d'exigences logicielles à partir de normes avioniques complexes (DO-178C, ARINC-653) à l'aide de grands modèles de langage (LLMs)",
    tasks: [
      'Analyse comparative de trois stratégies de prompting (zero-shot, few-shot et RAG) appliquées à plusieurs LLM open source (Qwen3, Llama 3), avec évaluation quantitative de la qualité, de la précision, du rappel et des coûts.',
      "Conception et développement d'une API REST avec FastAPI et d'une interface web avec React et Vite permettant de téléverser des documents, d'ajuster les prompts et de valider manuellement les exigences générées.",
    ],
    tags: ['LLM', "Python", 'FastAPI', 'React', 'Zero-shot', 'Few-shot', 'RAG', 'LM Studio', "Ollama", "HuggingFace"],
  },
  {
    id: 'oauth-identity' as const,
    title: "Module d'authentification OAuth 2.0 avec fournisseur d'identité interne",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2026',
    timeline: { start: '2026-07-10', end: '2026-08-05' },
    description:
      "Développer en Next.js/TypeScript un module d'authentification permettant à un client de s'authentifier via Google, GitHub et un fournisseur d'identité maison selon OAuth 2.0 avec PKCE, sans bibliothèque externe de cryptographie.",
    tasks: [
      "Concevoir l'IdP comme serveur d'autorisation (inscription, mots de passe hachés avec scrypt, consentement, codes d'autorisation à usage unique et à durée limitée, validation stricte de client_id/redirect_uri)",
      "Sécuriser les sessions par cookies signés HMAC-SHA-256 (HttpOnly, SameSite), protéger contre le CSRF et le rejeu (state), et documenter l'architecture par des diagrammes de classes et de séquence UML",
    ],
    tags: ['OAuth', "Python", 'Next.js', 'TypeScript', 'PKCE'],
  },
  {
    id: 'parking-threat-model' as const,
    title: "Modélisation de menaces d'une application mobile de stationnement",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2026',
    timeline: { start: '2026-06-05', end: '2026-07-10' },
    description:
      "Analyser les menaces et proposer des mesures de sécurité adaptées.",
    tasks: [
      "Élaborer un diagramme DFD avec frontières de sécurité et identifier 18 menaces selon la méthode STRIDE (usurpation de rôle, falsification du montant, exposition des données de carte et médicales, injection XML, etc.)",
      "Concevoir un mécanisme d'autorisation par code QR résistant à la falsification et au rejeu (jetons JWT signés HMAC-SHA256, identifiant unique jti, expiration de 15 minutes, validation hors ligne à la barrière) et réécrire cinq processus d'affaires en conséquence",
      "Définir 20 requis de sécurité justifiés à partir des normes OWASP ASVS et MASVS, incluant la conformité PCI-DSS (paiement via champs hébergés Moneris)",
    ],
    tags: ['OAuth', "Python", 'Next.js', 'TypeScript', 'PKCE'],
  },
  {
    id: 'network-pentest' as const,
    title: "Test d'intrusion réseau en boîte noire",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Hiver 2026',
    timeline: { start: '2026-03-27', end: '2026-04-17' },
    description:
      'Exercice complet de pentest sur deux cibles, avec reconnaissance, identification des services et exploitation de vulnérabilités critiques.',
    tasks: [
      "Reconnaissance réseau et identification des services avec Nmap et Metasploit",
      "Exploitation de 6 vulnérabilités critiques et post-exploitation",
      "Rédaction d'un rapport de test d'intrusion complet avec recommandations",
    ],
    tags: ['Pentest', 'Nmap', 'Metasploit', "Python"],
  },
  {
    id: 'weather-visualization' as const,
    title: "Application de visualisation de données météorologique",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Automne 2025',
    timeline: { start: '2025-09-02', end: '2025-12-07' },
    description:
      'Application web pour visualiser des données météorologiques en temps réel, avec interface graphique et API REST pour la récupération des données.',
    tasks: [
      'Développer une application web full-stack (HTML/CSS/JS + Express.js + MongoDB) affichant des données météorologiques historiques de stations canadiennes avec statistiques.',
      "Conception et implémentation d'un back-end REST API 3-tiers avec une base de données orientée documents et utilisant les APIs d'Environnement Canada.",
    ],
    tags: ['JavaScript', 'Express.js', 'MongoDB', 'REST API'],
  },
  {
    id: 'web-platform-plan' as const,
    title: "Plan de projet de refonte d'une plateforme web multi-service",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2025',
    // CORRIGER: Site crash quand on entre mal la date
    timeline: { start: '2025-05-01', end: '2025-08-04' },
    description:
      "Projet de refonte d'une plateforme web multi-service, incluant l'intégration de services tiers et la mise en place d'une architecture modulaire.",
    tasks: [
      "Réaliser un plan de projet itératif suivant les principes du PMBOK 6e édition pour la gestion de projet et du SWEBOK version 3.0 pour le cycle de développement logiciel",
      "Analyser les risques du projet selon un registre et une matrice décisionnelle",
    ],
    tags: ['Gestion de projet', 'PMBOK', 'SWEBOK', 'Intégration de services'],
  },
  {
    id: 'construction-equipment' as const,
    title: "Système de gestion d'équipements de chantier",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2025',
    timeline: { start: '2025-05-01', end: '2025-07-30' },
    description:
      "Application pour gérer les équipements de chantier, avec suivi des disponibilités et maintenance.",
    tasks: [
      "Identifier une opportunité d'affaires dans le secteur de la construction liée à la gestion inefficace des équipements spécialisés et concevoir une proposition de valeur structurée via un Business Model Canvas",
      "Formuler et valider des hypothèses d'affaires par des entrevues en discussion ouverte auprès d'entreprises clientes potentielles",
      "Proposer une solution SaaS combinant jetons RF, stations relais et application web/mobile pour la localisation en temps réel, la gestion de la maintenance et la conformité aux normes",
    ],
    tags: ['Gestion de projet', 'Business Model Canvas', "Analyse d'affaires"],
  },
  {
    id: 'sleeman-transformation' as const,
    title: "Plan d'action de transformation numérique des Brasseries Sleeman",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Automne 2024',
    timeline: { start: '2024-09-05', end: '2024-12-05' },
    description:
      'Plan pour la transformation numérique des Brasseries Sleeman.',
    tasks: [
      "Élaborer un plan d'action de transformation TI intégrant la blockchain au marketing et à la traçabilité. Inclue un plan directeur (modèle de TI, portefeuille de 9 projets, enveloppe budgétaire, orientations technologiques) et l’architecture d'entreprise (affaires, systèmes d'information, technologique)",
      "Modéliser l'architecture d'affaires et applicative (structure organisationnelle, matrice RACI, processus d'affaires, amélioration Six Sigma/DMAIC, service ITIL v3 de gestion des incidents, matrices Rôle/Système et Interaction applicative) et concevoir l'architecture technologique (frontend, middleware, back-end, infrastructure cloud hybride)",
      "Produire les artefacts de conception logicielle en UML (cas d'utilisation, modèle de domaine, DFD multiniveaux, stéréotypes de Jacobson) et formuler des recommandations sur la gestion des talents et l'adoption de la blockchain",
    ],
    tags: ['Gestion de projet', 'Business Model Canvas', "Analyse d'affaires"],
  },
  {
    id: 'ndn-networks' as const,
    title: "Conception et manipulation de réseaux NDN",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Hiver 2024',
    timeline: { start: '2024-03-26', end: '2024-04-16' },
    description:
      'Exercice sur la simulation de réseaux NDN.',
    tasks: [
      "Analyser le comportement d'un réseau NDN avec ndnSIM et NetAnim (tables FIB, CS et PIT, échanges d'Intérêts et de Données)",
      "Simuler une coupure de lien et ajouter des routes de secours pour assurer la livraison des données aux consommateurs",
      "Évaluer l'effet de la taille et du nombre de caches sur la latence dans la topologie Abilene (11 routeurs, 5 consommateurs) et déterminer la configuration optimale",
    ],
    tags: ['Réseau', 'Simulation', 'NDN', 'ndnSIM', 'NetAnim', 'Abilene'],
  },
] satisfies (Project & { id: string })[];

export const skills = [
  {
    id: 'cybersecurity' as const,
    title: 'Cybersécurité',
    description: 'Évaluer les risques, détecter les vulnérabilités et appliquer des mesures de sécurité pour protéger les systèmes, les accès et les données.',
    items: [
      'Analyse de vulnérabilités',
      "Tests d'intrusion",
      'PTES',
      'STRIDE',
      'OWASP',
      'MITRE ATT&CK',
      'ACL, MFA, SSO',
      'Vie privée (RGPD)',
    ],
  },
  {
    id: 'network-infrastructure' as const,
    title: 'Réseau et infrastructures TI',
    description: 'Configurer, administrer et surveiller des réseaux et des serveurs pour assurer une connectivité sécurisée, stable et performante.',
    items: [
      'Cisco IOS',
      'AD / GPO',
      'Zabbix, Obkio, iTop',
      'Linux et Windows Server',
      'VLAN, DMZ, NAT',
      "LAN / WAN",
      "Protocoles réseau (IP/TCP, UDP, DNS, DHCP, VPN, ICMP, SNMP, LDAP, SSH)",
      "Cisco Packet Tracer, Wireshark",
      "VMWare Workstation, Oracle VirtualBox, Docker, Nginx",
    ],
  },
  {
    id: 'development-automation' as const,
    title: 'Développement et automatisation',
    description: 'Développer des applications et des scripts, intégrer des systèmes et automatiser les tâches répétitives.',
    items: [
      'Java',
      'JavaScript',
      'Python',
      'PowerShell',
      'Bash',
      'HTML / CSS',
      'Cron jobs',
      'LLM APIs',
      'Git / GitHub',
    ],
  },
  {
    id: 'project-management' as const,
    title: 'Gestion de projets et documentation',
    description: 'Planifier et coordonner les projets, documenter les systèmes et les décisions, et faciliter la collaboration pour livrer des solutions claires et durables.',
    items: [
      'ITIL',
      'Méthodes cascades et agiles',
      'SCRUM',
      'PMBOK / SWEBOK',
      'JIRA / Confluence',
      'Zammad',
      'SharePoint',
      'Markdown',
      'Visio / PlantUML / Draw.io',
      'Gestion des risques',
      'Étude de faisabilité',
      'Analyse de besoins',
      "Analyse des processus d'affaires",
    ],
  },
] satisfies (Skill & { id: string })[];

export const languages = [
  {
    id: 'french' as const,
    name: 'Français',
    level: 'native',
  },
  {
    id: 'english' as const,
    name: 'Anglais',
    level: 'advanced',
  },
] satisfies (Language & { id: string })[];

export const frenchPortfolio = {
  profile,
  formations,
  certifications,
  experiences,
  projects,
  skills,
  languages,
};

