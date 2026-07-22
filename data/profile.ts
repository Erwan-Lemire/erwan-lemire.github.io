export const profile = {
  name: 'Erwan Lemire',
  summary:
    'Finissant en génie des technologies de l’information à l’ÉTS Montréal, avec un profil orienté réseau, cybersécurité et automatisation. J’aime structurer des solutions claires, documentées et maintenables.',
  location: 'Montréal, Québec',
  specialty: 'Réseau et cybersécurité',
  availability: 'Ouvert aux opportunités de fin d’études et d’entrée en poste',
  email: 'erwan.lemire1@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/erwan-lemire-630675254/',
  githubUrl: 'https://github.com/Erwan-Lemire',
  cvPath: '/assets/documents/erwan_lemire_cv.pdf',
};

export const skills = [
  {
    title: 'Cybersécurité',
    items: ['Analyse de vulnérabilités', 'PTES', 'Tests d’intrusion', 'ACL, MFA, SSO', 'Modèles STRIDE'],
  },
  {
    title: 'Réseau et infrastructures TI',
    items: ['Cisco IOS', 'AD / GPO', 'Zabbix', 'Linux et Windows Server', 'VLAN, VPN, DNS, DHCP'],
  },
  {
    title: 'Développement et automatisation',
    items: ['Java', 'JavaScript', 'Python', 'PowerShell', 'Bash', 'HTML / CSS'],
  },
  {
    title: 'Gestion de projets et documentation',
    items: ['Méthodes cascades et agiles', 'PMBOK / SWEBOK', 'Git / GitHub', 'JIRA / Confluence', 'Zammad', 'SharePoint', 'Markdown', 'Visio / PlantUML / Draw.io'],
  },
];

export const projects = [
  {
    title: 'Extraction des exigences logicielles à l’aide de LLMs',
    organization: 'École de technologie supérieure, Montréal',
    description:
      'Prototype web pour extraire semi-automatiquement des exigences à partir de normes avioniques, avec comparaison de stratégies d’inférence.',
    highlights: [
      'Comparaison zero-shot, few-shot et RAG',
      'API REST FastAPI et interface React/Vite',
      'Analyse par précision, rappel et coût',
    ],
    tags: ['LLM', 'FastAPI', 'React', 'RAG'],
  },
  {
    title: 'Test d’intrusion réseau en boîte noire',
    organization: 'École de technologie supérieure, Montréal',
    description:
      'Exercice complet de pentest sur deux cibles, avec reconnaissance, identification des services et exploitation de vulnérabilités critiques.',
    highlights: [
      'Reconnaissance réseau et identification des services avec Nmap et Metasploit',
      'Exploitation de 6 vulnérabilités critiques et post-exploitation',
      'Rédaction d’un rapport de test d’intrusion complet avec recommandations',
    ],
    tags: ['Pentest', 'Nmap', 'Metasploit'],
  },
  {
    title: 'Application de visualisation de données météorologique',
    organization: 'École de technologie supérieure, Montréal',
    description:
      'Application web pour visualiser des données météorologiques en temps réel, avec interface graphique et API REST pour la récupération des données.',
    highlights: [
      'Développer une application web full-stack (HTML/CSS/JS + Express.js + MongoDB) affichant des données météorologiques historiques de stations canadiennes avec statistiques.',
      'Conception et implémentation d’un back-end REST API 3-tiers avec une base de données orientée documents et utilisant les APIs d’Environnement Canada.',
    ],
    tags: ['JavaScript', 'Express.js', 'MongoDB', 'REST API'],
  },
  {
    title: 'Refonte et intégration d’une plateforme web multi-service',
    organization: 'École de technologie supérieure, Montréal',
    description:
      'Projet de refonte d’une plateforme web multi-service, incluant l’intégration de services tiers et la mise en place d’une architecture modulaire.',
    highlights: [
      'Réaliser un plan de projet itératif suivant les principes du PMBOK 6e édition pour la gestion de projet et du SWEBOK version 3.0 pour le cycle de développement logiciel',
      'Analyser les risques du projet selon un registre et une matrice décisionnelle',
    ],
    tags: ['Gestion de projet', 'PMBOK', 'SWEBOK', 'Intégration de services'],
  },
];

export const formations = [
  {
    period: '2026',
    title: 'Baccalauréat en génie des technologies de l’information',
    organization: 'École de technologie supérieure, Montréal',
  },
  {
    period: '2022',
    title: 'DEC en techniques de l’informatique - Spécialisation : Réseaux et sécurité informatiques',
    organization: 'Collège Montmorency, Laval',
  },
  {
    period: '2020',
    title: 'DEP en soutien informatique',
    organization: 'Centre de formation professionnelle des Riverains, Repentigny',
  },
];

export const travails = [
  {
    period: '2025',
    title: 'Conseiller en réseau',
    organization: 'Kinessor Groupe-Conseils, Montréal',
    description: 'Stage de fin d’études en réseau et cybersécurité, incluant la supervision proactive et l’automatisation d’audits.',
    highlights: [
      'Déployer et migrer un wiki d’entreprise auto-hébergé pour améliorer le support et la documentation',
      'Implémenter un logiciel de supervision réseau pour la surveillance proactive',
      'Automatiser l’analyse des configurations réseaux pour l’audit',
      'Effectuer la validation et la documentation complète du câblage réseau sur site',
    ],
  },
  {
    period: '2024',
    title: 'Conseiller en télécommunications',
    organization: 'Kinessor Groupe-Conseils, Montréal',
    description: 'Stage de fin d’études en réseau et cybersécurité, incluant la supervision proactive et l’automatisation d’audits.',
    highlights: [
      'Établir un standard de schématisation réseau pour les équipes',
      'Créer un processus de documentation logicielle structuré',
      'Assister des interventions techniques sur des réseaux clients multisites',
      'Réaliser des études de site Wi-Fi pour optimiser le déploiement des points d’accès',
    ],
  },
  {
    period: '2023',
    title: 'Chargé de projet',
    organization: 'Loto-Québec, Montréal',
    description: 'Projet de migration de l’infrastructure réseau et télécom, incluant la supervision proactive et l’automatisation d’audits.',
    highlights: [
      'Assurer le suivi de projets d’infrastructure TI selon les pratiques PMBOK',
      'Planifier et prioriser les tâches selon les ressources, l’effort et le temps',
      'Coordonner les communications entre équipes techniques et parties prenantes',
      'Migrer des sites SharePoint',
    ],
  },
  {
    period: '2022',
    title: 'Technicien en réseautique',
    organization: 'MEDIAVORE Interactif, Montréal',
    description: 'Stage de fin d’études en réseau et cybersécurité, incluant la supervision proactive et l’automatisation d’audits.',
    highlights: [
      'Développer une politique de cybersécurité et sensibiliser à la cybersécurité',
      'Effectuer une veille technologique et rechercher des solutions informatiques',
      'Administrer les accès et surveiller l’utilisation des ressources réseau (politiques AD/GP)',
      'Mettre en place un gestionnaire de mots de passe centralisé avec SSO/MFA',
      'Assurer un support technique auprès des utilisateurs',
    ],
  },
];