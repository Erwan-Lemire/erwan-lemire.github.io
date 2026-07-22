export const profile = {
  name: 'Erwan Lemire',
  summary:
    'Finissant en génie des technologies de l’information à l’ÉTS Montréal, avec un profil orienté réseau, cybersécurité et automatisation. J’aime structurer des solutions claires, documentées et maintenables.',
  location: 'Montréal, Québec',
  specialty: 'Réseau et cybersécurité',
  availability: 'Ouvert aux opportunités de fin d’études et d’entrée en poste',
  email: 'erwan.lemire1@gmail.com',
  phone: '438-346-1296',
  phoneHref: '4383461296',
  linkedinUrl: 'https://www.linkedin.com/in/erwan-lemire-630675254/',
  cvPath: '/assets/documents/erwan_lemire_cv.pdf',
};

export const skills = [
  {
    title: 'Réseau et systèmes',
    items: ['Cisco IOS', 'AD / GPO', 'Zabbix', 'Linux et Windows Server', 'VLAN, VPN, DNS, DHCP'],
  },
  {
    title: 'Cybersécurité',
    items: ['Analyse de vulnérabilités', 'PTES', 'Tests d’intrusion', 'ACL, MFA, SSO', 'Modèles STRIDE'],
  },
  {
    title: 'Développement et automatisation',
    items: ['TypeScript', 'React', 'Python', 'PowerShell', 'Bash', 'HTML / CSS'],
  },
];

export const projects = [
  {
    context: 'Projet d’études · ÉTS Montréal',
    title: 'Extraction des exigences logicielles à l’aide de LLMs',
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
    context: 'Stage · Kinessor Groupe-Conseils',
    title: 'Supervision réseau et automatisation d’audits',
    description:
      'Déploiement de Zabbix pour la supervision proactive et automatisation des contrôles de configuration réseau via PowerShell.',
    highlights: [
      'Surveillance proactive d’infrastructure',
      'Automatisation des audits de configuration',
      'Renforcement du support et de la documentation',
    ],
    tags: ['Zabbix', 'PowerShell', 'Réseau'],
  },
  {
    context: 'Projet d’études · ÉTS Montréal',
    title: 'Test d’intrusion réseau en boîte noire',
    description:
      'Exercice complet de pentest sur deux cibles, avec reconnaissance, identification des services et exploitation de vulnérabilités critiques.',
    highlights: ['Méthodologie PTES', 'Nmap et Metasploit', 'Identification de six CVE critiques'],
    tags: ['Pentest', 'Nmap', 'Metasploit'],
  },
];

export const timeline = [
  {
    period: '2026',
    title: 'Baccalauréat en génie des TI',
    organization: 'École de technologie supérieure, Montréal',
  },
  {
    period: '2025',
    title: 'Conseiller en réseau',
    organization: 'Kinessor Groupe-Conseils, Montréal',
  },
  {
    period: '2024',
    title: 'Conseiller en télécommunications',
    organization: 'Kinessor Groupe-Conseils, Montréal',
  },
  {
    period: '2023',
    title: 'Chargé de projet',
    organization: 'Loto-Québec, Montréal',
  },
];