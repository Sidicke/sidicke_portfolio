// Public facts only. Editorial questions remain in docs/EDITORIAL.md.
export const profile = {
  name: 'ABOUBAKAR ADRAMANE', email: 'faouziatoudounna@gmail.com',
  github: 'https://github.com/Sidicke', whatsapp: '+2290168765927', location: 'Bénin',
  portrait: { src: '/assets/portrait-hero-photo.jpg', alt: 'Aboubakar Adramane en costume bleu', width: 6000, height: 4000, position: '50% 42%', fit: 'cover' },
  aboutPhoto: { src: '/assets/portrait-about-photo.jpg', alt: 'Aboubakar Adramane avec son ordinateur', width: 6000, height: 4000, position: '55% 35%', fit: 'cover' },
};
export const projects = [
  {
    slug: 'hopitel', name: 'HOPITEL', category: 'Plateforme e-santé', year: '2026', kind: 'health',
    title: 'Un parcours de soins. Plusieurs interfaces. Un même socle.',
    summary: 'Relier patients, médecins et hôpitaux autour des étapes du parcours patient.',
    role: 'Développement principalement backend', context: 'Soutenance de licence · Réalisé en binôme',
    status: 'Prototype académique', tags: ['Django REST Framework', 'PostgreSQL', 'React', 'Flutter'], cover: null,
    takeaway: 'Le backend comme point de rencontre entre les acteurs et les interfaces.',
    chapters: [
      { id: 'probleme', label: 'Le problème', title: 'Le patient avance. L’information doit suivre.', paragraphs: [
        'Le parcours de soins ne se résume pas à une consultation. Il commence par la recherche d’un établissement ou d’un service, se poursuit avec la prise de rendez-vous, puis avec la consultation et l’accès aux résultats. À chaque étape, plusieurs personnes ont besoin d’informations différentes sur une même situation.',
        'HOPITEL est né de cette fragmentation. L’objectif du projet est de relier patients, médecins et hôpitaux dans une plateforme web et mobile, afin de penser le parcours dans sa continuité. Ce problème a servi de point de départ à notre projet de soutenance de licence, réalisé en binôme.'
      ] },
      { id: 'fonctionnement', label: 'Le fonctionnement', title: 'Deux interfaces, une logique partagée.', paragraphs: [
        'L’application mobile est construite avec Flutter et l’interface web avec React. Elles communiquent avec un backend Django REST Framework, relié à une base PostgreSQL. Le backend occupe la place centrale : il expose les échanges nécessaires aux interfaces et organise les données communes.',
        'Cette séparation est importante. Une interface présente une action à l’utilisateur ; l’API reçoit sa demande ; la logique applicative détermine ce qui est autorisé et ce qui doit être enregistré. Les données ne dépendent donc pas de l’écran qui les affiche.',
        'Le parcours visé commence par la recherche d’un établissement ou d’un service, avec une géolocalisation évoquée dans le périmètre. Il relie ensuite le rendez-vous à la consultation puis à l’accès aux informations patient et aux résultats. Il s’agit du parcours décrit par le projet, pas d’une démonstration que chaque étape est entièrement livrée.'
      ] },
      { id: 'role', label: 'Mon rôle', title: 'Construire la partie qui relie le reste.', paragraphs: [
        'Ma contribution était principalement le développement backend. Mon travail se situe au niveau du socle applicatif : la relation entre les données, les échanges avec les interfaces et la logique qui permet aux différents acteurs de travailler dans un même système.',
        'HOPITEL reste une réalisation de binôme. Les interfaces mobile et web font partie de l’architecture collective du projet ; je ne m’attribue pas seul leur conception et leur développement. Cette collaboration implique de penser le backend comme un contrat compréhensible par les autres parties de l’application.'
      ] },
      { id: 'choix', label: 'Les choix techniques', title: 'Les permissions font partie du produit.', diagram: 'architecture', paragraphs: [
        'Un patient, un médecin et un acteur hospitalier ne doivent pas avoir les mêmes possibilités d’action. Dans ce type de système, identifier une personne ne suffit pas : chaque opération doit aussi être liée à un rôle et à un périmètre de données. C’est ce qui rend les comptes et les permissions structurants pour le backend.',
        'Django REST Framework porte l’API et PostgreSQL constitue le socle de données relationnelles. L’authentification JWT est prévue dans l’architecture décrite. Flutter et React séparent les usages mobile et web tout en s’appuyant sur le même backend. Cette organisation rend les responsabilités lisibles : présentation, règles applicatives et données.',
        'La confidentialité des informations de santé impose de distinguer un prototype fonctionnel d’un système prêt à être exploité. Une architecture cohérente est une base de travail ; elle ne vaut ni audit de sécurité ni validation médicale.'
      ] },
      { id: 'resultat', label: 'Le résultat', title: 'Un prototype présenté en soutenance.', paragraphs: [
        'Le projet de soutenance, réalisé en binôme, a été présenté le 8 juillet 2026 dans le cadre de ma formation en informatique et télécommunications à l’INSTI de Lokossa.',
        'Il matérialise un travail de développement collectif autour d’un besoin concret, avec une architecture web et mobile et une contribution principalement backend de ma part.'
      ], highlight: 'Soutenance de licence · 8 juillet 2026' },
      { id: 'limites', label: 'Les limites actuelles', title: 'Un prototype académique, pas un service hospitalier.', paragraphs: [
        'HOPITEL n’a pas été validé sur le terrain dans un établissement de santé. Aucun établissement utilisateur, impact médical ou gain de temps mesuré n’est revendiqué. Un hébergement technique ne constitue pas une exploitation hospitalière.',
        'Le périmètre décrit comprend des comptes pour les patients, médecins, administrateurs d’établissement, administrateur général et laborantins ; la recherche avec géolocalisation ; les rendez-vous et consultations ; le dossier patient ; les résultats PDF avec code ; la messagerie, les notifications et un assistant conversationnel pour lequel une approche RAG a été évoquée. Ces éléments décrivent le périmètre discuté, mais les documents disponibles ne permettent pas d’établir lesquels ont été intégralement implémentés et testés. Je ne les présente donc pas comme autant de modules livrés.'
      ] },
    ],
  },
  {
    slug: 'climate-insight', name: 'Climate Insight', category: 'Climat & compréhension des données', year: '2025', kind: 'climate',
    title: 'De la donnée climatique à une information compréhensible.',
    summary: 'Un projet de suivi climatique et d’empreinte carbone, pensé pour les populations et les agriculteurs.',
    role: 'Contribution backend', context: 'GAIAthon 2025 · Projet d’équipe', status: '2ᵉ place nationale',
    tags: ['Backend', 'Données satellitaires', 'Information climatique'], cover: null,
    takeaway: 'Faire le lien entre une information complexe et les personnes auxquelles elle s’adresse.',
    chapters: [
      { id: 'probleme', label: 'Le problème', title: 'Disposer de données ne suffit pas à les comprendre.', paragraphs: [
        'Les données climatiques et satellitaires décrivent des phénomènes complexes. Leur intérêt pour une population ou un agriculteur dépend de la manière dont elles sont interprétées, contextualisées et présentées.',
        'Climate Insight cherche à réduire cette distance. Le projet associe suivi climatique, empreinte carbone et interprétation de données satellitaires, avec l’objectif d’informer les populations et d’accompagner les agriculteurs.'
      ] },
      { id: 'fonctionnement', label: 'Le fonctionnement', title: 'Observer, interpréter, rendre lisible.', paragraphs: [
        'Le principe consiste à partir de données sur l’environnement, à leur donner du sens, puis à les restituer sous une forme compréhensible par leur destinataire. La donnée est un point de départ ; l’information utile est le résultat recherché.',
        'Cette chaîne impose de garder le lien entre ce qui est observé et ce qui est expliqué. Une information destinée à accompagner une décision doit rester compréhensible sans masquer ce que les données permettent réellement de conclure.'
      ], diagram: 'climate' },
      { id: 'role', label: 'Mon rôle', title: 'Contribuer au backend d’une solution collective.', paragraphs: [
        'J’ai contribué au backend au sein de l’équipe du GAIAthon 2025. Ma place se situe dans la construction de la solution logicielle qui soutient l’accès et la circulation de l’information.',
        'Le résultat présenté au concours appartient à l’équipe. La distinction obtenue ne doit pas être confondue avec une réalisation individuelle de tous les traitements, des interfaces ou de l’analyse des données.'
      ] },
      { id: 'choix', label: 'Les choix de conception', title: 'Partir du destinataire de l’information.', paragraphs: [
        'Le choix central du projet est de relier le suivi climatique à des usages compréhensibles par les populations et les agriculteurs. Cela invite à considérer la lisibilité de l’information comme une partie du problème technique.',
        'L’étude reste au niveau de cette démarche et de ma contribution backend. Elle ne prête pas au projet un modèle prédictif, une précision de mesure ou une architecture technique qui ne seraient pas établis.'
      ] },
      { id: 'resultat', label: 'Le résultat', title: 'Une deuxième place nationale au GAIAthon.', paragraphs: [
        'L’équipe a obtenu la deuxième place nationale au GAIAthon 2025. Ce résultat reconnaît le projet présenté dans le cadre du concours.',
        'Cette expérience met en relation développement backend, travail d’équipe et compréhension d’un besoin qui dépasse l’interface logicielle.'
      ], highlight: '2ᵉ place nationale · GAIAthon 2025' },
      { id: 'limites', label: 'Les limites actuelles', title: 'Un résultat de concours, un impact à distinguer.', paragraphs: [
        'Le classement ne démontre ni gain de rendement agricole, ni performance prédictive, ni adoption réelle. L’accompagnement des agriculteurs est l’objectif du projet, pas un effet mesuré que je peux lui attribuer.',
        'La présentation se concentre sur le besoin, le principe de fonctionnement et le rôle backend. Elle ne constitue pas une validation scientifique ou une recommandation agronomique.'
      ] },
    ],
  },
  {
    slug: 'tekbot-robotics', name: 'Tekbot Robotics', category: 'Robotique & vision par ordinateur', year: '2025', kind: 'robot',
    title: 'Quand le code doit composer avec le monde réel.',
    summary: 'Une expérience où perception, développement et coordination d’équipe se rencontrent.',
    role: 'Chef de pôle IT & développeur IA', context: 'TEKBOT Robotics Challenge · Projet d’équipe', status: 'Quarts de finale',
    tags: ['ROS', 'Vision par ordinateur', 'Données & tests'], cover: null,
    takeaway: 'Relier les composants techniques et les personnes qui les font fonctionner.',
    chapters: [
      { id: 'probleme', label: 'Le problème', title: 'Un programme rencontre un environnement imparfait.', paragraphs: [
        'Un système robotique ne travaille pas uniquement avec des entrées bien rangées. Il doit interpréter ce qu’il perçoit et relier le résultat de cette perception à un comportement physique.',
        'Au TEKBOT Robotics Challenge 2025, le travail collectif demande de faire tenir ensemble plusieurs dimensions : logiciel, vision, données et tests. Une fonction isolée ne suffit pas ; c’est leur articulation qui rend le système exploitable.'
      ] },
      { id: 'fonctionnement', label: 'Le fonctionnement', title: 'De la perception à la validation.', paragraphs: [
        'Le travail évoqué dans cette expérience comprend la préparation de données, la vision par ordinateur, la classification d’objets ainsi que le développement et les tests de systèmes robotiques. Mon implication comprend également ROS.',
        'Le schéma de lecture relie observation, interprétation et action. Il explique le type de problème rencontré en robotique ; il ne prétend pas reproduire le robot du concours ou sa mission exacte.'
      ], diagram: 'robot' },
      { id: 'role', label: 'Mon rôle', title: 'Tenir une responsabilité technique et collective.', paragraphs: [
        'J’ai occupé le rôle de chef de pôle IT et développeur IA. Il associe une implication technique dans le système et une responsabilité dans le travail de l’équipe.',
        'Cette double place oblige à garder une vue d’ensemble : comprendre comment un travail de données ou de vision rejoint les autres composants, et comment les contributions individuelles s’inscrivent dans un résultat collectif. Je distingue ce rôle de la réalisation de tous les composants du robot.'
      ] },
      { id: 'choix', label: 'Les choix de travail', title: 'Tester les connexions autant que les composants.', paragraphs: [
        'La préparation des données et la classification d’objets prennent leur sens lorsqu’elles rejoignent le comportement attendu du système. Le développement doit donc s’accompagner de tests et d’une validation de ce qui fonctionne réellement.',
        'L’implication dans ROS s’inscrit dans cette logique d’intégration. L’expérience m’a appris à regarder les relations entre les composants, plutôt qu’à considérer le code comme une fin en soi. Les objectifs discutés pendant la préparation restent distincts des fonctions effectivement réalisées.'
      ] },
      { id: 'resultat', label: 'Le résultat', title: 'Une équipe arrivée en quarts de finale.', paragraphs: [
        'L’équipe a atteint les quarts de finale du TEKBOT Robotics Challenge 2025. C’est le résultat du travail collectif présenté au concours.',
        'Pour moi, cette expérience relie responsabilité de pôle, développement IA et confrontation au réel. Elle nourrit aujourd’hui ma manière d’aborder les systèmes logiciels et les workflows assistés par IA.'
      ], highlight: 'Quarts de finale · TEKBOT 2025' },
      { id: 'limites', label: 'Les limites actuelles', title: 'Décrire le travail sans extrapoler les capacités.', paragraphs: [
        'Le classement ne constitue pas une mesure générale de fiabilité, de précision de vision ou d’autonomie du robot. Aucune de ces performances n’est revendiquée ici.',
        'Cette étude porte sur mon rôle, les domaines de travail et le résultat du concours. Le schéma est pédagogique et ne représente ni un modèle de robot précis, ni une liste exhaustive de modules livrés.'
      ] },
    ],
  },
];
export const automation = {
  slug: 'automatisation-prospection', name: 'Prospection, sous contrôle', category: 'Automatisation de services', year: '', kind: 'workflow',
  title: 'Relier les outils. Garder la décision.', summary: 'De la recherche de prospects au déclenchement d’un contact, avec une analyse et une validation humaines.',
  role: 'Construction du workflow', context: 'Réalisation complémentaire', status: 'Workflow personnel',
  tags: ['Google Maps', 'Apify', 'Telegram', 'WhatsApp'], cover: null,
  takeaway: 'L’automatisation prépare le travail. La décision de contacter reste humaine.',
  chapters: [
    { id: 'probleme', label: 'Le problème', title: 'La prospection commence bien avant le message.', paragraphs: ['Rechercher des entreprises, rassembler leurs informations et décider lesquelles contacter mobilise plusieurs outils. Sans fil conducteur, ces étapes deviennent une succession de recherches et de manipulations.', 'J’ai construit un workflow pour relier cette préparation à une action de contact, tout en conservant une étape d’analyse personnelle. L’objectif est d’organiser le travail, pas de déléguer aveuglément la décision de démarcher.'] },
    { id: 'fonctionnement', label: 'Le fonctionnement', title: 'Quatre étapes, une décision humaine.', paragraphs: ['La recherche s’appuie sur Google Maps et Apify. Les informations collectées sont regroupées dans un document de synthèse que j’utilise pour analyser les prospects.', 'Après cette analyse, un signal donné sur Telegram permet de déclencher un message WhatsApp vers un prospect. Le déclenchement reste lié à mon action. La démonstration présente cette séquence avec une entreprise fictive et ne contacte personne.'], diagram: 'workflow' },
    { id: 'role', label: 'Mon rôle', title: 'Construire l’enchaînement entre les services.', paragraphs: ['J’ai construit ce workflow en organisant le passage entre recherche, synthèse, analyse et déclenchement du contact. Chaque outil intervient à une étape précise.', 'Les services utilisés conservent leur propre rôle. Ma réalisation est l’enchaînement qui permet de passer de leurs résultats à une décision, puis à une action choisie.'] },
    { id: 'choix', label: 'Les choix', title: 'Mettre la validation au bon endroit.', paragraphs: ['Le document de synthèse crée un temps de lecture entre la collecte et le contact. Il me permet d’analyser les informations avant de décider de la suite.', 'Telegram sert de point de commande et WhatsApp de canal de contact. Cette séparation permet de distinguer la préparation des données, le signal de validation et le message destiné au prospect. Ce workflow ne suppose pas l’intervention d’un modèle IA.'] },
    { id: 'resultat', label: 'Le résultat', title: 'Un parcours de travail relié.', paragraphs: ['Le workflow réunit la recherche de prospects, la préparation d’un document d’analyse et le déclenchement d’un contact à partir d’un signal humain.', 'La valeur présentée ici est cet enchaînement et la place explicite de la validation. Aucun volume traité, gain de temps ou taux de conversion chiffré n’est revendiqué.'], highlight: 'Collecter → Analyser → Valider → Contacter' },
    { id: 'limites', label: 'Les limites', title: 'Une démonstration de principe, sans envoi réel.', paragraphs: ['La simulation du portfolio utilise uniquement des données fictives. Elle n’appelle ni les APIs de recherche ni une messagerie, et ne démontre pas leur disponibilité en temps réel.', 'Elle illustre le parcours et le moment de validation humaine. Les résultats commerciaux et la robustesse de chaque intégration ne sont pas présentés comme mesurés.'] },
  ],
};
export const allProjects = [...projects, automation];
export const services = [
  { title: 'Développement backend', intro: 'Des fondations lisibles pour un produit qui tient.', body: 'Architecture applicative, logique métier, API, données et permissions : je relie les règles de votre activité aux interfaces qui les utilisent. L’intégration de services fait partie du système, avec des responsabilités claires et des échanges compréhensibles.', tags: ['Architecture', 'API & données', 'Rôles & permissions'], href: '/projets/hopitel/', label: 'Voir le socle de HOPITEL' },
  { title: 'Orchestration IA', intro: 'Un objectif décomposé. Des contributions vérifiées.', body: 'Je traduis le besoin en tâches, organise le travail des agents et des outils, et les connecte aux ressources existantes. Je guide les implémentations, relis les résultats et les soumets à des tests. L’objectif est un travail cohérent et vérifiable, sous contrôle humain.', tags: ['Décomposition', 'Agents & outils', 'Revue & validation'], href: '#laboratoire', label: 'Dans Video Studio / Remotion Lab' },
  { title: 'Automatisation & intégration', intro: 'Les bons outils, dans le bon ordre.', body: 'Je construis des workflows qui font circuler l’information entre vos services. Collecte, synthèse, analyse et déclenchement : chaque étape a une fonction précise, avec une validation humaine lorsqu’une décision ou un contact l’exige.', tags: ['Services connectés', 'Workflows', 'Validation humaine'], href: '/projets/automatisation-prospection/', label: 'Explorer le workflow de prospection' },
];
