import evarsCatalogRaw from './evarsCatalog.json';
import heroImage from '../assets/images/groupe_bouclier_cutout_1797090027551.jpg';
import harcelementImage from '../assets/images/pillar_harcelement_1797086490944.jpg';
import emotionsImage from '../assets/images/pillar_emotions_1797086493417.jpg';
import neurodiversiteImage from '../assets/images/pillar_neurodiversite_1797086491470.jpg';
import numeriqueImage from '../assets/images/pillar_numerique_1797086494734.jpg';

export type PageId =
  | 'accueil'
  | 'niveaux'
  | 'programmes'
  | 'aide';

export interface EvarsModule {
  id: string;
  slug: string;
  order: number;
  title: string;
  rawTitle: string;
  siteUrl: string;
  youtubeId: string;
  youtubeUrl: string;
  sunoUrl: string | null;
  sunoId: string | null;
  gmailSlideUrl: string;
  ndtramontaneSlideUrl: string;
  lyrics: string[];
}

export interface EvarsExtra {
  title: string;
  kind: 'Quiz' | 'Trace écrite' | 'Ressource';
  siteUrl: string;
  extraUrls: string[];
}

export interface EvarsLevel {
  slug: string;
  label: string;
  cycle: 'Maternelle' | 'Élémentaire' | 'Collège';
  program: 'EVAR' | 'EVARS';
  ageRange: string;
  siteUrl: string;
  modules: EvarsModule[];
  extras: EvarsExtra[];
}

export const EVARS_LEVELS = evarsCatalogRaw as EvarsLevel[];

export const IMAGES = {
  hero: heroImage,
  harcelement: harcelementImage,
  emotions: emotionsImage,
  neurodiversite: neurodiversiteImage,
  numerique: numeriqueImage,
} as const;

export const EXTERNAL_LINKS = {
  originalSite: 'https://sites.google.com/view/evaretevars/accueil',
  originalSiteBase: 'https://sites.google.com/view/evaretevars',
  youtubeChannel: 'https://www.youtube.com/@EVAREVARS',
  dysSite: 'https://ariock06600.github.io/le-site-des-DYS/',
  nonAuHarcelement: 'https://www.education.gouv.fr/non-au-harcelement',
  phare: 'https://www.education.gouv.fr/le-programme-phare-de-lutte-contre-le-harcelement-l-ecole-323435',
  eEnfance3018: 'https://3018.fr/',
  filSanteJeunes: 'https://www.filsantejeunes.com/',
  allo119: 'https://www.allo119.gouv.fr/',
} as const;

export const CLASS_LEVELS = EVARS_LEVELS;

export const PROGRAMME_PDFS = {
  maternelle:
    `${import.meta.env.BASE_URL}assets/aistudio/01_Programme_d__ducation___la_vie_affective_et_relationnelle___l__cole_maternelle_7090b6e2.pdf`,
  elementaire:
    `${import.meta.env.BASE_URL}assets/aistudio/02_Programme_d__ducation___la_vie_affective_et_relationnelle___l__cole__l_mentaire_d4e5425d.pdf`,
  college:
    `${import.meta.env.BASE_URL}assets/aistudio/03_Programme_d__ducation___la_vie_affective_et_relationnelle__et___la_sexualit__au_coll_ge_050b1815.pdf`,
} as const;

export interface Pillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  pageId?: PageId;
  externalUrl?: string;
  image?: string;
}

export const PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'Les 12 niveaux · Slides & chansons',
    subtitle: 'De la Petite section à la 3ème',
    description:
      'Accès direct aux 36 séances complètes : diaporamas Google Slides (Gmail & @ndtramontane), lecteurs Suno, vidéos YouTube, paroles, quiz et traces écrites.',
    pageId: 'niveaux',
  },
  {
    number: '02',
    title: 'Programmes EVAR & EVARS (PDF)',
    subtitle: 'Maternelle, Élémentaire, Collège & Lycée',
    description:
      'Consulter et télécharger les programmes officiels de février 2025 ainsi que les objectifs d’apprentissage par niveau.',
    pageId: 'programmes',
  },
  {
    number: '03',
    title: 'Les DYS',
    subtitle: 'Inclusion et troubles des apprentissages',
    description:
      'Accéder au site dédié aux troubles DYS pour mieux comprendre, accompagner et valoriser chaque manière d’apprendre.',
    externalUrl: EXTERNAL_LINKS.dysSite,
    image: IMAGES.neurodiversite,
  },
  {
    number: '04',
    title: 'Numéros d’aide & écoute',
    subtitle: '3018 · 119 · Fil Santé Jeunes',
    description:
      'Retrouver les numéros nationaux gratuits, anonymes et confidentiels pour les élèves, les familles et les professionnels.',
    pageId: 'aide',
  },
];

