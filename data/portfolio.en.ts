import type { Experience, Project, Skill } from './profile_template';
import { profile, formations, certifications, experiences, projects, skills, languages } from './portfolio.fr';

const formationTitles = {
  'ets-bachelor': "Bachelor's in Information Technology Engineering",
  'montmorency-dec': 'DEC in Computer Science - Specialization: Networking and Computer Security',
  'riverains-dep': 'DEP in Computer Support',
} satisfies Record<(typeof formations)[number]['id'], string>;

const certificationTitles = {
  'microsoft-security': 'Microsoft Security Essentials Professional Certificate',
} satisfies Record<(typeof certifications)[number]['id'], string>;

const experienceTranslations = {
  'kinessor-network': {
    title: 'Network Advisor',
    description: 'Network internship focused on integrating network documentation and audit solutions.',
    tasks: [
      'Deploy and migrate a self-hosted company wiki to improve support and documentation',
      'Implement network monitoring software for proactive surveillance',
      'Automate network configuration analysis for auditing',
      'Validate and fully document the on-site network cabling',
    ],
  },
  'kinessor-telecommunications': {
    title: 'Telecommunications Advisor',
    description: 'Telecommunications internship focused on optimizing and documenting client multisite networks.',
    tasks: [
      'Establish a network diagramming standard for teams',
      'Create a structured software documentation process',
      'Assist with technical interventions on client multisite networks',
      'Perform Wi-Fi site surveys to optimize access-point deployment',
    ],
  },
  'loto-quebec-projects': {
    title: 'Project Manager',
    description: 'IT infrastructure project management internship focused on monitoring projects and coordinating technical teams.',
    tasks: [
      'Coordinate a project integrating the vulnerability disclosure process into the company website',
      'Track IT infrastructure projects according to PMBOK practices',
      'Plan and prioritize tasks according to resources, effort, and time',
      'Coordinate communications between technical teams and stakeholders',
      'Migrate SharePoint sites',
    ],
  },
  'mediavore-network': {
    title: 'Networking Technician',
    description: 'End-of-studies networking internship focused on cybersecurity and access administration.',
    tasks: [
      'Develop a cybersecurity policy and deliver cybersecurity awareness training',
      'Conduct technology monitoring and research IT solutions',
      'Administer access and monitor network resource usage (AD/GP policies)',
      'Deploy a centralized password manager with SSO/MFA',
      'Provide technical support to users',
    ],
  },
} satisfies Record<(typeof experiences)[number]['id'], Pick<Experience, 'title' | 'description' | 'tasks'>>;

