import type {
  ChatMessage,
  ChatRoom,
  Department,
  DepartmentHierarchy,
  Formation,
  QuizHistoryEntry,
  QuizQuestion,
  QuitusItem,
  ReelItem,
  SharedCourse,
  StudentTeam,
  TransactionRecord,
} from "../types/oria";

export const ORIA_IMAGES = {
  avatarTchamba: "/src/assets/images/avatar.jpg",
  campusHero: "/src/assets/images/campus.jpg",
  studentOrientation: "/src/assets/images/orientation.jpg",
  campusLab: "/src/assets/images/lab.jpg",
  campusLife: "/src/assets/images/life.jpg",
  campusLibrary: "/src/assets/images/library.jpg",
  teamCollab: "/src/assets/images/team.jpg",
  reelExamTips: "/src/assets/images/exam.jpg",
  reelCampusCoding: "/src/assets/images/coding.jpg",
  mockupCampus: "/src/assets/images/mockup_campus.jpg",
  mockupExplorer: "/src/assets/images/mockup_explorer.jpg",
  mockupCommunity: "/src/assets/images/mockup_community.jpg",
  mockupLive: "/src/assets/images/mockup_live.jpg",
  mockupOrientation: "/src/assets/images/mockup_orientation.jpg",
  mockupProfile: "/src/assets/images/mockup_profile.jpg",
  mockupEvent: "/src/assets/images/mockup_event.jpg",
  mockupProfileAvatar: "/src/assets/images/mockup_profile_avatar.jpg",
  mockupStorySarah: "/src/assets/images/mockup_story_sarah.jpg",
  mockupStoryMmi: "/src/assets/images/mockup_story_mmi.jpg",
  mockupStoryTheo: "/src/assets/images/mockup_story_theo.jpg",
  mockupStoryInes: "/src/assets/images/mockup_story_ines.jpg",
};

export const FORMATIONS: Formation[] = [
  {
    id: "mmi",
    code: "MMI",
    nom: "Métiers du Multimédia et de l'Internet",
    departement: "Département Teco (Techniques Commerciales)",
    cycles: ["DUT", "BTS", "LP"],
    presentation:
      "Formation polyvalente alliant design graphique, développement web, audiovisuel et stratégie de communication digitale.",
    competences: [
      "Infographie & UI/UX Design",
      "Développement Web Front & Back",
      "Community Management & Montage vidéo",
    ],
    debouches: ["Infographiste", "Développeur Web", "Community Manager", "Chef de projet digital"],
    materiel: "Ordinateur portable (Core i5 / Ryzen 5 minimum, 8 à 16 Go RAM, SSD 512 Go).",
    logiciels: ["Figma", "Adobe Photoshop / Illustrator", "VS Code", "Premiere Pro"],
  },
  {
    id: "glt",
    code: "GLT",
    nom: "Génie Logistique et Transport",
    departement: "Département GLT",
    cycles: ["DUT", "BTS", "LP"],
    presentation:
      "Maîtrise de la chaîne logistique, du transport multimodal, du transit portuaire et de la gestion des stocks au Port Autonome de Douala.",
    competences: [
      "Gestion des approvisionnements",
      "Transit & Douanes CEMAC",
      "Exploitation transport & entrepôts",
    ],
    debouches: ["Responsable logistique", "Agent de transit", "Gestionnaire de flotte", "Chef d'entrepôt"],
    materiel: "Ordinateur portable standard (Core i3/i5, 8 Go RAM) pour la gestion ERP.",
    logiciels: ["Excel avancé", "Odoo / SAP Logistique", "MS Project"],
  },
  {
    id: "gi",
    code: "GI",
    nom: "Génie Informatique",
    departement: "Département GI (Génie Informatique)",
    cycles: ["DUT", "BTS", "LP"],
    presentation:
      "Conception de systèmes logiciels, bases de données, réseaux informatiques et cybersécurité appliquée aux entreprises.",
    competences: [
      "Programmation orientée objet",
      "Administration systèmes & réseaux",
      "Sécurité des infrastructures",
    ],
    debouches: ["Développeur Full-Stack", "Administrateur systèmes & réseaux", "Analyste cybersécurité"],
    materiel: "Ordinateur portable (Core i5/i7, 16 Go RAM recommandés, SSD 512 Go).",
    logiciels: ["VS Code", "Docker", "PostgreSQL", "Linux / Cisco Packet Tracer"],
  },
  {
    id: "teco",
    code: "Teco",
    nom: "Techniques Commerciales",
    departement: "Département Teco",
    cycles: ["DUT", "BTS"],
    presentation:
      "Formation aux techniques de vente, négociation B2B, marketing opérationnel et relation client.",
    competences: ["Négociation commerciale", "Études de marché", "Gestion de portefeuille client"],
    debouches: ["Chargé de clientèle", "Responsable commercial", "Chef de produit junior"],
    materiel: "Ordinateur portable bureautique (8 Go RAM).",
    logiciels: ["Suite Office", "HubSpot CRM", "Canva"],
  },
  {
    id: "geii",
    code: "GEII",
    nom: "Génie Électrique et Informatique Industrielle",
    departement: "Département GEII",
    cycles: ["DUT", "BTS", "LP"],
    presentation: "Électrotechnique, automatismes industriels, énergies renouvelables et systèmes embarqués.",
    competences: [
      "Câblage & maintenance industrielle",
      "Programmation d'automates (API)",
      "Électronique de puissance",
    ],
    debouches: ["Automaticien", "Technicien énergie & maintenance", "Intégrateur systèmes embarqués"],
    materiel: "Ordinateur portable (Core i5, 8 Go RAM) + multimètre personnel recommandé.",
    logiciels: ["MATLAB", "TIA Portal", "Proteus"],
  },
  {
    id: "gcf",
    code: "GCF",
    nom: "Gestion Comptable et Financière",
    departement: "Département GCF",
    cycles: ["DUT", "BTS", "LP"],
    presentation: "Comptabilité OHADA, fiscalité camerounaise, contrôle de gestion et audit financier.",
    competences: ["Comptabilité générale OHADA", "Fiscalité & paie", "Analyse financière"],
    debouches: ["Comptable", "Contrôleur de gestion junior", "Assistant auditeur"],
    materiel: "Ordinateur portable bureautique avec pavé numérique recommandé.",
    logiciels: ["Sage Saari Comptabilité", "Excel avancé"],
  },
];