export type SchoolCycle = 'Tous' | 'Maternelle' | 'Élémentaire' | 'Collège' | 'Lycée';

export interface ProgrammeItem {
  id: string;
  cycle: Exclude<SchoolCycle, 'Tous'>;
  levelRange: string;
  programName: 'EVAR' | 'EVARS';
  focus: string;
  summary: string;
  objectives: string[];
  themes: string[];
}

export const PROGRAMMES: ProgrammeItem[] = [
  {
    id: 'maternelle',
    cycle: 'Maternelle',
    levelRange: 'PS · MS · GS (3 à 6 ans)',
    programName: 'EVAR',
    focus: 'Découvrir son corps, ses émotions et le respect d’autrui',
    summary:
      'À l’école maternelle, l’éducation à la vie affective et relationnelle repose sur des mots simples, le respect de l’intimité et la reconnaissance des émotions de base.',
    objectives: [
      'Connaître et nommer les différentes parties du corps avec le vocabulaire adapté.',
      'Identifier et exprimer ses émotions : joie, colère, tristesse, peur.',
      'Comprendre la notion d’intimité, de bulle personnelle et de respect du corps des autres.',
      'Savoir demander de l’aide à un adulte de confiance en cas d’inconfort ou de danger.',
    ],
    themes: ['Corps & intimité', 'Émotions', 'Adultes de confiance', 'Vivre ensemble'],
  },
  {
    id: 'elementaire',
    cycle: 'Élémentaire',
    levelRange: 'CP au CM2 (6 à 11 ans)',
    programName: 'EVAR',
    focus: 'Construire l’empathie, l’égalité et prévenir les moqueries',
    summary:
      'À l’école élémentaire, les élèves approfondissent la compréhension de leurs relations, apprennent à poser des limites claires et découvrent les règles du numérique.',
    objectives: [
      'S’exprimer sur ses besoins et écouter ceux des camarades sans violence.',
      'Déconstruire les stéréotypes de genre et promouvoir l’égalité entre filles et garçons.',
      'Repérer les situations de harcèlement ou de moqueries répétées et alerter rapidement.',
      'S’initier aux premières règles de prudence et de respect sur Internet.',
    ],
    themes: ['Empathie & amitié', 'Égalité', 'Prévention du harcèlement', 'Règles du web'],
  },
  {
    id: 'college',
    cycle: 'Collège',
    levelRange: '6e à 3e (11 à 15 ans)',
    programName: 'EVARS',
    focus: 'Traverser la puberté, affirmer son consentement et maîtriser les réseaux',
    summary:
      'Au collège, le programme EVARS aborde les transformations physiques et émotionnelles, les relations affectives, le consentement et la prévention du cyberharcèlement.',
    objectives: [
      'Comprendre les changements liés à la puberté avec des repères scientifiques fiables.',
      'Maîtriser la notion de consentement dans les relations amicales, affectives et numériques.',
      'Agir contre le cyberharcèlement et connaître le rôle des élèves ambassadeurs et du 3018.',
      'Développer l’esprit critique face aux médias, à l’image de soi et aux réseaux sociaux.',
    ],
    themes: ['Consentement', 'Puberté & santé', 'Cyberharcèlement', 'Esprit critique'],
  },
  {
    id: 'lycee',
    cycle: 'Lycée',
    levelRange: 'Seconde à Terminale (15 à 18 ans)',
    programName: 'EVARS',
    focus: 'Autonomie affective, santé sexuelle et citoyenneté éclairée',
    summary:
      'Au lycée, l’accompagnement favorise la réflexion éthique, la connaissance des droits, la prévention des violences sexistes et sexuelles ainsi que la santé globale.',
    objectives: [
      'Connaître ses droits fondamentaux, les ressources de santé et les structures d’écoute.',
      'Identifier et prévenir les mécanismes d’emprise et les violences sexistes et sexuelles.',
      'Approfondir la communication respectueuse, la réciprocité et le libre choix.',
      'S’engager comme citoyen responsable dans la lutte contre les discriminations.',
    ],
    themes: ['Droits & autonomie', 'Santé affective', 'Lutte contre les violences', 'Égalité'],
  },
];

