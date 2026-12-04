// data/profile2.ts
// ============= DATA / EXEMPLE =============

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
  availability: "Ouvert aux opportunités de fin d'études et d'entrée en poste",
  email: 'erwan.lemire1@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/erwan-lemire-630675254/',
  githubUrl: 'https://github.com/Erwan-Lemire',
  cvPath: '/documents/Erwan_Lemire_CV.pdf',
};

export const formations: Formation[] = [
  {
    period: '2026',
    title: "Baccalauréat en génie des technologies de l'information",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
  },
  {
    period: '2022',
    title: "DEC en techniques de l'informatique - Spécialisation : Réseaux et sécurité informatiques",
    organization: 'Collège Montmorency',
    location: 'Laval',
  },
  {
    period: '2020',
    title: 'DEP en soutien informatique',
    organization: 'Centre de formation professionnelle des Riverains',
    location: 'Repentigny',
  },
];

export const certifications: Certification[] = [
  {
    title: 'Certificat professionnel sur les essentiels de Microsoft Security',
    issuer: 'LinkedIn Learning & Microsoft',
    date: '2026-11-06',
    link: 'https://www.linkedin.com/learning/certificates/3f8ddaa514df8ecf97906897cec90efc9898cc6e876f4d3fa3a5b2b2a7000fcc?trk=share_certificate',
  },
];