export const DRESS_CODE = [
  {
    dayIndex: 1,
    jour: "Lundi",
    titre: "Tenue de rigueur",
    desc: "Veste obligatoire pour accéder à l'enceinte de l'établissement.",
    short: "Lundi : Tenue de rigueur — Veste obligatoire.",
  },
  {
    dayIndex: 2,
    jour: "Mardi",
    titre: "Tenue responsable",
    desc: "Chemise habillée et pantalon classique (« pantalon monsieur »).",
    short: "Mardi : Tenue responsable — Chemise habillée et pantalon classique.",
  },
  {
    dayIndex: 3,
    jour: "Mercredi",
    titre: "Tenue traditionnelle",
    desc: "Port de la tenue traditionnelle valorisant l'identité culturelle.",
    short: "Mercredi : Tenue traditionnelle — Valorisation culturelle.",
  },
  {
    dayIndex: 4,
    jour: "Jeudi",
    titre: "Tenue d'appartenance",
    desc: "Polo officiel du département de rattachement de l'étudiant.",
    short: "Jeudi : Tenue d'appartenance — Polo officiel du département Teco.",
  },
  {
    dayIndex: 5,
    jour: "Vendredi",
    titre: "Tenue de ville responsable",
    desc: "T-shirt blanc et pantalon jean sobre.",
    short: "Vendredi : Tenue de ville responsable — T-shirt blanc et jean sobre.",
  },
];

export const CONCOURS_CHECKLIST = [
  { id: "photos", label: "4 photos d'identité récentes au format 4x4" },
  { id: "medical", label: "Certificat médical réglementaire" },
  { id: "bac", label: "Copie certifiée conforme du baccalauréat (ou attestation de réussite)" },
  { id: "naissance", label: "Copie certifiée conforme de l'acte de naissance" },
  { id: "bicec", label: "Reçu officiel de paiement des frais de concours (BICEC)" },
  { id: "fiches", label: "Fiches officielles de candidature complétées" },
];