export interface VideoResource {
  id: string;
  title: string;
  subtitle: string;
  category: 'Chansons' | 'Prévention' | 'Émotions & CPS' | 'Neurodiversité' | 'Numérique';
  cycle: string;
  duration: string;
  description: string;
  keyTakeaways: string[];
  url: string;
  image?: string;
}

export const VIDEOS: VideoResource[] = [
  {
    id: 'dys-pas-grave',
    title: 'DYS, DYS, DYS… C’est pas grave !',
    subtitle: 'Chanson sur la neurodiversité et les troubles DYS',
    category: 'Neurodiversité',
    cycle: 'Élémentaire · Collège',
    duration: '3 min 18',
    description:
      'Une chanson rythmée et bienveillante pour démystifier la dyslexie, la dyspraxie et la dysphasie, et rappeler que chaque cerveau possède ses propres forces.',
    keyTakeaways: [
      'Changer de regard sur les difficultés d’apprentissage.',
      'Valoriser la créativité, la persévérance et les aménagements scolaires.',
    ],
    url: EXTERNAL_LINKS.youtubeChannel,
    image: IMAGES.neurodiversite,
  },
  {
    id: 'libre-responsable-web',
    title: 'Sur le web, je suis libre mais responsable !',
    subtitle: 'La chanson des règles d’Internet',
    category: 'Numérique',
    cycle: 'Élémentaire · Collège',
    duration: '2 min 54',
    description:
      'Un support musical concret pour mémoriser les réflexes essentiels en ligne : protéger sa vie privée, respecter les autres et demander de l’aide face à un contenu choquant.',
    keyTakeaways: [
      'Ne jamais partager d’informations personnelles ni de photos sans accord.',
      'Conserver des preuves et contacter le 3018 en cas de cyberharcèlement.',
    ],
    url: EXTERNAL_LINKS.youtubeChannel,
    image: IMAGES.numerique,
  },
  {
    id: 'ecoute-ton-coeur',
    title: 'Écoute ton cœur !',
    subtitle: 'La chanson des émotions',
    category: 'Émotions & CPS',
    cycle: 'Maternelle · Élémentaire',
    duration: '3 min 05',
    description:
      'Apprendre à mettre des mots sur ce que l’on ressent plutôt que de subir ses émotions. Une porte d’entrée idéale pour les ateliers de parole en classe.',
    keyTakeaways: [
      'Toutes les émotions ont un message utile à entendre.',
      'Respirer, nommer et partager ce que l’on vit permet de retrouver le calme.',
    ],
    url: EXTERNAL_LINKS.youtubeChannel,
    image: IMAGES.emotions,
  },
  {
    id: 'on-est-une-equipe',
    title: 'On est une équipe !',
    subtitle: 'Le secret pour bien vivre ensemble',
    category: 'Chansons',
    cycle: 'Maternelle · Élémentaire · Collège',
    duration: '3 min 12',
    description:
      'Un hymne à l’empathie, à la coopération et au respect mutuel pour renforcer la cohésion du groupe et ne laisser personne de côté dans la cour de récréation.',
    keyTakeaways: [
      'La force d’un groupe vient de la diversité et de l’entraide.',
      'Tendre la main à un élève isolé change le climat de toute la classe.',
    ],
    url: EXTERNAL_LINKS.youtubeChannel,
    image: IMAGES.harcelement,
  },
  {
    id: 'mon-corps-ma-bulle',
    title: 'Mon Corps, Ma Bulle !',
    subtitle: 'La chanson de l’intimité et de l’espace personnel',
    category: 'Prévention',
    cycle: 'Maternelle · Élémentaire',
    duration: '2 min 46',
    description:
      'Comprendre de manière rassurante et adaptée à l’âge que son corps lui appartient, que l’on a le droit de dire non et qu’un adulte de confiance est toujours là pour écouter.',
    keyTakeaways: [
      'Respecter sa bulle personnelle et celle de ses camarades.',
      'Faire la différence entre un bon secret et un secret qui fait du mal.',
    ],
    url: EXTERNAL_LINKS.youtubeChannel,
  },
  {
    id: 'un-pas-vers-toi',
    title: 'Un pas vers toi',
    subtitle: 'Chanson joyeuse sur l’amitié et l’écoute',
    category: 'Chansons',
    cycle: 'Élémentaire · Collège',
    duration: '3 min 02',
    description:
      'Célébrer l’amitié sincère, la bienveillance dans les échanges et la capacité à réparer un malentendu grâce à la communication non violente.',
    keyTakeaways: [
      'Oser aller vers l’autre avec curiosité et respect.',
      'Privilégier le dialogue apaisé pour résoudre les désaccords.',
    ],
    url: EXTERNAL_LINKS.youtubeChannel,
  },
];

