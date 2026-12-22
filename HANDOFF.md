# HANDOFF — Portfolio Aboubakar Adramane

## 1. État du dépôt et stack
- Générateur statique sans framework : `npm run build` produit `dist/`.
- Fichiers principaux :
  - `src/content.mjs` : identité, contacts, projets, technologies.
  - `src/locales/fr.mjs`, `src/locales/en.mjs` : métadonnées et textes.
  - `src/data/copy.mjs`, `src/data/projects.mjs` : sections, preuves, compétences.
  - `src/render.mjs` : HTML de l’accueil et des études de cas.
  - `src/layout.mjs` : shell, navigation, footer, modal `ProofTheater`.
  - `src/visuals.mjs` : visuels SVG, diagrammes et simulateur Atelier Horizon.
  - `src/styles.css` : tokens, layout, responsive, focus et mouvement réduit.
  - `src/app.js` : canvas hero, onglets, vidéos, modal, workflow, menu, copie.
- Polices locales : `public/assets/geist.woff2`, `public/assets/geist-mono.woff2`.
- Dev server : `npm run dev` sur `http://localhost:4173`.

## 2. Ce qui est déjà fait
- Refonte complète FR/EN : 5 projets, 10 études de cas, pages 404, sitemap.
- ZennShop ajouté dans `#projets`, après Tekbot, avec badge `SaaS · v1 disponible (en local)`, bouton `Demander une démo` en `mailto:`, démo WhatsApp, aucune URL publique ni `localhost`.
- Tekbot en `9:16`, MP4/WebM/poster, mention honnête sur le contexte de l’interview.
- Médias optimisés dans `public/media/` : hero, Blender, Tekbot, ZennShop, `video 1` et `video 2`.
- Assets Blender générés : `renders/hero_seq/` (90 PNG), trois passes, turntable (180 PNG).
- Simulateur Atelier Horizon : `idle` → `collect` → `analyze` → `review` → `complete`. Les quatre étapes passent au vert à la fin.
- Lecteur `ProofTheater` : 16:9 et 9:16, contrôles personnalisés, temps affiché dès les métadonnées, fermeture par `Échap`.
- `README.md` mis à jour : stack, palette 60-30-10, médias, ZennShop, commandes et limites.
- `tests/browser_qa.py` réécrit pour le site actuel : 390, 768 et 1440 px, ZennShop, Tekbot, films, workflow, EN et mouvement réduit.
- Focus visible des boutons orange renforcé : anneau clair sur `#FF6B2C`.
- Passage mobile : photo de profil dans le hero, troisième temps rempli par trois vignettes de preuves, hero raccourci de `230vh` à `172vh`, objet 3D atténué, en-tête plus opaque, retours au toucher sur les cartes.
- Petits écrans : règles dédiées à `<= 359px`, à `max-height: 740px` et à `max-height: 620px` pour que le hero tienne sans chevaucher l’en-tête ni le lecteur.

## 3. Ce qui reste à faire
1. Tester Safari et iOS ; non fait dans cette session.
2. Ajouter des sous-titres ou une transcription à l’interview Tekbot.
3. Décider du sort de `aboubakar-portfolio-kit-v3/` (non suivi, non inclus dans `dist/`).
4. Supprimer `media/archive/` et `renders/` si l’espace local doit être réduit.
5. Faire le commit Git si souhaité.
6. Relire les textes éditoriaux avant publication.

## 4. Règles à ne pas casser
- Design 60-30-10 : fond `#0A0B0E`, surfaces `#14161B`, texte `#F2F3F5`, secondaire `#9AA0AC`, accent `#FF6B2C`, texte sur bouton orange `#0A0B0E`, vert `#2EE6A6` uniquement pour les statuts.
- ZennShop reste dans `#projets`, après Tekbot et avant le workflow.
- Badge ZennShop : `SaaS · v1 disponible (en local)`.
- Aucune URL de démo, aucun `#`, aucun `localhost` dans ZennShop.
- Bouton ZennShop : `Demander une démo`.
- Chiffres ZennShop (`90 tests`, `100 pages`, `10 000 produits`) uniquement dans l’étude de cas détaillée, avec leur contexte.
- Tekbot : format vertical `9:16` avec mention honnête.
- Ne pas toucher à `portfolio-astra/`.
- Ne pas embarquer `aboubakar-portfolio-kit-v3/` dans `dist/`.
- Garder `.tools/` dans `.gitignore`.
- Garder les polices locales Geist et Geist Mono.
- Utiliser ffmpeg/libwebp et Pillow, pas `cwebp`.
- Comparateur Rush/Montage : placeholder honnête côté rush.

## 5. Dernières vérifications
- `npm run build` : OK, 5 projets, 10 études de cas, pages 404.
- `npm test` : 20/20 passent.
- `node scripts/check-production.mjs http://localhost:4173` : pages et ressources OK.
- `python3 tests/browser_qa.py` : OK. Captures dans `reports/`.
- Hauteur d’accueil mobile ramenée de 17 332 px à 16 842 px.
- Hero mobile vérifié à 320×568, 360×640, 390×844, 414×896 et 768×1024 : pas de débordement, pas de chevauchement avec l’en-tête.
- Vérifications visuelles 390, 768 et 1440 px : pas de débordement horizontal.
- Modal Tekbot 9:16 et film ZennShop 16:9 : lecture et contrôles OK.
- Simulateur testé jusqu’à `complete`, quatre étapes vertes.
- Bascule FR/EN et mode `prefers-reduced-motion` testés.
- Avertissements connus : Safari/iOS non testé ; interview sans sous-titres ; le presse-papiers est refusé en navigation headless ; `check-production` teste les vidéos par plage de 64 octets.
