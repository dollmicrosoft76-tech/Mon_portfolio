import {
  AcademicCapIcon,
  BriefcaseIcon,
  ChartBarIcon,
  CodeBracketSquareIcon,
  DevicePhoneMobileIcon,
  DocumentTextIcon,
  ServerStackIcon,
  SparklesIcon,
  WifiIcon,
} from '@heroicons/react/24/outline';
import type {
  CvCertification,
  CvEducation,
  CvExperience,
  LanguageItem,
  NavItem,
  ProjectItem,
  ServiceItem,
  SkillItem,
  SocialLink,
  StatItem,
  TestimonialItem,
  UserProfile,
} from '../types/portfolio';

export const cvPath = '/cv-kamangala-isanda-julien.pdf';

export const projectImages = {
  adamsAcademia: ' /images/19.04.2026_11.29.10_REC.png',
  offlineSync: '/images/21.04.2026_11.52.16_REC.png',
  dataCollection: '/images/19.04.2026_11.36.20_REC.png',
  portfolio: '/images/19.04.2026_11.28.17_REC.png',
};

export const profile: UserProfile = {
  fullName: 'KAMANGALA ISANDA Julien',
  role: 'Développeur Full Stack',
  tagline: 'Je conçois des applications web modernes, accessibles et adaptées aux réalités terrain.',
  location: 'Bukavu, RDC',
  email: 'kamangalaisanda5@gmail.com',
  phone: '+243 970 644 687',
  availability: 'Ouvert aux opportunités de recrutement, freelance et présentation client',
  bio: `Développeur Full Stack basé à Bukavu, je travaille sur des applications web progressives, des interfaces responsives et des solutions capables de fonctionner avec ou sans connexion. Mon parcours en informatique de gestion me permet de relier les besoins métier, la qualité technique et l'expérience utilisateur.`,
};

export const navItems: NavItem[] = [
  { label: 'Accueil', path: '/' },
  { label: 'À propos', path: '/a-propos' },
  { label: 'Compétences & Services', path: '/competences-services' },
  { label: 'Projets', path: '/projets' },
  { label: 'Contact', path: '/contact' },
];

export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kamangala-isanda-ba59a0345' },
  { label: 'GitHub', href: 'https://github.com/dollmicrosoft76-tech' },
  { label: 'X / Twitter', href: 'https://x.com/PollosRut78060' },
];

export const heroStats: StatItem[] = [
  { value: '2025', label: 'Développeur Full Stack chez Adams Academia' },
  { value: 'PWA', label: 'Applications web avec mode hors ligne' },
  { value: '4', label: 'Langues professionnelles et locales' },
];

export const overviewSkills: SkillItem[] = [
  {
    title: 'Développement Web Full Stack',
    description: 'Conception d’interfaces, logique applicative, intégration backend et structuration de projets web.',
    level: 88,
    category: 'Tech',
    tools: ['Web apps', 'Frontend', 'Backend', 'Architecture modulaire'],
  },
  {
    title: 'Progressive Web Apps',
    description: 'Expériences installables, rapides et adaptées aux usages mobiles.',
    level: 86,
    category: 'Tech',
    tools: ['PWA', 'Service Workers', 'Notifications push', 'Responsive'],
  },
  {
    title: 'SQLite & gestion offline',
    description: 'Stockage local, continuité d’usage et synchronisation avec backend.',
    level: 84,
    category: 'Tech',
    tools: ['SQLite', 'Offline mode', 'Synchronisation', 'Données locales'],
  },
  {
    title: 'Intégration API',
    description: 'Connexion d’applications aux services backend et échange fiable des données.',
    level: 82,
    category: 'Tech',
    tools: ['API', 'Backend sync', 'Flux de données', 'Validation'],
  },
  {
    title: 'UI/UX responsive',
    description: 'Interfaces claires, lisibles et adaptées aux écrans mobiles et desktop.',
    level: 86,
    category: 'Tech',
    tools: ['UI/UX', 'Responsive design', 'Accessibilité', 'Design produit'],
  },
  {
    title: 'Collecte et analyse de données',
    description: 'Outils terrain et visualisation pour transformer la donnée en support de décision.',
    level: 78,
    category: 'Data',
    tools: ['ODK', 'KoboCollect', 'Power BI'],
  },
  {
    title: 'Documentation & accompagnement',
    description: 'Rédaction de guides utilisateurs, FAQ et support à la prise en main.',
    level: 82,
    category: 'Soft skills',
    tools: ['Guides utilisateurs', 'FAQ', 'Formation', 'Encadrement'],
  },
];