export interface HelpScenario {
  id: string;
  role: string;
  title: string;
  steps: string[];
  contactLabel: string;
  contactNumber: string;
}

export const HARCELEMENT_SCENARIOS: HelpScenario[] = [
  {
    id: 'victime',
    role: 'Je vis du harcèlement',
    title: 'Tu n’es pas seul et tu n’es jamais responsable',
    steps: [
      'Ne garde pas cette situation pour toi : parle-en rapidement à un adulte de confiance (parent, professeur, CPE, infirmière scolaire).',
      'En cas de messages ou publications sur les réseaux sociaux, ne réponds pas aux provocations mais fais des captures d’écran datées.',
      'Tu peux appeler de façon gratuite, anonyme et confidentielle un professionnel formé pour t’écouter et t’aider à agir.',
    ],
    contactLabel: 'Appeler ou tchatter',
    contactNumber: '3018',
  },
  {
    id: 'temoin',
    role: 'Je suis témoin',
    title: 'Le silence renforce le harcèlement, la parole protège',
    steps: [
      'Ne partage jamais, ne commente pas et ne ris pas d’une vidéo, photo ou rumeur humiliante.',
      'Reste proche de la personne mise à l’écart et montre-lui qu’elle n’est pas isolée.',
      'Signale les faits à un adulte de l’établissement ou à un élève ambassadeur : dénoncer une violence, c’est protéger quelqu’un.',
    ],
    contactLabel: 'Signaler et s’informer',
    contactNumber: '3018',
  },
  {
    id: 'ambassadeur',
    role: 'Élève ambassadeur',
    title: 'Agir en équipe pour un climat scolaire serein',
    steps: [
      'Observer avec bienveillance les moments d’isolement dans la cour, au self ou aux abords de l’établissement.',
      'Animer des temps de sensibilisation (affiches, capsules vidéo, débats) lors de la journée NAH et tout au long de l’année.',
      'Servir de relais de confiance entre les élèves et l’équipe ressource pHARe de l’établissement.',
    ],
    contactLabel: 'Portail national',
    contactNumber: 'pHARe',
  },
  {
    id: 'parent',
    role: 'Parent ou enseignant',
    title: 'Repérer les signaux et sécuriser la prise en charge',
    steps: [
      'Être attentif aux changements soudains : fatigue, repli sur soi, chute des résultats, refus d’aller à l’école ou irritabilité.',
      'Accueillir la parole sans minimiser ni culpabiliser, puis formaliser les faits par écrit avec dates et témoins.',
      'Prendre rendez-vous avec la direction ou le référent harcèlement pour déclencher le protocole de protection adapté.',
    ],
    contactLabel: 'Écoute et accompagnement',
    contactNumber: '3018',
  },
];

export interface OsbdStep {
  letter: string;
  label: string;
  title: string;
  explanation: string;
  avoid: string;
  prefer: string;
}

