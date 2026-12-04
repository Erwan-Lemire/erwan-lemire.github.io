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
    title: 'Chargé de projet',
    organization: 'Loto-Québec',
    location: 'Montréal',
    description:
      'Stage en gestion de projet en infrastructure TI chargé de la migration de sites SharePoint et de la coordination des équipes techniques.',
    tasks: [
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
      "Prototype web pour extraire semi-automatiquement des exigences à partir de normes avioniques, avec comparaison de stratégies d'inférence.",
    tasks: [
      'Comparaison zero-shot, few-shot et RAG',
      'API REST FastAPI et interface React/Vite',
      'Analyse par précision, rappel et coût',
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
    description: 'Compétences en sécurité informatique',
    items: [
      'Analyse de vulnérabilités',
      'PTES',
      "Tests d'intrusion",
      'ACL, MFA, SSO',
      'Modèles STRIDE',
    ],
  },
  {
    title: 'Réseau et infrastructures TI',
    description: 'Compétences en réseau et infrastructures',
    items: [
      'Cisco IOS',
      'AD / GPO',
      'Zabbix',
      'Linux et Windows Server',
      'VLAN, VPN, DNS, DHCP',
    ],
  },
  {
    title: 'Développement et automatisation',
    description: 'Compétences en développement',
    items: [
      'Java',
      'JavaScript',
      'Python',
      'PowerShell',
      'Bash',
      'HTML / CSS',
    ],
  },
  {
    title: 'Gestion de projets et documentation',
    description: 'Compétences en gestion de projets',
    items: [
      'Méthodes cascades et agiles',
      'PMBOK / SWEBOK',
      'Git / GitHub',
      'JIRA / Confluence',
      'Zammad',
      'SharePoint',
      'Markdown',
      'Visio / PlantUML / Draw.io',
    ],
  },
];

export const languages: Language[] = [
  {
    name: 'Français',
    level: 'Bilingue',
  },
  {
    name: 'Anglais',
    level: 'Avancé',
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
