# ZennShop — Marketplace e-commerce pour l'Afrique de l'Ouest

**Rôle :** conception produit, design system, développement front-end et back-end, film de lancement.
**Année :** 2026 · **Stack :** Next.js, React, NestJS, PostgreSQL, Tailwind

---

## Le problème

Au Bénin et dans la sous-région, un commerçant vend surtout par WhatsApp et sur les réseaux sociaux.
Il perd des commandes, n'a pas de vitrine professionnelle et n'a aucun suivi de stock ni de ventes.
De son côté, l'acheteur ne sait pas si la boutique est fiable et paye souvent sans garantie.

## La réponse

ZennShop est une marketplace multi-vendeur en français, avec des prix en FCFA (XOF).
Le vendeur crée sa boutique en quelques minutes depuis son téléphone.
L'acheteur trouve un produit, discute avec le vendeur, paye en Mobile Money et suit sa commande en direct.

**Fonctions clés**

- Boutiques vérifiées, avec badge de confiance, avis clients et contact WhatsApp direct.
- Paiement Mobile Money et carte : Wave, Orange Money, MTN, Moov.
- Catalogue, stock, variantes, promotions et livraison par boutique.
- Messagerie temps réel entre acheteur et vendeur.
- Trois espaces : client, vendeur et administration.
- Vérification des vendeurs (KYC), reçus, remboursements, pages légales (CGU, CGV, cookies).
- Recherche instantanée sur les produits, boutiques, marques et villes.
- Référencement : métadonnées côté serveur, données structurées JSON-LD, sitemaps par section, flux Google Merchant.

## Design

Une direction artistique sobre et commerciale, avec une règle de couleur 60 / 30 / 10 :
surfaces neutres, structure en encre foncée, accent or discret.
Typographie : **Fraunces** pour les titres, **Manrope** pour le texte, **JetBrains Mono** pour les prix et les chiffres.
Tous les espacements et les rayons viennent d'un design system unique, réutilisé sur toutes les pages.

## Technique

- Front-end : Next.js 16 et React 19, composants serveur pour le SEO, Tailwind CSS 4.
- Back-end : API NestJS 11 avec 23 modules (authentification, boutiques, produits, commandes, paiements, KYC, messagerie, notifications, stockage…).
- Données : PostgreSQL avec Prisma, schéma relationnel multi-vendeur.
- Temps réel : Socket.io pour la messagerie et les notifications.
- Paiements : intégration PayDunya, reçus et remboursements.
- Qualité, d'après les rapports internes du projet : 90 tests front-end au vert, build de 100 pages statiques, 0 débordement horizontal de 320 px à 1920 px, catalogue testé jusqu'à 10 000 produits.

---

## Captures

### 1. Page d'accueil
Vitrine éditoriale : promesse claire, recherche centrale et deux appels à l'action.

![Page d'accueil de ZennShop](public/assets/zennshop/01-accueil.png)

### 2. Marketplace
Catalogue filtrable par catégorie, encarts de confiance et paiement, produits populaires.

![Marketplace ZennShop](public/assets/zennshop/02-marketplace.png)

### 3. Boutique vendeur
Chaque boutique a sa propre vitrine, avec bannière, catégories et produits.

![Boutique Benin Tech Store](public/assets/zennshop/03-boutique.png)

### 4. Fiche produit
Prix en FCFA, disponibilité, vendeur vérifié, ajout au panier ou discussion directe.

![Fiche produit](public/assets/zennshop/04-produit.png)

### 5. Recherche
Résultats groupés par type, avec filtres et boutiques vérifiées.

![Résultats de recherche](public/assets/zennshop/05-recherche.png)

### 6. Connexion
Connexion par e-mail ou téléphone, avec achat sans compte et avis de confiance.

![Page de connexion](public/assets/zennshop/06-connexion.png)

### 7. Mobile
La marketplace sur téléphone : navigation compacte et cartes lisibles.

![Marketplace sur mobile](public/assets/zennshop/07-marketplace-mobile.png)

---

## Film de lancement (motion design)

Un film d'animation de 53 secondes a été écrit, animé et monté pour le lancement du produit,
en deux formats : horizontal 16:9 et vertical 9:16 (Reels, TikTok, Statut WhatsApp).

- `ZennShop_Launch_Film_FINAL_16x9.mp4` — 1920 × 1080, 53 s
- `ZennShop_Launch_Film_FINAL_9x16.mp4` — 1080 × 1920, 53 s