export const DEFAULT_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: "Quel est le rôle principal d'un framework en développement web ?",
    opts: [
      "Gérer uniquement la base de données",
      "Faciliter le développement et la maintenance",
      "Remplacer le navigateur web",
      "Optimiser uniquement le référencement",
    ],
    correct: 1,
    exp: "Un framework fournit une architecture structurée et des composants réutilisables qui accélèrent le développement et facilitent la maintenance.",
  },
  {
    q: "Dans une architecture MVC, que représente la couche Modèle (Model) ?",
    opts: [
      "L'interface graphique affichée à l'utilisateur",
      "La gestion des données et de la logique métier",
      "Le routage des URL HTTP",
      "La feuille de style CSS",
    ],
    correct: 1,
    exp: "Le Modèle gère les données, les règles métier et les interactions avec la base de données.",
  },
  {
    q: "Quelle méthode HTTP est recommandée pour créer une nouvelle ressource sur une API REST ?",
    opts: ["GET", "POST", "DELETE", "HEAD"],
    correct: 1,
    exp: "POST est utilisé pour soumettre et créer une nouvelle ressource côté serveur.",
  },
  {
    q: "Quel attribut HTML améliore l'accessibilité d'un bouton contenant uniquement une icône ?",
    opts: ["aria-label", "data-style", "placeholder", "tabindex='-1'"],
    correct: 0,
    exp: "aria-label fournit un nom accessible aux lecteurs d'écran lorsqu'aucun texte visible n'est présent.",
  },
  {
    q: "Quel protocole sécurise les échanges HTTP entre le navigateur et le serveur ?",
    opts: ["FTP", "TLS / HTTPS", "SMTP", "Telnet"],
    correct: 1,
    exp: "HTTPS s'appuie sur TLS pour chiffrer les données et authentifier le serveur.",
  },
  {
    q: "À quoi sert l'en-tête Content-Type: application/json dans une requête API ?",
    opts: [
      "À compresser les images PNG",
      "À indiquer au serveur que le corps est encodé en JSON",
      "À fermer la session utilisateur",
      "À désactiver le cache navigateur",
    ],
    correct: 1,
    exp: "Content-Type informe le destinataire du format exact du payload transmis.",
  },
  {
    q: "Quel code de statut HTTP indique qu'une ressource a bien été créée ?",
    opts: ["200 OK", "201 Created", "404 Not Found", "502 Bad Gateway"],
    correct: 1,
    exp: "201 Created confirme la création effective d'une nouvelle ressource côté serveur.",
  },
  {
    q: "En CSS Grid, quelle propriété définit l'espacement entre les lignes et les colonnes ?",
    opts: ["border-spacing", "gap", "z-index", "flex-grow"],
    correct: 1,
    exp: "La propriété gap gère uniformément les gouttières entre cellules d'une grille ou d'un conteneur flex.",
  },
  {
    q: "Pourquoi utiliser des requêtes SQL paramétrées côté backend ?",
    opts: [
      "Pour colorer les logs du terminal",
      "Pour prévenir les injections SQL",
      "Pour augmenter la taille des tables",
      "Pour contourner l'authentification",
    ],
    correct: 1,
    exp: "Les requêtes paramétrées séparent les instructions SQL des données utilisateur, neutralisant l'injection SQL.",
  },
  {
    q: "Quel rôle joue le Contrôleur dans le patron MVC ?",
    opts: [
      "Il stocke les fichiers CSS sur disque",
      "Il reçoit les requêtes, coordonne le Modèle et renvoie la Vue",
      "Il remplace le système d'exploitation",
      "Il compile le code C++",
    ],
    correct: 1,
    exp: "Le Contrôleur orchestre les entrées utilisateur, interroge le Modèle et sélectionne la Vue adaptée.",
  },
];

export const INITIAL_QUIZ_HISTORY: QuizHistoryEntry[] = [
  { matiere: "Infographie • Ch. 2", score: "16/20", date: "Hier" },
  { matiere: "Dév. Web • Ch. 1", score: "15/20", date: "03 Déc." },
];

export const INITIAL_SHARED_COURSES: SharedCourse[] = [
  {
    id: "c1",
    titre: "Dév. Web — Ch. 3 Architecture MVC & API REST",
    auteur: "Tchamba N. (MMI 2)",
    date: "Aujourd'hui",
    verifie: true,
    signale: false,
    sourceText:
      "Le modèle MVC sépare la logique métier (Modèle), la présentation (Vue) et l'orchestration des requêtes (Contrôleur). Une API REST utilise GET pour lire, POST pour créer (201 Created) et des requêtes paramétrées pour éviter les injections SQL.",
    questions: DEFAULT_QUIZ_QUESTIONS,
  },
  {
    id: "c2",
    titre: "Infographie — Ch. 4 Colorimétrie CMJN & Print",
    auteur: "Aïcha B. (MMI 2)",
    date: "Hier",
    verifie: false,
    signale: false,
    sourceText:
      "La synthèse soustractive CMJN (Cyan, Magenta, Jaune, Noir) est dédiée à l'impression offset et numérique, contrairement à la synthèse additive RVB utilisée sur les écrans lumineux. Une résolution minimale de 300 DPI avec 3 mm de fond perdu est requise avant export PDF/X.",
  },
];