export const services: ServiceItem[] = [
  {
    title: 'Applications web Full Stack',
    excerpt: 'Développement de plateformes web complètes, structurées et maintenables.',
    details:
      'Conception d’écrans, intégration backend, gestion des données et amélioration continue avec une attention forte à la lisibilité du parcours utilisateur.',
    icon: CodeBracketSquareIcon,
  },
  {
    title: 'PWA & mode hors ligne',
    excerpt: 'Applications utilisables même lorsque la connexion est instable.',
    details:
      'Mise en place de Service Workers, cache applicatif, SQLite locale, synchronisation backend et stratégie de reprise fiable.',
    icon: WifiIcon,
  },
  {
    title: 'Interfaces responsive',
    excerpt: 'Expériences fluides sur mobile, tablette et desktop.',
    details:
      'Création d’interfaces modernes avec des composants clairs, accessibles et cohérents pour des usages professionnels.',
    icon: DevicePhoneMobileIcon,
  },
  {
    title: 'Intégration API & données',
    excerpt: 'Connexion propre entre frontend, backend et données métier.',
    details:
      'Structuration des échanges, validation des flux, affichage des états de synchronisation et préparation des évolutions futures.',
    icon: ServerStackIcon,
  },
  {
    title: 'Data terrain',
    excerpt: 'Collecte, organisation et restitution des données.',
    details:
      'Utilisation d’ODK, KoboCollect et Power BI pour soutenir la collecte terrain et la lecture opérationnelle des informations.',
    icon: ChartBarIcon,
  },
  {
    title: 'Documentation utilisateur',
    excerpt: 'Des supports utiles pour faciliter l’adoption des solutions.',
    details:
      'Rédaction de guides, FAQ et supports de formation alignés avec les besoins des utilisateurs finaux.',
    icon: DocumentTextIcon,
  },
];

export const experiences: CvExperience[] = [
  {
    role: 'Développeur Full Stack',
    company: 'Adams Academia',
    period: '2025 - présent',
    location: 'RDC',
    summary:
      'Développement d’applications web progressives avec une attention particulière au fonctionnement hors ligne, à la synchronisation des données et à l’expérience utilisateur.',
    achievements: [
      'Développement d’applications web de type PWA.',
      'Implémentation du mode hors ligne avec Service Workers.',
      'Synchronisation des données avec backend et gestion SQLite locale.',
      'Conception d’interfaces responsive et intégration de notifications push.',
      'Rédaction de guides utilisateurs et FAQ.',
    ],
    stack: ['PWA', 'Service Workers', 'SQLite', 'Backend sync', 'UI/UX', 'Push notifications'],
  },
  {
    role: 'Stagiaire',
    company: 'INPP',
    period: '2024',
    location: 'RDC',
    summary:
      'Stage orienté maintenance informatique, encadrement des apprenants et appui à la formation sur les nouvelles technologies de l’information et de la communication.',
    achievements: [
      'Participation aux activités de maintenance informatique.',
      'Encadrement des apprenants dans le cadre des activités de formation.',
      'Contribution à la formation NTIC.',
    ],
    stack: ['Maintenance informatique', 'Formation NTIC', 'Encadrement'],
  },
  {
    role: 'Stagiaire',
    company: 'DGI',
    period: '2022',
    location: 'RDC',
    summary:
      'Stage administratif et financier avec contribution à la saisie comptable, aux rapports financiers et à l’assistance budgétaire.',
    achievements: [
      'Saisie comptable.',
      'Participation aux rapports financiers.',
      'Assistance budgétaire.',
    ],
    stack: ['Saisie comptable', 'Rapports financiers', 'Assistance budgétaire'],
  },
];