const projectTranslations = {
  'llm-requirements': {
    period: 'Summer 2026',
    title: 'Software Requirements Extraction Using LLMs',
    description: 'Designed and developed a semi-automated web prototype for extracting software requirements from complex avionics standards (DO-178C, ARINC-653) using large language models (LLMs).',
    tasks: [
      'Compared three prompting strategies (zero-shot, few-shot, and RAG) across several open-source LLMs (Qwen3, Llama 3), with quantitative evaluation of quality, precision, recall, and costs.',
      'Designed and developed a FastAPI REST API and a React/Vite web interface for uploading documents, adjusting prompts, and manually validating generated requirements.',
    ],
    tags: ['LLM', 'Python', 'FastAPI', 'React', 'Zero-shot', 'Few-shot', 'RAG', 'LM Studio', 'Ollama', 'Hugging Face'],
  },
  'oauth-identity': {
    period: 'Summer 2026',
    title: 'OAuth 2.0 Authentication Module with an Internal Identity Provider',
    description: 'Developed a Next.js/TypeScript authentication module allowing a client to sign in through Google, GitHub, and an in-house identity provider using OAuth 2.0 with PKCE, without an external cryptography library.',
    tasks: [
      'Designed the IdP as an authorization server (registration, passwords hashed with scrypt, consent, single-use short-lived authorization codes, and strict client_id/redirect_uri validation).',
      'Secured sessions with signed HMAC-SHA-256 cookies (HttpOnly, SameSite), protected against CSRF and replay attacks (state), and documented the architecture with UML class and sequence diagrams.',
    ],
    tags: ['OAuth', 'Python', 'Next.js', 'TypeScript', 'PKCE'],
  },
  'parking-threat-model': {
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
  'network-pentest': {
    period: 'Winter 2026',
    title: 'Black-Box Network Penetration Test',
    description: 'Completed a full pentest against two targets, including reconnaissance, service identification, and exploitation of critical vulnerabilities.',
    tasks: [
      'Performed network reconnaissance and service identification with Nmap and Metasploit',
      'Exploited six critical vulnerabilities and conducted post-exploitation',
      'Wrote a complete penetration-test report with recommendations',
    ],
    tags: ['Penetration testing', 'Nmap', 'Metasploit', 'Python'],
  },
  'weather-visualization': {
    period: 'Fall 2025',
    title: 'Weather Data Visualization Application',
    description: 'Built a web application to visualize real-time weather data, with a graphical interface and REST API for data retrieval.',
    tasks: [
      'Developed a full-stack web application (HTML/CSS/JS + Express.js + MongoDB) displaying historical weather data and statistics from Canadian stations.',
      'Designed and implemented a three-tier REST back end with a document database using Environment Canada APIs.',
    ],
    tags: ['JavaScript', 'Express.js', 'MongoDB', 'REST API'],
  },
  'web-platform-plan': {
    period: 'Summer 2025',
    title: 'Multi-Service Web Platform Redesign Project Plan',
    description: 'Planned the redesign of a multi-service web platform, including third-party service integration and a modular architecture.',
    tasks: [
      'Created an iterative project plan following PMBOK 6th Edition project-management principles and SWEBOK 3.0 software-development lifecycle guidance.',
      'Analyzed project risks with a register and decision matrix.',
    ],
    tags: ['Project management', 'PMBOK', 'SWEBOK', 'Service integration'],
  },
  'construction-equipment': {
    period: 'Summer 2025',
    title: 'Construction Equipment Management System',
    description: 'Designed an application for managing construction equipment, including availability and maintenance tracking.',
    tasks: [
      'Identified a construction-sector business opportunity related to inefficient specialized-equipment management and developed a structured value proposition with a Business Model Canvas.',
      'Formulated and validated business hypotheses through open discussions with potential customer companies.',
      'Proposed a SaaS solution combining RFID tokens, relay stations, and a web/mobile application for real-time location, maintenance management, and standards compliance.',
    ],
    tags: ['Project management', 'Business Model Canvas', 'Business analysis'],
  },
  'sleeman-transformation': {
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
  'ndn-networks': {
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
} satisfies Record<(typeof projects)[number]['id'], Required<Pick<Project, 'period' | 'title' | 'description' | 'tasks' | 'tags'>>>;

const skillTranslations = {
  'cybersecurity': {
    title: 'Cybersecurity',
    description: 'Assess risks, detect vulnerabilities, and apply security controls to protect systems, access, and data.',
    items: ['Vulnerability analysis', 'Penetration testing', 'PTES', 'STRIDE', 'OWASP', 'MITRE ATT&CK', 'ACL, MFA, SSO', 'Privacy (GDPR)'],
  },
  'network-infrastructure': {
    title: 'Networking and IT Infrastructure',
    description: 'Configure, administer, and monitor networks and servers to provide secure, stable, high-performance connectivity.',
    items: [
      'Cisco IOS', 'AD / GPO', 'Zabbix, Obkio, iTop', 'Linux and Windows Server', 'VLAN, DMZ, NAT', 'LAN / WAN',
      'Network protocols (IP/TCP, UDP, DNS, DHCP, VPN, ICMP, SNMP, LDAP, SSH)',
      'Cisco Packet Tracer, Wireshark', 'VMware Workstation, Oracle VirtualBox, Docker, Nginx',
    ],
  },
  'development-automation': {
    title: 'Development and Automation',
    description: 'Develop applications and scripts, integrate systems, and automate repetitive tasks.',
    items: ['Java', 'JavaScript', 'Python', 'PowerShell', 'Bash', 'HTML / CSS', 'Cron jobs', 'LLM APIs', 'Git / GitHub'],
  },
  'project-management': {
    title: 'Project Management and Documentation',
    description: 'Plan and coordinate projects, document systems and decisions, and facilitate collaboration to deliver clear, lasting solutions.',
    items: [
      'ITIL', 'Waterfall and Agile methodologies', 'SCRUM', 'PMBOK / SWEBOK', 'JIRA / Confluence', 'Zammad',
      'SharePoint', 'Markdown', 'Visio / PlantUML / Draw.io', 'Risk management', 'Feasibility studies',
      'Requirements analysis', 'Business process analysis',
    ],
  },
} satisfies Record<(typeof skills)[number]['id'], Required<Pick<Skill, 'title' | 'description' | 'items'>>>;

const languageNames = {
  french: 'French',
  english: 'English',
} satisfies Record<(typeof languages)[number]['id'], string>;

export const englishPortfolio = {
  profile: {
    ...profile,
    summary: "Information Technology Engineering graduate from ÉTS in Montréal, with a focus on networking and cybersecurity. I enjoy structuring clear, documented, and maintainable solutions.",
    specialty: 'Networking and cybersecurity',
    availability: 'Open to graduating-student and entry-level opportunities',
  },
  formations: formations.map((item) => ({ ...item, title: formationTitles[item.id] })),
  certifications: certifications.map((item) => ({ ...item, title: certificationTitles[item.id] })),
  experiences: experiences.map((item) => ({ ...item, ...experienceTranslations[item.id] })),
  projects: projects.map((item) => ({ ...item, ...projectTranslations[item.id] })),
  skills: skills.map((item) => ({ ...item, ...skillTranslations[item.id] })),
  languages: languages.map((item) => ({ ...item, name: languageNames[item.id] })),
};