export const DEPARTMENTS: Department[] = [
  { code: "TCO", nom: "Technologies Commerciales", membres: "2 400", filieres: ["CNV", "MMI", "TCO"] },
  { code: "CFI", nom: "Comptabilité et Finance", membres: "1 890", filieres: ["GCF"] },
  { code: "GEA", nom: "Gestion des Entreprises et Administrations", membres: "1 250", filieres: ["BIF"] },
  { code: "GLT", nom: "Génie Logistique et Transport", membres: "2 100", filieres: ["LI", "GRH"] },
  { code: "GI", nom: "Génie Informatique", membres: "1 950", filieres: ["GRT", "GL", "ASR", "CS"] },
  { code: "OGA", nom: "Organisation et Gestion Administrative", membres: "940", filieres: ["OGA"] },
  { code: "GEII", nom: "Génie Électrique et Informatique Industrielle", membres: "1 620", filieres: ["AII", "ESE", "EME", "ESHE", "GBM"] },
  { code: "GIM", nom: "Génie Industriel et Maintenance", membres: "1 100", filieres: ["VER", "MECA", "IMSP", "MMFO"] },
  { code: "GTE", nom: "Génie Thermique et Énergie", membres: "980", filieres: ["EEE", "QHSA", "CIP", "GFC", "BEG"] },
  { code: "GMP", nom: "Génie Mécanique et Productique", membres: "1 180", filieres: ["GMP"] },
  { code: "GC", nom: "Génie Civil", membres: "1 750", filieres: ["GMI", "PG", "GME", "GC"] },
];

export const IUT_DEPARTMENTS: DepartmentHierarchy[] = [
  { code: "TCO", nom: "Technologies Commerciales", filieres: ["CNV", "MMI", "TCO"], logo: "/src/assets/departments/03_TCO.png" },
  { code: "CFI", nom: "Comptabilité et Finance", filieres: ["GCF"], logo: "/src/assets/departments/06_CFI_Comptabilite_Finance.png" },
  { code: "GEA", nom: "Gestion des Entreprises et Administrations", filieres: ["BIF"], logo: "/src/assets/departments/09_GEA.png" },
  { code: "GLT", nom: "Génie Logistique et Transport", filieres: ["LI", "GRH"], logo: "/src/assets/departments/12_GLT.png" },
  { code: "GI", nom: "Génie Informatique", filieres: ["GRT", "GL", "ASR", "CS"], logo: "/src/assets/departments/10_GI_Genie_Industriel.png" },
  { code: "OGA", nom: "Organisation et Gestion Administrative", filieres: ["OGA"], logo: "/src/assets/departments/08_OGA_Organisation_Gestion_Administrative.png" },
  { code: "GEII", nom: "Génie Électrique et Informatique Industrielle", filieres: ["AII", "ESE", "EME", "ESHE", "GBM"], logo: "/src/assets/departments/01_GEII.png" },
  { code: "GIM", nom: "Génie Industriel et Maintenance", filieres: ["VER", "MECA", "IMSP", "MMFO"] },
  { code: "GTE", nom: "Génie Thermique et Énergie", filieres: ["EEE", "QHSA", "CIP", "GFC", "BEG"], logo: "/src/assets/departments/02_GTE.png" },
  { code: "GMP", nom: "Génie Mécanique et Productique", filieres: ["GMP"], logo: "/src/assets/departments/07_GMP_Genie_Mecanique_Productique.png" },
  { code: "GC", nom: "Génie Civil", filieres: ["GMI", "PG", "GME", "GC"], logo: "/src/assets/departments/04_DGC.png" },
];

export const DIRECTORY_STUDENTS = [
  { id: "s1", nom: "Tchamba Ngassa", role: "Dév. Web & UI" },
  { id: "s2", nom: "Aïcha Bello", role: "Infographie & Design" },
  { id: "s3", nom: "Kevin Fotso", role: "Communication Digitale" },
  { id: "s4", nom: "Nadine Kamga", role: "Gestion de projet" },
];