export const CNV_STEPS: OsbdStep[] = [
  {
    letter: 'O',
    label: 'Observation',
    title: 'Décrire les faits sans juger',
    explanation:
      'S’appuyer sur ce qui s’est réellement passé, comme le filmerait une caméra, sans étiquette ni interprétation.',
    avoid: '« Tu es toujours méchant et tu ne m’écoutes jamais. »',
    prefer: '« Hier pendant la récréation, quand j’ai voulu parler, tu m’as coupé la parole deux fois. »',
  },
  {
    letter: 'S',
    label: 'Sentiment',
    title: 'Nommer l’émotion ressentie',
    explanation:
      'Exprimer ce que la situation provoque en soi à la première personne (« Je me sens… ») pour ouvrir l’écoute.',
    avoid: '« Tu me mets hors de moi ! »',
    prefer: '« Je me suis senti triste et mis à l’écart. »',
  },
  {
    letter: 'B',
    label: 'Besoin',
    title: 'Identifier le besoin fondamental',
    explanation:
      'Derrière chaque émotion se cache un besoin universel : respect, écoute, sécurité, reconnaissance ou repos.',
    avoid: '« Tu ne comprends rien aux règles. »',
    prefer: '« J’ai besoin d’être écouté jusqu’au bout pour me sentir respecté dans le groupe. »',
  },
  {
    letter: 'D',
    label: 'Demande',
    title: 'Formuler une action concrète',
    explanation:
      'Proposer une demande claire, positive, réaliste et négociable qui aide à améliorer la situation dès maintenant.',
    avoid: '« Arrête d’être pénible. »',
    prefer: '« Est-ce que tu serais d’accord pour qu’on parle chacun notre tour quand on discute ? »',
  },
];

export interface DysProfile {
  name: string;
  domain: string;
  description: string;
  adaptation: string;
}

export const DYS_PROFILES: DysProfile[] = [
  {
    name: 'Dyslexie',
    domain: 'Lecture et décodage',
    description:
      'Trouble durable de l’identification des mots écrits, qui rend la lecture plus lente et coûteuse en énergie.',
    adaptation: 'Aérer les textes, utiliser une police lisible, privilégier les consignes lues à voix haute.',
  },
  {
    name: 'Dysorthographie',
    domain: 'Production d’écrit',
    description:
      'Difficulté à mémoriser et appliquer la transcription orthographique des mots malgré une bonne compréhension.',
    adaptation: 'Dissocier le fond de la forme, autoriser les outils numériques ou les cartes mentales.',
  },
  {
    name: 'Dyspraxie',
    domain: 'Coordination et geste',
    description:
      'Trouble de la planification et de l’automatisation des gestes moteurs, pouvant affecter l’écriture manuelle ou le repérage spatial.',
    adaptation: 'Réduire la copie inutile, proposer des supports déjà prêts ou le clavier selon le besoin.',
  },
  {
    name: 'Dysphasie',
    domain: 'Langage oral',
    description:
      'Trouble structurel du développement du langage oral touchant l’expression et/ou la compréhension verbale.',
    adaptation: 'Reformuler avec des phrases courtes, appuyer les consignes par des repères visuels.',
  },
  {
    name: 'Dyscalculie',
    domain: 'Nombres et calculs',
    description:
      'Difficulté spécifique à percevoir les quantités, mémoriser les tables et automatiser les procédures mathématiques.',
    adaptation: 'Manipuler du concret, autoriser des fiches mémo et décomposer les problèmes étape par étape.',
  },
  {
    name: 'TDAH',
    domain: 'Attention et impulsivité',
    description:
      'Trouble neurodéveloppemental affectant la régulation de l’attention, de l’activité motrice et des fonctions exécutives.',
    adaptation: 'Séquencer les tâches en étapes courtes, offrir des pauses actives et un cadre rassurant.',
  },
];

export interface GuideResource {
  id: string;
  title: string;
  audience: 'Élèves' | 'Enseignants' | 'Parents';
  category: string;
  description: string;
  actionLabel: string;
  url: string;
}

