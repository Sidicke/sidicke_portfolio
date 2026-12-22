// Central project and proof data. French and English copy live together so a
// missing translation is visible during review. No invented metrics or links.

export const competencies = [
  {
    id: 'agentic',
    number: '01',
    title: { fr: 'Dev Agentique & Systèmes', en: 'Agentic Dev & Systems' },
    promise: {
      fr: 'Des applications fiables, des SaaS et des automatisations IA que vous gardez sous contrôle.',
      en: 'Reliable applications, SaaS products and AI automations that stay under your control.',
    },
    badges: ['Python', 'Django REST', 'PostgreSQL', 'React', 'Flutter', 'Agents IA'],
  },
  {
    id: 'motion_ai',
    number: '02',
    title: { fr: 'Motion Design IA', en: 'AI Motion Design' },
    promise: {
      fr: 'Des animations rythmées, générées à partir d’un brief, d’une application ou d’un scénario.',
      en: 'Rhythmic animations built from a brief, an app or a script.',
    },
    badges: ['Remotion', 'Motion IA', 'Code-to-Video'],
  },
  {
    id: 'video_edit',
    number: '03',
    title: { fr: 'Montage Vidéo', en: 'Video Editing' },
    promise: {
      fr: 'Des vidéos brutes transformées en contenus dynamiques, sous-titrés et prêts à publier.',
      en: 'Raw footage turned into dynamic, captioned videos ready to publish.',
    },
    badges: ['Video Studio', 'FFmpeg', 'Sous-titres dynamiques'],
  },
  {
    id: 'blender_3d',
    number: '04',
    title: { fr: 'Création 3D Blender', en: 'Blender 3D Creation' },
    promise: {
      fr: 'Des objets et des scènes 3D sur mesure pour sublimer vos produits et vos vidéos.',
      en: 'Custom 3D objects and scenes that lift your products and videos.',
    },
    badges: ['Blender 3D', 'Modélisation', 'Éclairage', 'Rendu'],
  },
];

export const zennshop = {
  stack: ['Next.js 16', 'React 19', 'NestJS 11', 'PostgreSQL / Prisma', 'Tailwind CSS 4', 'Socket.io', 'PayDunya'],
  screenshots: [
    { id: '01-accueil', src: '/media/projects/zennshop/01-accueil.webp', width: 1440, height: 844 },
    { id: '02-marketplace', src: '/media/projects/zennshop/02-marketplace.webp', width: 1440, height: 844 },
    { id: '03-boutique', src: '/media/projects/zennshop/03-boutique.webp', width: 1440, height: 844 },
    { id: '04-produit', src: '/media/projects/zennshop/04-produit.webp', width: 1440, height: 844 },
    { id: '05-recherche', src: '/media/projects/zennshop/05-recherche.webp', width: 1440, height: 844 },
    { id: '06-connexion', src: '/media/projects/zennshop/06-connexion.webp', width: 1440, height: 844 },
    { id: '07-marketplace-mobile', src: '/media/projects/zennshop/07-marketplace-mobile.webp', width: 375, height: 844 },
  ],
  demoMessage: {
    fr: 'Bonjour, j’aimerais voir une démo de ZennShop v1',
    en: 'Hello, I would like to see a demo of ZennShop v1',
  },
};

export const proofOrder = [
  'tekbot-interview',
  'zennshop-launch-16x9',
  'zennshop-launch-9x16',
  'video-edit-cars',
  'video-edit-cles',
  'blender-turntable',
  'zennshop-demo',
];