export const INITIAL_TEAMS: StudentTeam[] = [
  {
    id: "team-1",
    nom: "Team ORIA Tech",
    depts: "Teco (MMI) • GI",
    membres: "Tchamba (Dev), Aïcha (Design), Kevin (Com), Nadine (Gestion)",
    projet: "ORIA AI Assistant & Portail Campus",
    preuve: "https://github.com/iut-douala/oria-tech",
    verifie: true,
    avis: "Très bonne collaboration — projet concret et bien présenté.",
  },
  {
    id: "team-2",
    nom: "LogiPort Douala",
    depts: "GLT • GCF",
    membres: "Samuel (Logistique), Mireille (Finance), Boris (Data)",
    projet: "Simulateur de dédouanement CEMAC",
    preuve: "https://logiport-iut.cm/demo",
    verifie: true,
    avis: "Démonstration utile, équipe réactive.",
  },
];

export const CHAT_ROOMS_LVL1: ChatRoom[] = [
  { id: "comm_teco", name: "Communauté Département Teco", meta: "2 400 membres • MMI, Teco, CNV", unread: 3 },
  { id: "comm_glt", name: "Communauté Département GLT", meta: "2 100 membres • Niveaux 1 à 3", unread: 1 },
  { id: "comm_gi", name: "Communauté Département GI", meta: "1 950 membres • Génie Logiciel & Réseaux", unread: 0 },
];

export const CHAT_ROOMS_LVL2: ChatRoom[] = [
  { id: "mmi2", name: "MMI Niveau 2", meta: "Département Teco • 142 membres", unread: 4 },
  { id: "mmi1", name: "MMI Niveau 1", meta: "Département Teco • 168 membres", unread: 0 },
  { id: "glt2", name: "GLT Niveau 2", meta: "Département GLT • 190 membres", unread: 2 },
  { id: "teco2", name: "Teco Niveau 2", meta: "Département Teco • 155 membres", unread: 0 },
];

export const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  comm_teco: [
    {
      sender: "Admin Teco",
      text: "Rappel : jeudi est la journée polo officiel du département Teco.",
      time: "08:30",
      me: false,
    },
  ],
  mmi2: [
    {
      sender: "Délégué MMI 2",
      text: "Le support PDF du chapitre 3 de Dév. Web est disponible et vérifié dans Quiz IA.",
      time: "10:15",
      me: false,
    },
    {
      sender: "Aïcha B.",
      text: "Merci ! J'ai aussi partagé les consignes du CC d'Infographie.",
      time: "10:18",
      me: false,
    },
  ],
};

export const INITIAL_REELS: ReelItem[] = [
  {
    id: "r1",
    img: ORIA_IMAGES.reelExamTips,
    tag: "MMI • Révisions",
    title: "Les astuces pour réussir vos examens à l'IUT",
    author: "@aicha_mmi2 • Département Teco",
    likes: 2410,
    date: "Aujourd'hui • 14:20",
    durationSec: 45,
    summary:
      "Méthode des fiches synthétiques en 3 étapes, gestion du temps en CC et entraînement ciblé sur les annales vérifiées.",
  },
  {
    id: "r2",
    img: ORIA_IMAGES.reelCampusCoding,
    tag: "GI • Projet Tech",
    title: "Démo : Déployer une API étudiante en 5 minutes",
    author: "@tchamba_dev • Département GI",
    likes: 1850,
    date: "Aujourd'hui • 11:05",
    durationSec: 60,
    summary:
      "Architecture Express + TypeScript, validation des requêtes et bonnes pratiques pour votre portfolio d'équipe.",
  },
];

export const INITIAL_QUITUS: QuitusItem[] = [
  { id: "q1", titre: "Tranche 1 — Pension scolaire UBA", montant: 75000, selected: true, statut: "En attente" },
  { id: "q2", titre: "Frais médicaux & assurance campus", montant: 25000, selected: true, statut: "En attente" },
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    ref: "REF-ORIA-2026-8841",
    montant: 100000,
    method: "Orange Money",
    statut: "Confirmé",
    student: "Tchamba Ngassa (MMI 2)",
    date: "Aujourd'hui • 09:42",
    detail: "Les fonds ont été acheminés avec succès vers le compte UBA officiel et le reçu PDF est disponible.",
  },
  {
    ref: "TX-CEMAC-9921",
    montant: 75000,
    method: "MTN Mobile Money",
    statut: "Cantonné",
    student: "Tchamba Ngassa (MMI 2)",
    date: "Hier • 17:18",
    detail: "Interruption réseau détectée lors du routage. Fonds isolés sur compte de cantonnement UBA sans frais retenus.",
  },
];

export function formatFCFA(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA";
}
