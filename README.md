# Portfolio — Aboubakar Adramane

Portfolio bilingue français/anglais généré en HTML statique, sans framework. Il présente cinq projets, dix études de cas, des preuves vidéo et 3D, et une simulation locale de workflow. L’origine de production est `https://aboubakaradramane.online` ; sa configuration DNS et HTTPS doit être vérifiée auprès de l’hébergeur.

## Lancer

Node.js 22 ou ultérieur est recommandé. Aucune dépendance n’est à installer.

```bash
npm run dev
```

Ouvrir **http://localhost:4173**. Les modifications sont prises en compte au rafraîchissement. Pour changer de port : `PORT=4174 npm run dev`.

```bash
npm run build    # génère dist/
npm run preview  # sert la version générée
npm test         # liens, structure, contenus, médias et contrastes
node scripts/check-production.mjs http://localhost:4173
```

Ne servir que `dist/`, jamais la racine du dépôt : `ZENNSHOP.md`, `HANDOFF.md`, `media/`, `renders/` et `.tools/` ne font pas partie du site. Le site utilise des chemins absolus et doit être servi à la racine d’un domaine. L’ouverture directe en `file://` n’est pas prise en charge.

## Architecture

- `src/content.mjs` : identité, contacts, projets, technologies, chapitres des études de cas.
- `src/locales/fr.mjs`, `src/locales/en.mjs` : métadonnées, navigation, textes et contenus bilingues.
- `src/data/copy.mjs`, `src/data/projects.mjs` : textes des sections, preuves, compétences et ordre du lecteur vidéo.
- `src/render.mjs` : HTML de l’accueil et des études de cas.
- `src/layout.mjs` : shell, navigation flottante, footer, données d’exécution et modal `ProofTheater`.
- `src/visuals.mjs` : visuels SVG, diagrammes et simulateur Atelier Horizon.
- `src/styles.css` : tokens de couleur, typographie, grilles, responsive et mouvement réduit.
- `src/app.js` : canvas du hero, onglets, lecture différée des vidéos, modal, workflow, menu et copie.
- `src/icons.mjs` : icônes SVG locales.
- `scripts/build.mjs` : génération de `dist/`, des routes FR/EN, du sitemap et des pages 404.
- `scripts/check-production.mjs` : contrôle des pages, types MIME, médias et absence de fuite de fichiers internes.
- `public/assets/` : polices locales Geist et Geist Mono, favicon, portraits.
- `public/media/` : médias optimisés servis par le site.

## Pages et contenus

- Accueil FR : `/` ; accueil EN : `/en/`.
- Projets : HOPITEL, Climate Insight, Tekbot, ZennShop et automatisation de la prospection.
- Chaque projet possède une page FR et une page EN, soit dix études de cas.
- ZennShop est présenté comme un SaaS v1 disponible en local. Aucune URL de démo publique n’est exposée. Le bouton `Demander une démo` ouvre un message prérempli par e-mail ou WhatsApp.
- L’interview Tekbot est un format vertical 9:16. La mention précise qu’elle montre le contexte humain du challenge, pas une démonstration du robot.
- Les chiffres ZennShop (tests, pages, volume de catalogue) restent dans l’étude de cas détaillée, avec leur contexte.
- Le comparateur Rush/Montage utilise un placeholder honnête côté rush, faute de rush brut fourni.

## Médias

Les médias servis sont dans `public/media/` :

- `hero/` : poster du hero. Le canvas est dessiné dans `src/app.js`.
- `blender/` : passes beauté, argile et fil de fer, turntable MP4/WebM et poster.
- `projects/tekbot/` : interview MP4 H.264, WebM VP9 et poster WebP.
- `projects/zennshop/` : captures WebP, films de lancement 16:9 et 9:16, previews et posters.
- `proofs/video-edit/` : `video 1.mp4` et `video 2.mp4` réencodés en MP4 avec previews et posters.

Les sources lourdes et archives sont dans `media/archive/`, `renders/` et `.tools/`. Ces dossiers sont ignorés par Git. Les assets Blender se régénèrent avec `scripts/blender/create_assets.py` et Blender 4.2.3 portable dans `.tools/`. L’optimisation des médias passe par `scripts/optimize_media.sh`, ffmpeg/libwebp et Pillow.

## Design system

Palette 60-30-10 :

- Fond principal : `#0A0B0E`.
- Surfaces : `#14161B`.
- Texte principal : `#F2F3F5`.
- Texte secondaire : `#9AA0AC`.
- Accent : `#FF6B2C`, avec texte sombre `#0A0B0E` sur les boutons orange.
- Vert `#2EE6A6` réservé aux statuts et validations.

Les polices Geist et Geist Mono sont auto-hébergées dans `public/assets/`, sans appel à Google Fonts. Le mouvement est court et respecte `prefers-reduced-motion`. Les textes et les études de cas sont générés en HTML, sans dépendance au JavaScript pour la lecture.

## Domaine et déploiement

La construction génère les URL canoniques, les liens de langue, `sitemap.xml` et `robots.txt` pour `https://aboubakaradramane.online`. `public/_redirects` prépare une redirection permanente de `www` vers le domaine nu sur Netlify.

Sur Vercel, `vercel.json` utilise `npm run build` et publie `dist`. Dans Vercel → Settings → Domains, définir `aboubakaradramane.online` comme domaine principal et rediriger `www.aboubakaradramane.online` vers celui-ci. Ne pas ajouter une redirection inverse : elle crée une boucle. Choisir la racine du dépôt comme Root Directory.

Après déploiement, vérifier les pages, les statuts, les types MIME et les ressources avec :

```bash
node scripts/check-production.mjs https://adresse-du-deploiement.vercel.app
```

## Vérifications et limites

- `npm run build` : OK, 5 projets, 10 études de cas et pages 404.
- `npm test` : 20 tests passent (liens, ancres, assets, structure, contacts, ZennShop, Tekbot, médias et contrastes).
- `node scripts/check-production.mjs http://localhost:4173` : pages et ressources OK.
- Vérifications Playwright faites à 390 px, 768 px et 1440 px : pas de débordement horizontal, modal vidéo 16:9 et 9:16, simulateur Atelier Horizon, bascule FR/EN et mouvement réduit.
- Safari et iOS n’ont pas été testés dans cette session.
- Aucun score Lighthouse ou Core Web Vitals n’est revendiqué.
- L’interview Tekbot n’a pas de sous-titres ni de transcription.

Le scénario `tests/browser_qa.py` vérifie le site actuel dans Chromium. Lancer le serveur puis : `python3 tests/browser_qa.py`. Il contrôle les largeurs 390, 768 et 1440 px, ZennShop, Tekbot, les films, le workflow et le mouvement réduit, puis écrit les captures dans `reports/`. Il ne fait pas partie de `npm test` et ne remplace pas un test Safari/iOS.