export const proofs = [
  {
    id: 'tekbot-interview',
    competency: 'agentic',
    category: { fr: 'Interview', en: 'Interview' },
    title: { fr: 'Interview sur place — TEKBOT 2025', en: 'On-site interview — TEKBOT 2025' },
    summary: {
      fr: 'Le contexte humain du challenge, filmé sur place pendant les quarts de finale.',
      en: 'The human context of the challenge, filmed on site during the quarter-finals.',
    },
    objective: {
      fr: 'Garder une trace du travail d’équipe et du contexte réel de la compétition.',
      en: 'Keep a record of the team work and the real context of the competition.',
    },
    execution: {
      fr: 'Interview de 43 secondes, ré-encodée pour le web en MP4 H.264 et WebM avec une miniature.',
      en: 'A 43-second interview, re-encoded for the web in H.264 MP4 and WebM with a poster image.',
    },
    tools: ['Interview', 'H.264', 'WebM'],
    aspect: '9:16',
    duration: '00:43',
    preview: '/media/projects/tekbot/interview.mp4',
    full: '/media/projects/tekbot/interview.mp4',
    webm: '/media/projects/tekbot/interview.webm',
    poster: '/media/projects/tekbot/interview-poster.webp',
    disclaimer: {
      fr: 'Cette interview apporte le contexte humain du challenge. Elle ne constitue pas une démonstration du robot.',
      en: 'This interview provides the human context of the challenge. It is not a demonstration of the robot.',
    },
  },
  {
    id: 'zennshop-launch-16x9',
    competency: 'motion_ai',
    category: { fr: 'Motion IA', en: 'AI Motion' },
    title: { fr: 'ZennShop — Film de lancement 16:9', en: 'ZennShop — 16:9 launch film' },
    summary: {
      fr: 'Un film de 53 secondes pour présenter la marketplace et son expérience d’achat.',
      en: 'A 53-second film introducing the marketplace and its shopping experience.',
    },
    objective: {
      fr: 'Présenter ZennShop de façon claire et donner envie d’ouvrir une boutique.',
      en: 'Present ZennShop clearly and make people want to open a shop.',
    },
    execution: {
      fr: 'Écriture, animation et montage. Version paysage 1920 × 1080 avec son.',
      en: 'Script, animation and edit. Landscape 1920 × 1080 version with sound.',
    },
    tools: ['Motion IA', 'Montage', '16:9'],
    aspect: '16:9',
    duration: '00:53',
    preview: '/media/projects/zennshop/launch-16x9-preview.mp4',
    full: '/media/projects/zennshop/launch-16x9.mp4',
    poster: '/media/projects/zennshop/launch-16x9-poster.webp',
  },
  {
    id: 'zennshop-launch-9x16',
    competency: 'motion_ai',
    category: { fr: 'Motion IA', en: 'AI Motion' },
    title: { fr: 'ZennShop — Film de lancement 9:16', en: 'ZennShop — 9:16 launch film' },
    summary: {
      fr: 'La même histoire, pensée pour les écrans verticaux : Reels, TikTok et statut WhatsApp.',
      en: 'The same story, made for vertical screens: Reels, TikTok and WhatsApp status.',
    },
    objective: {
      fr: 'Diffuser le film sur les formats courts sans rogner l’image.',
      en: 'Publish the film in short formats without cropping the image.',
    },
    execution: {
      fr: 'Version verticale 1080 × 1920 avec son, conservée dans un cadre téléphone.',
      en: 'Vertical 1080 × 1920 version with sound, kept inside a phone frame.',
    },
    tools: ['Motion IA', 'Montage', '9:16'],
    aspect: '9:16',
    duration: '00:53',
    preview: '/media/projects/zennshop/launch-9x16-preview.mp4',
    full: '/media/projects/zennshop/launch-9x16.mp4',
    poster: '/media/projects/zennshop/launch-9x16-poster.webp',
  },
  {
    id: 'video-edit-cars',
    competency: 'video_edit',
    category: { fr: 'Montage', en: 'Edit' },
    title: { fr: 'Cars version IA — format court', en: 'Cars AI version — short format' },
    summary: {
      fr: 'Un montage court et rythmé autour d’une idée simple : des voitures pilotées par une IA.',
      en: 'A short, rhythmic edit around a simple idea: cars driven by an AI.',
    },
    objective: {
      fr: 'Transformer une idée en vidéo verticale compréhensible en quelques secondes.',
      en: 'Turn an idea into a vertical video that reads in a few seconds.',
    },
    execution: {
      fr: 'Sélection des plans, rythme, sous-titres et habillage pour un format 9:16.',
      en: 'Shot selection, pacing, captions and graphics for a 9:16 format.',
    },
    tools: ['Montage', 'Sous-titres', '9:16'],
    aspect: '9:16',
    duration: '00:24',
    preview: '/media/proofs/video-edit/cars-preview.mp4',
    full: '/media/proofs/video-edit/cars.mp4',
    poster: '/media/proofs/video-edit/cars-poster.webp',
  },
  {
    id: 'video-edit-cles',
    competency: 'video_edit',
    category: { fr: 'Montage', en: 'Edit' },
    title: { fr: 'Tes clés en 3D — montage', en: 'Your keys in 3D — edit' },
    summary: {
      fr: 'Un montage qui relie une modélisation Blender, un objet réel et un rythme de vidéo courte.',
      en: 'An edit connecting a Blender model, a real object and short-video pacing.',
    },
    objective: {
      fr: 'Montrer le passage d’une idée 3D à un objet réel, sans perdre le spectateur.',
      en: 'Show the move from a 3D idea to a real object without losing the viewer.',
    },
    execution: {
      fr: 'Sélection des extraits, sous-titres, transitions et habillage vertical.',
      en: 'Clip selection, captions, transitions and vertical graphics.',
    },
    tools: ['Blender', 'Montage', 'Sous-titres'],
    aspect: '9:16',
    duration: '00:47',
    preview: '/media/proofs/video-edit/cles-3d-preview.mp4',
    full: '/media/proofs/video-edit/cles-3d.mp4',
    poster: '/media/proofs/video-edit/cles-3d-poster.webp',
  },
  {
    id: 'blender-turntable',
    competency: 'blender_3d',
    category: { fr: '3D Blender', en: 'Blender 3D' },
    title: { fr: 'Le Nœud Central — turntable 360°', en: 'The Central Node — 360° turntable' },
    summary: {
      fr: 'Une boucle de 6 secondes pour regarder l’objet sous tous les angles.',
      en: 'A 6-second loop to see the object from every angle.',
    },
    objective: {
      fr: 'Présenter un objet 3D sobre, lisible et réutilisable dans une page produit.',
      en: 'Present a clean 3D object that stays readable in a product page.',
    },
    execution: {
      fr: 'Modélisation, chanfreins, matériaux titane et graphite, éclairage studio. Rendu Blender EEVEE.',
      en: 'Modelling, bevelled edges, titanium and graphite materials, studio lighting. Blender EEVEE render.',
    },
    tools: ['Blender', 'EEVEE', 'Turntable'],
    aspect: '16:9',
    duration: '00:06',
    preview: '/media/blender/turntable.mp4',
    full: '/media/blender/turntable.mp4',
    webm: '/media/blender/turntable.webm',
    poster: '/media/blender/turntable-poster.webp',
    disclaimer: {
      fr: 'Rendu 3D original créé pour ce portfolio. Il ne représente pas un produit client.',
      en: 'Original 3D render created for this portfolio. It does not represent a client product.',
    },
  },
  {
    id: 'zennshop-demo',
    competency: 'saas',
    category: { fr: 'SaaS', en: 'SaaS' },
    title: { fr: 'ZennShop v1 — aperçu local', en: 'ZennShop v1 — local walkthrough' },
    summary: {
      fr: 'La première version tourne en local. Aucune URL publique n’est disponible pour le moment.',
      en: 'The first version runs locally. No public URL is available yet.',
    },
    objective: {
      fr: 'Montrer les parcours clés de la v1 sur demande.',
      en: 'Show the key v1 flows on request.',
    },
    execution: {
      fr: 'Les captures de la v1 sont disponibles dans l’étude de cas. Une capture vidéo locale pourra être ajoutée.',
      en: 'v1 screenshots are available in the case study. A local screen recording can be added later.',
    },
    tools: ['SaaS', 'v1 locale'],
    aspect: '16:9',
    duration: '00:00',
    preview: '',
    full: '',
    poster: '',
    isPlaceholder: true,
    disclaimer: {
      fr: 'Aucune démo publique ni adresse locale n’est exposée. Demandez une démonstration.',
      en: 'No public demo or local address is exposed. Ask for a walkthrough.',
    },
  },
];

export const proofById = Object.fromEntries(proofs.map(proof => [proof.id, proof]));
