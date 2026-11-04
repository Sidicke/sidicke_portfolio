# Portfolio — Aboubakar Adramane

Portfolio en français et en anglais, avec études de cas, expertises et simulation locale d’un workflow. L’origine de production est `https://aboubakaradramane.online` ; sa configuration DNS et HTTPS doit être vérifiée auprès de l’hébergeur.

## Lancer

Node.js 22 ou ultérieur recommandé. Aucune dépendance à installer.

```bash
npm run dev
```

Ouvrir **http://localhost:4173**. Les modifications sont prises en compte au rafraîchissement de la page. Pour changer de port : `PORT=4174 npm run dev`.

```bash
npm run build    # génère dist/
npm run preview  # sert la version générée
npm test         # liens, contenu, structure HTML et contrastes
```

Ne servir que `dist/`, jamais le dossier racine : le dossier de cadrage privé ne fait pas partie du site. Le site utilise des chemins absolus et attend d’être servi à la racine d’un domaine. L’ouverture directe en `file://` n’est pas prise en charge.

## Domaine de production

La construction génère les URL canoniques, les liens de langue, `sitemap.xml` et `robots.txt` pour `https://aboubakaradramane.online`. Le fichier `public/_redirects` prépare une redirection permanente de `www` vers le domaine nu sur Netlify. Pour un autre hébergeur, appliquer la règle équivalente dans sa configuration : `https://www.aboubakaradramane.online/*` vers `https://aboubakaradramane.online/:splat` en HTTP 301. Ajouter les deux noms de domaine chez l’hébergeur, configurer les enregistrements DNS indiqués par celui-ci, puis vérifier les certificats HTTPS et la redirection avant publication.

Sur Vercel, `vercel.json` utilise `npm run build` et publie `dist`. Dans Vercel → Settings → Domains, définir `aboubakaradramane.online` comme domaine principal et rediriger `www.aboubakaradramane.online` vers celui-ci. Ne pas ajouter une redirection inverse : elle crée une boucle. La redirection de domaine est gérée à cet endroit, sans règle supplémentaire dans `vercel.json`. Choisir la racine du dépôt comme Root Directory ; l’accueil français est généré à `/`, l’anglais à `/en/`. Les pages de projet sont des fichiers statiques distincts et les chemins inconnus restent des erreurs 404.

Après déploiement, vérifier les pages, les statuts, les types MIME et le contenu des ressources avec `node scripts/check-production.mjs https://adresse-du-deploiement.vercel.app`.

## Modifier les contenus

- `src/content.mjs` : identité, e-mail, WhatsApp, GitHub, projets, technologies, expertises.
- `src/render.mjs` : structure HTML, textes de présentation et études de cas.
- `src/styles.css` : tokens de couleur, typographie, compositions et adaptations mobiles.
- `src/app.js` : interactions progressives, copie d’adresse, menu, démo et mouvements.
- `public/assets/` : fichiers servis. Les polices sont locales, sans appel à Google Fonts.

Les coordonnées sont celles communiquées pendant la réalisation. LinkedIn n’est pas affiché. Un champ de contact vide ne produit pas de lien factice.

## Ajouter les vrais médias

Placer les fichiers WebP/AVIF dans `public/assets/`. Dans `src/content.mjs` :

```js
portrait: {
  src: '/assets/portrait-hero.webp',
  alt: 'Aboubakar Sidicke en costume bleu nuit',
  position: 'center 30%'
},
aboutPhoto: {
  src: '/assets/portrait-terrain.webp',
  alt: 'Description factuelle de la photo'
},
```

Pour chaque projet, remplacer `cover: null` par `{ src, alt, position }`. Le même média sert à l’accueil et à l’étude de cas. Vérifier le cadrage sur mobile, retirer les données personnelles et médicales avant intégration. Les visuels actuels sont des illustrations conceptuelles explicitement légendées, pas des captures des produits ni une représentation du robot réel.

Le hero emploie une sculpture typographique abstraite en attendant une vraie photo. Le monogramme de la section À propos ne représente pas un portrait. `scripts/sculpture.py` permet de régénérer la sculpture vectorielle originale, sans dépendance Python.

## Choix visuels

Palette du dossier conservée : blanc froid `#F4F7FA`, bleu nuit `#14243B`, pétrole `#087F8C`. Typographies Geist et Geist Mono auto-hébergées. Composition éditoriale, nom sur deux lignes, alternance de projets, grandes sections sombres pour expertises et contact. Boutons et médias : rayon de 4 px ; cercles réservés aux diagrammes et au geste de contact. Échelle de superposition : contenu 0–2, navigation 5, notifications 7, accès direct 10.

Réglages de conception : variance 8/10, mouvement 6/10, densité 3/10. Le mouvement est court, sans scroll forcé et sans boucle permanente. Les préférences de mouvement réduit sont respectées. Les textes et les études de cas sont générés en HTML, sans dépendance au JavaScript.

## Vérifications et limites

Six contrôles automatisés passent : résolution des liens/ancres/assets, structure des documents, exactitude des contacts, absence de liens de contact fictifs, conservation des statuts des projets et contraste des associations principales. `node --check src/app.js` et la compilation passent également.

L’environnement de réalisation interdit l’écoute d’un serveur local (`EPERM`) et le démarrage de Chromium (`Operation not permitted`). **Le rendu visuel, les gestes tactiles, les interactions en navigateur et les performances réelles ne sont donc pas certifiés.** Aucun score Lighthouse ou Core Web Vitals n’est revendiqué.

Un scénario Playwright est fourni dans `tests/browser_qa.py` pour exécution dans un environnement autorisé disposant du paquet Python `playwright` et de Chromium : lancer le serveur puis `python3 tests/browser_qa.py`. Il vérifie les largeurs 320, 390, 768, 1024 et 1440 px, la navigation mobile, le clavier, le workflow, les études de cas, les erreurs JS et le mouvement réduit. Il sauvegarde les captures dans `reports/`.

Avant publication : intégrer les photos et preuves authentiques, préciser les contributions et supports encore manquants dans les études de cas, revoir les captures desktop/mobile et valider le domaine. Les liens externes ne sont pas testés par envoi de message.