export const GUIDE_RESOURCES: GuideResource[] = [
  {
    id: 'guide-niveaux-slides',
    title: 'Diaporamas & chansons par niveau (PS → 3ème)',
    audience: 'Enseignants',
    category: 'Supports de séance',
    description:
      'Accès direct aux 12 pages de niveaux avec les 72 diaporamas Google Slides (Gmail de base et @ndtramontane) et les 36 chansons.',
    actionLabel: 'Ouvrir le site d’origine',
    url: EXTERNAL_LINKS.originalSite,
  },
  {
    id: 'guide-youtube',
    title: 'Chaîne vidéo & chansons @EVAREVARS',
    audience: 'Enseignants',
    category: 'Audio & vidéo',
    description:
      'Retrouvez l’ensemble des chansons éducatives pour accompagner vos séances en classe de maternelle, élémentaire et collège.',
    actionLabel: 'Ouvrir YouTube',
    url: EXTERNAL_LINKS.youtubeChannel,
  },
  {
    id: 'guide-ambassadeurs',
    title: 'Prévention du harcèlement & élèves ambassadeurs',
    audience: 'Élèves',
    category: 'Harcèlement',
    description:
      'Repères pratiques pour écouter ses pairs, organiser une action de sensibilisation et relayer efficacement vers les adultes.',
    actionLabel: 'Voir Non au Harcèlement',
    url: EXTERNAL_LINKS.nonAuHarcelement,
  },
  {
    id: 'guide-3018',
    title: 'Signalement cyberharcèlement & application 3018',
    audience: 'Élèves',
    category: 'Numérique',
    description:
      'Numéro gratuit, anonyme et confidentiel pour signaler des violences en ligne et obtenir le retrait rapide de contenus.',
    actionLabel: 'Accéder à 3018.fr',
    url: EXTERNAL_LINKS.eEnfance3018,
  },
  {
    id: 'guide-phare',
    title: 'Dispositif pHARe & climat scolaire',
    audience: 'Parents',
    category: 'Prévention',
    description:
      'Présentation du plan de prévention du harcèlement scolaire et des protocoles mis en place dans les établissements.',
    actionLabel: 'Découvrir le plan pHARe',
    url: EXTERNAL_LINKS.phare,
  },
  {
    id: 'guide-fil-sante',
    title: 'Écoute santé et vie affective des jeunes',
    audience: 'Parents',
    category: 'Santé & écoute',
    description:
      'Des professionnels (médecins, psychologues) disponibles pour répondre aux questionnements des 12-25 ans et de leur entourage.',
    actionLabel: 'Visiter Fil Santé Jeunes',
    url: EXTERNAL_LINKS.filSanteJeunes,
  },
];

export const DIGITAL_RULES = [
  {
    number: '01',
    title: 'Protéger sa vie privée',
    detail: 'Garder ses mots de passe secrets et ne jamais divulguer son adresse, son établissement ou son numéro publiquement.',
  },
  {
    number: '02',
    title: 'Respecter l’image d’autrui',
    detail: 'Toujours demander l’accord explicite avant de publier la photo, la vidéo ou la conversation d’une autre personne.',
  },
  {
    number: '03',
    title: 'Ne jamais relayer la haine',
    detail: 'Refuser de transférer une rumeur ou un contenu humiliant : un clic peut amplifier durablement une souffrance.',
  },
  {
    number: '04',
    title: 'Garder des preuves et alerter',
    detail: 'En cas de menace ou de moqueries répétées, bloquer le compte, faire des captures d’écran et contacter le 3018.',
  },
  {
    number: '05',
    title: 'Vérifier avant de croire',
    detail: 'Exercer son esprit critique face aux rumeurs, aux montages et aux défis viraux qui circulent sur les réseaux.',
  },
];

export const EMERGENCY_NUMBERS = [
  {
    number: '3018',
    title: 'Harcèlement scolaire & cyberharcèlement',
    availability: 'Gratuit · Anonyme · 7j/7 de 9h à 23h',
    description:
      'Écoute par téléphone ou tchat pour les jeunes et les familles face au harcèlement à l’école, au cyberharcèlement ou à la diffusion d’images.',
    href: 'tel:3018',
    website: EXTERNAL_LINKS.eEnfance3018,
  },
  {
    number: '119',
    title: 'Enfance en danger',
    availability: 'Gratuit · 24h/24 et 7j/7',
    description:
      'Numéro national d’urgence et d’écoute pour tout enfant ou adulte témoin d’une situation de maltraitance ou de danger.',
    href: 'tel:119',
    website: EXTERNAL_LINKS.allo119,
  },
  {
    number: '0 800 235 236',
    title: 'Fil Santé Jeunes',
    availability: 'Gratuit · Anonyme · Tous les jours de 9h à 23h',
    description:
      'Équipe pluridisciplinaire disponible pour échanger sans jugement sur la santé, les émotions et la vie affective.',
    href: 'tel:0800235236',
    website: EXTERNAL_LINKS.filSanteJeunes,
  },
];