export const education: CvEducation[] = [
  {
    title: 'Licence en Informatique de Gestion',
    school: 'Université Catholique de Bukavu',
    period: '2024',
    summary: 'Formation orientée systèmes d’information, gestion, développement et appui aux processus métier.',
  },
  {
    title: 'Graduat en Informatique Générale',
    school: 'Université Catholique de Bukavu',
    period: '2022',
    summary: 'Bases solides en informatique générale, développement, outils numériques et organisation des données.',
  },
  {
    title: 'Diplôme d’État en Biologie-Chimie',
    school: 'Cycle secondaire',
    period: '2019',
    summary: 'Formation scientifique de base en biologie et chimie.',
  },
];

export const certifications: CvCertification[] = [];

export const languages: LanguageItem[] = [
  { name: 'Français', level: 'Excellent' },
  { name: 'Anglais', level: 'Bon' },
  { name: 'Swahili', level: 'Excellent' },
  { name: 'Lingala', level: 'Bon' },
];

export const values = [
  {
    title: 'Rigueur',
    text: 'Structurer le code, documenter les usages et livrer des fonctionnalités compréhensibles.',
    icon: AcademicCapIcon,
  },
  {
    title: 'Innovation',
    text: 'Créer des solutions utiles, modernes et adaptées aux contraintes de terrain.',
    icon: SparklesIcon,
  },
  {
    title: 'Autonomie',
    text: 'Avancer avec méthode, chercher les bonnes réponses et rendre le travail exploitable.',
    icon: BriefcaseIcon,
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote: 'Profil sérieux, orienté solution et capable de transformer un besoin métier en application claire.',
    author: 'Témoignage professionnel',
    context: 'Retour simulé pour présentation recrutement',
  },
  {
    quote: 'Bonne capacité à expliquer les choix techniques et à documenter les fonctionnalités pour les utilisateurs.',
    author: 'Témoignage utilisateur',
    context: 'Retour simulé pour présentation client',
  },
];