export const experiences: Experience[] = [
  {
    period: '2025',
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
    period: '2024',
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
    period: '2023',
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
    period: '2022',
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
];

export const projects: Project[] = [
  {
    title: "Extraction des exigences logicielles à l'aide de LLMs",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2026',
    description:
      "Conception et développement d'un prototype web semi-automatique d'extraction d'exigences logicielles à partir de normes avioniques complexes (DO-178C, ARINC-653) à l'aide de grands modèles de langage (LLMs)",
    tasks: [
      'Analyse comparative de trois stratégies de prompting (zero-shot, few-shot et RAG) appliquées à plusieurs LLM open source (Qwen3, Llama 3), avec évaluation quantitative de la qualité, de la précision, du rappel et des coûts.',
      "Conception et développement d'une API REST avec FastAPI et d'une interface web avec React et Vite permettant de téléverser des documents, d'ajuster les prompts et de valider manuellement les exigences générées.",
    ],
    tags: ['LLM', "Python", 'FastAPI', 'React', 'Zero-shot', 'Few-shot', 'RAG', 'LM Studio', "Ollama", "HuggingFace"],
  },
  {
    title: "Module d'authentification OAuth 2.0 avec fournisseur d'identité interne",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2026',
    description:
      "Développer en Next.js/TypeScript un module d'authentification permettant à un client de s'authentifier via Google, GitHub et un fournisseur d'identité maison selon OAuth 2.0 avec PKCE, sans bibliothèque externe de cryptographie.",
    tasks: [
      "Concevoir l'IdP comme serveur d'autorisation (inscription, mots de passe hachés avec scrypt, consentement, codes d'autorisation à usage unique et à durée limitée, validation stricte de client_id/redirect_uri)",
      "Sécuriser les sessions par cookies signés HMAC-SHA-256 (HttpOnly, SameSite), protéger contre le CSRF et le rejeu (state), et documenter l'architecture par des diagrammes de classes et de séquence UML",
    ],
    tags: ['OAuth', "Python", 'Next.js', 'TypeScript', 'PKCE'],
  },
  {
    title: "Modélisation de menaces d'une application mobile de stationnement",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2026',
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
    title: "Test d'intrusion réseau en boîte noire",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Hiver 2026',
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
    title: "Application de visualisation de données météorologique",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Automne 2025',
    description:
      'Application web pour visualiser des données météorologiques en temps réel, avec interface graphique et API REST pour la récupération des données.',
    tasks: [
      'Développer une application web full-stack (HTML/CSS/JS + Express.js + MongoDB) affichant des données météorologiques historiques de stations canadiennes avec statistiques.',
      "Conception et implémentation d'un back-end REST API 3-tiers avec une base de données orientée documents et utilisant les APIs d'Environnement Canada.",
    ],
    tags: ['JavaScript', 'Express.js', 'MongoDB', 'REST API'],
  },
  {
    title: "Plan de projet de refonte d'une plateforme web multi-service",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2025',
    description:
      "Projet de refonte d'une plateforme web multi-service, incluant l'intégration de services tiers et la mise en place d'une architecture modulaire.",
    tasks: [
      "Réaliser un plan de projet itératif suivant les principes du PMBOK 6e édition pour la gestion de projet et du SWEBOK version 3.0 pour le cycle de développement logiciel",
      "Analyser les risques du projet selon un registre et une matrice décisionnelle",
    ],
    tags: ['Gestion de projet', 'PMBOK', 'SWEBOK', 'Intégration de services'],
  },
  {
    title: "Système de gestion d'équipements de chantier",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Été 2025',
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
    title: "Plan d'action de transformation numérique des Brasseries Sleeman",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Automne 2024',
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
    title: "Conception et manipulation de réseaux NDN",
    organization: 'École de technologie supérieure',
    location: 'Montréal',
    period: 'Hiver 2024',
    description:
      'Exercice sur la simulation de réseaux NDN.',
    tasks: [
      "Analyser le comportement d'un réseau NDN avec ndnSIM et NetAnim (tables FIB, CS et PIT, échanges d'Intérêts et de Données)",
      "Simuler une coupure de lien et ajouter des routes de secours pour assurer la livraison des données aux consommateurs",
      "Évaluer l'effet de la taille et du nombre de caches sur la latence dans la topologie Abilene (11 routeurs, 5 consommateurs) et déterminer la configuration optimale",
    ],
    tags: ['Réseau', 'Simulation', 'NDN', 'ndnSIM', 'NetAnim', 'Abilene'],
  },
];

export const skills: Skill[] = [
  {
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
];

export const languages: Language[] = [
  {
    name: 'Français',
    level: 'native',
  },
  {
    name: 'Anglais',
    level: 'advanced',
  },
];

export const allData = {
  profile,
  formations,
  certifications,
  experiences,
  projects,
  skills,
  languages,
};

const englishProfile: Profile = {
  ...profile,
  summary:
    "Information Technology Engineering graduate from ÉTS in Montréal, with a focus on networking and cybersecurity. I enjoy structuring clear, documented, and maintainable solutions.",
  specialty: 'Networking and cybersecurity',
  availability: 'Open to graduating-student and entry-level opportunities',
};

const englishFormations: Formation[] = formations.map((item, index) => ({
  ...item,
  ...[
    { title: "Bachelor's in Information Technology Engineering" },
    { title: 'DEC in Computer Science — Networking and Computer Security specialization' },
    { title: 'DEP in Computer Support' },
  ][index],
}));

const englishCertifications: Certification[] = certifications.map((item, index) => ({
  ...item,
  title: ['Microsoft Security Essentials Professional Certificate'][index],
}));

const englishExperiences: Experience[] = experiences.map((item, index) => ({
  ...item,
  ...[
    {
      title: 'Network Consultant',
      description:
        'Network internship focused on integrating network documentation and audit solutions.',
      tasks: [
        'Deploy and migrate a self-hosted company wiki to improve support and documentation',
        'Implement network monitoring software for proactive surveillance',
        'Automate network configuration analysis for auditing',
        'Validate and fully document the on-site network cabling',
      ],
    },
    {
      title: 'Telecommunications Consultant',
      description:
        'Telecommunications internship focused on optimizing and documenting client multisite networks.',
      tasks: [
        'Establish a network diagramming standard for teams',
        'Create a structured software documentation process',
        'Assist with technical interventions on client multisite networks',
        'Perform Wi-Fi site surveys to optimize access-point deployment',
      ],
    },
    {
      title: 'Project Coordinator',
      description:
        'IT infrastructure project management internship focused on monitoring projects and coordinating technical teams.',
      tasks: [
        'Coordinate a project integrating the vulnerability disclosure process into the company website',
        'Track IT infrastructure projects according to PMBOK practices',
        'Plan and prioritize tasks according to resources, effort, and time',
        'Coordinate communications between technical teams and stakeholders',
        'Migrate SharePoint sites',
      ],
    },
    {
      title: 'Networking Technician',
      description:
        'End-of-studies networking internship focused on cybersecurity and access administration.',
      tasks: [
        'Develop a cybersecurity policy and deliver cybersecurity awareness training',
        'Conduct technology monitoring and research IT solutions',
        'Administer access and monitor network resource usage (AD/GP policies)',
        'Deploy a centralized password manager with SSO/MFA',
        'Provide technical support to users',
      ],
    },
  ][index],
}));

const englishProjects: Project[] = projects.map((item, index) => ({
  ...item,
  ...[
    {
      period: 'Summer 2026',
      title: 'Software Requirements Extraction Using LLMs',
      description:
        'Designed and developed a semi-automated web prototype for extracting software requirements from complex avionics standards (DO-178C, ARINC-653) using large language models (LLMs).',
      tasks: [
        'Compared three prompting strategies (zero-shot, few-shot, and RAG) across several open-source LLMs (Qwen3, Llama 3), with quantitative evaluation of quality, precision, recall, and costs.',
        'Designed and developed a FastAPI REST API and a React/Vite web interface for uploading documents, adjusting prompts, and manually validating generated requirements.',
      ],
      tags: ['LLM', 'Python', 'FastAPI', 'React', 'Zero-shot', 'Few-shot', 'RAG', 'LM Studio', 'Ollama', 'Hugging Face'],
    },
    {
      period: 'Summer 2026',
      title: 'OAuth 2.0 Authentication Module with an Internal Identity Provider',
      description:
        'Developed a Next.js/TypeScript authentication module allowing a client to sign in through Google, GitHub, and an in-house identity provider using OAuth 2.0 with PKCE, without an external cryptography library.',
      tasks: [
        'Designed the IdP as an authorization server (registration, passwords hashed with scrypt, consent, single-use short-lived authorization codes, and strict client_id/redirect_uri validation).',
        'Secured sessions with signed HMAC-SHA-256 cookies (HttpOnly, SameSite), protected against CSRF and replay attacks (state), and documented the architecture with UML class and sequence diagrams.',
      ],
      tags: ['OAuth', 'Python', 'Next.js', 'TypeScript', 'PKCE'],
    },
    {
      period: 'Summer 2026',
      title: 'Threat Modeling for a Mobile Parking Application',
      description: 'Analyzed threats and proposed appropriate security controls.',
      tasks: [
        'Created a DFD with trust boundaries and identified 18 threats using STRIDE (role spoofing, amount tampering, card and medical data exposure, XML injection, and more).',
        'Designed a QR-code authorization mechanism resistant to tampering and replay (HMAC-SHA256-signed JWTs, unique jti identifier, 15-minute expiry, and offline gate validation), then rewrote five business processes accordingly.',
        'Defined 20 justified security requirements from OWASP ASVS and MASVS, including PCI-DSS compliance (payments through Moneris hosted fields).',
      ],
      tags: ['OAuth', 'Python', 'Next.js', 'TypeScript', 'PKCE'],
    },
    {
      period: 'Winter 2026',
      title: 'Black-Box Network Penetration Test',
      description:
        'Completed a full pentest against two targets, including reconnaissance, service identification, and exploitation of critical vulnerabilities.',
      tasks: [
        'Performed network reconnaissance and service identification with Nmap and Metasploit',
        'Exploited six critical vulnerabilities and conducted post-exploitation',
        'Wrote a complete penetration-test report with recommendations',
      ],
      tags: ['Penetration testing', 'Nmap', 'Metasploit', 'Python'],
    },
    {
      period: 'Fall 2025',
      title: 'Weather Data Visualization Application',
      description:
        'Built a web application to visualize real-time weather data, with a graphical interface and REST API for data retrieval.',
      tasks: [
        'Developed a full-stack web application (HTML/CSS/JS + Express.js + MongoDB) displaying historical weather data and statistics from Canadian stations.',
        'Designed and implemented a three-tier REST back end with a document database using Environment Canada APIs.',
      ],
      tags: ['JavaScript', 'Express.js', 'MongoDB', 'REST API'],
    },
    {
      period: 'Summer 2025',
      title: 'Multi-Service Web Platform Redesign Project Plan',
      description:
        'Planned the redesign of a multi-service web platform, including third-party service integration and a modular architecture.',
      tasks: [
        'Created an iterative project plan following PMBOK 6th Edition project-management principles and SWEBOK 3.0 software-development lifecycle guidance.',
        'Analyzed project risks with a register and decision matrix.',
      ],
      tags: ['Project management', 'PMBOK', 'SWEBOK', 'Service integration'],
    },
    {
      period: 'Summer 2025',
      title: 'Construction Equipment Management System',
      description:
        'Designed an application for managing construction equipment, including availability and maintenance tracking.',
      tasks: [
        'Identified a construction-sector business opportunity related to inefficient specialized-equipment management and developed a structured value proposition with a Business Model Canvas.',
        'Formulated and validated business hypotheses through open discussions with potential customer companies.',
        'Proposed a SaaS solution combining RFID tokens, relay stations, and a web/mobile application for real-time location, maintenance management, and standards compliance.',
      ],
      tags: ['Project management', 'Business Model Canvas', 'Business analysis'],
    },
    {
      period: 'Fall 2024',
      title: 'Digital Transformation Action Plan for Sleeman Breweries',
      description: 'Prepared an action plan for Sleeman Breweries’ digital transformation.',
      tasks: [
        'Developed an IT transformation action plan integrating blockchain into marketing and traceability, including a strategic plan (IT model, nine-project portfolio, budget envelope, and technology directions) and enterprise architecture (business, information systems, and technology).',
        'Modeled business and application architecture (organizational structure, RACI matrix, business processes, Six Sigma/DMAIC improvement, ITIL v3 incident-management service, role/system matrices, and application interactions) and designed the technology architecture (front end, middleware, back end, and hybrid cloud infrastructure).',
        'Produced UML software-design artifacts (use cases, domain model, multilevel DFD, and Jacobson stereotypes) and made recommendations for talent management and blockchain adoption.',
      ],
      tags: ['Project management', 'Business Model Canvas', 'Business analysis'],
    },
    {
      period: 'Winter 2024',
      title: 'Design and Simulation of NDN Networks',
      description: 'Conducted an exercise in NDN network simulation.',
      tasks: [
        'Analyzed an NDN network with ndnSIM and NetAnim (FIB, CS, and PIT tables, plus Interest and Data exchanges).',
        'Simulated a link outage and added backup routes to ensure data delivery to consumers.',
        'Evaluated the effect of cache size and count on latency in the Abilene topology (11 routers and 5 consumers) and determined the optimal configuration.',
      ],
      tags: ['Networking', 'Simulation', 'NDN', 'ndnSIM', 'NetAnim', 'Abilene'],
    },
  ][index],
}));

const englishSkills: Skill[] = skills.map((item, index) => ({
  ...item,
  ...[
    {
      title: 'Cybersecurity',
      description:
        'Assess risks, detect vulnerabilities, and apply security controls to protect systems, access, and data.',
      items: [
        'Vulnerability analysis',
        'Penetration testing',
        'PTES',
        'STRIDE',
        'OWASP',
        'MITRE ATT&CK',
        'ACL, MFA, SSO',
        'Privacy (GDPR)',
      ],
    },
    {
      title: 'Networking and IT Infrastructure',
      description:
        'Configure, administer, and monitor networks and servers to provide secure, stable, high-performance connectivity.',
      items: [
        'Cisco IOS',
        'AD / GPO',
        'Zabbix, Obkio, iTop',
        'Linux and Windows Server',
        'VLAN, DMZ, NAT',
        'LAN / WAN',
        'Network protocols (IP/TCP, UDP, DNS, DHCP, VPN, ICMP, SNMP, LDAP, SSH)',
        'Cisco Packet Tracer, Wireshark',
        'VMware Workstation, Oracle VirtualBox, Docker, Nginx',
      ],
    },
    {
      title: 'Development and Automation',
      description:
        'Develop applications and scripts, integrate systems, and automate repetitive tasks.',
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
      title: 'Project Management and Documentation',
      description:
        'Plan and coordinate projects, document systems and decisions, and facilitate collaboration to deliver clear, lasting solutions.',
      items: [
        'ITIL',
        'Waterfall and Agile methodologies',
        'SCRUM',
        'PMBOK / SWEBOK',
        'JIRA / Confluence',
        'Zammad',
        'SharePoint',
        'Markdown',
        'Visio / PlantUML / Draw.io',
        'Risk management',
        'Feasibility studies',
        'Requirements analysis',
        'Business process analysis',
      ],
    },
  ][index],
}));

const englishLanguages: Language[] = [
  { ...languages[0], name: 'French' },
  { ...languages[1], name: 'English' },
];

export const portfolioByLocale = {
  fr: {
    profile,
    formations,
    certifications,
    experiences,
    projects,
    skills,
    languages,
  },
  en: {
    profile: englishProfile,
    formations: englishFormations,
    certifications: englishCertifications,
    experiences: englishExperiences,
    projects: englishProjects,
    skills: englishSkills,
    languages: englishLanguages,
  },
};

export type PortfolioLocale = keyof typeof portfolioByLocale;