export const projects: ProjectItem[] = [
  {
    slug: 'adams-academia-pwa',
    name: 'Adams Academia PWA',
    shortDescription: 'Application web progressive avec mode hors ligne, synchronisation backend et SQLite locale et Supabase comme base de donnée.',
    description:
      'Projet professionnel centré sur le développement d’applications web progressives pour Adams Academia, avec une expérience responsive, des notifications push et une continuité d’usage hors connexion.',
    problem:
      'Les utilisateurs doivent pouvoir continuer à travailler lorsque la connexion est instable, tout en retrouvant des données synchronisées avec le backend.',
    solution:
      'Mise en place d’une architecture PWA avec Service Workers, gestion SQLite locale, logique de synchronisation et interfaces adaptées aux écrans mobiles.',
    impact: [
      'Continuité d’usage grâce au mode hors ligne.',
      'Synchronisation des données avec backend après reconnexion.',
      'Expérience utilisateur plus stable sur mobile et desktop.',
    ],
    category: 'LMS & PWA',
    year: '2025',
    technologies: ['PWA', 'SQLite', 'Backend sync', 'Responsive UI', 'Push notifications', 'Supabase'],
    image: projectImages.adamsAcademia,
    media: [
      {
        type: 'image',
        title: 'Tableau de bord applicatif',
        src: projectImages.adamsAcademia,
        description: 'Aperçu de la structure projet et des modules applicatifs.',
      },
    ],
    featured: true,
    links: {
      demo: '/projets/adams-academia-pwa',
    },
  },
  {
    slug: 'offline-data-sync',
    name: 'Dashboard System & Synchronisation',
    shortDescription: 'Système applicatif pour stocker localement les données et les synchroniser avec un backend.',
    description:
      'Projet simulé à partir des compétences déclarées: architecture de synchronisation offline-first avec stockage local et reprise progressive des échanges backend.',
    problem:
      'Les applications terrain perdent en fiabilité lorsque l’accès Internet est intermittent ou indisponible.',
    solution:
      'Utilisation d’un stockage local SQLite, d’états de synchronisation explicites et d’une logique de reprise après reconnexion.',
    impact: [
      'Réduction du risque de perte de données.',
      'Meilleure lisibilité des états de synchronisation.',
      'Base technique réutilisable pour des PWA terrain.',
    ],
    category: 'System de Gestion',
    year: '2026',
    technologies: ['Supabase', 'Modules synchronisation', 'API', 'Synchronisation', 'Service Workers'],
    image: projectImages.offlineSync,
    media: [
      {
        type: 'image',
        title: 'Flux offline-first',
        src: projectImages.offlineSync,
        description: 'Vue synthétique des compétences mobilisées pour le stockage local et la synchronisation.',
      },
    ],
    featured: true,
    links: {
      demo: '/projets/offline-data-sync',
    },
  },
  {
    slug: 'data-collection-dashboard',
    name: 'Collecte & Visualisation de Données',
    shortDescription: 'Workflow data utilisant ODK, KoboCollect et Power BI pour structurer les informations terrain.',
    description:
      'Projet simulé aligné sur les compétences data: collecte mobile, organisation des réponses et restitution visuelle pour faciliter la lecture des données.',
    problem:
      'Les données collectées sur terrain doivent être centralisées, nettoyées et présentées de façon compréhensible.',
    solution:
      'Structuration d’un flux de collecte avec ODK ou KoboCollect, puis préparation de tableaux de bord Power BI.',
    impact: [
      'Collecte de données plus organisée.',
      'Lecture plus rapide des indicateurs.',
      'Support utile pour les décisions opérationnelles.',
    ],
    category: 'Data',
    year: '2024',
    technologies: ['ODK', 'KoboCollect', 'Power BI', 'Data cleaning'],
    image: projectImages.dataCollection,
    media: [
      {
        type: 'image',
        title: 'Vue data',
        src: projectImages.dataCollection,
        description: 'Présentation du flux de collecte, structuration et visualisation.',
      },
    ],
    links: {
      demo: '/projets/data-collection-dashboard',
    },
  },
  {
    slug: 'portfolio-professionnel',
    name: 'Portfolio Professionnel',
    shortDescription: 'Portfolio React responsive, optimisé pour recrutement, freelance et présentation client.',
    description:
      'Refonte du portfolio autour du CV électronique, avec pages dédiées au parcours, aux expériences, aux compétences, aux projets et au contact.',
    problem:
      'Un profil professionnel doit être lisible rapidement, cohérent avec le CV et crédible pour des recruteurs ou clients.',
    solution:
      'Création d’une expérience multi-pages avec mode sombre, animations d’entrée, hiérarchie claire et bouton de téléchargement du CV.',
    impact: [
      'Parcours professionnel plus lisible.',
      'Données du CV centralisées dans une interface moderne.',
      'Base technique prête à évoluer avec de nouveaux projets.',
    ],
    category: 'Personal branding',
    year: '2026',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Zustand'],
    image: projectImages.portfolio,
    media: [
      {
        type: 'image',
        title: 'Accueil portfolio',
        src: projectImages.portfolio,
        description: 'Page d’accueil orientée recrutement et prise de contact.',
      },
      {
        type: 'image',
        title: 'Contact',
        src: projectImages.portfolio,
        description: 'Formulaire et informations de contact.',
      },
    ],
    links: {
      demo: '/projets/portfolio-professionnel',
    },
  },
];
