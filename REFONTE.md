# Refonte du site AGRILINK — décembre 2026

Refonte complète de la vitrine et de la marketplace : design professionnel, intégration des visuels fournis, correction des fonctionnalités incomplètes et ajout des fichiers manquants (PWA, SEO, 404).

> **Mise à jour du 7 décembre 2026 — retours utilisateurs et tests terrain**
>
> 1. **Régions** : les 10 régions du Cameroun sont disponibles dans tous les filtres et formulaires (Adamaoua, Centre, Est, Extrême-Nord, Littoral, Nord, Nord-Ouest, Ouest, Sud, Sud-Ouest).
> 2. **Livraison** : le message est désormais « Livraison partout au Cameroun (24 h à 72 h selon la région) » — bandeau, section confiance, fiche produit, panier, FAQ et meta descriptions.
> 3. **Géolocalisation** : bouton « Me localiser » (accueil, marketplace, carte). L’API `navigator.geolocation` détecte la région la plus proche, filtre les produits, les trie par distance et affiche une mini-carte Leaflet/OpenStreetMap. La région est mémorisée.
> 4. **Financement** : formulaire complet sur le site (nom, email, téléphone, région, montant, type, description, **upload de document**). Enregistrement en `localStorage`, message de succès avec référence, suivi « Mes projets soumis » — **plus aucune redirection WhatsApp**.
> 5. **Photo d’accueil** : remplacée par une photographie réelle (Unsplash, licence libre) d’agricultrices récoltant le manioc, affichée en plein écran avec dégradé de lisibilité.
> 6. **Installation PWA** : bandeau persistant sur mobile, bouton dans le menu, `beforeinstallprompt`, guide illustré iOS (Partager → Sur l’écran d’accueil), icônes 192/512 + maskable et **QR code sur desktop**.
> 7. **Audit** : liens internes/externes vérifiés, 13 vues testées automatiquement, captures desktop/mobile/sombre.
> 8. **Logo officiel** : le vrai logo AGRILINK (emblème, mot-symbole et signature « Connecter · Produire · Prospérer ») remplace l’ancien emblème. Décliné en favicons, icônes PWA et version complète pour le pied de page.

---

## 1. Où se trouve chaque image

Toutes les photos ont été renommées, optimisées et placées dans `assets/images/`.
Tableau de correspondance : **fichier d'origine → fichier final → emplacement sur le site**.

| # | Image d'origine | Fichier final | Emplacement |
|---|---|---|---|
| 1 | `WhatsApp Image 2026-12-05 at 13.26.52 (1).jpeg` | `field-sunrise.jpg` | Article **« Irrigation goutte à goutte »** (le hero utilise désormais une photo réelle Unsplash, voir plus bas) |
| 2 | `WhatsApp Image 2026-12-05 at 13.26.52 (2).jpeg` | `market-stall-produce.jpg` | Carte catégorie **« Marché de gros »** ; section « Devenir vendeur » de la marketplace |
| 3 | `WhatsApp Image 2026-12-05 at 13.26.52 (3).jpeg` | `inputs-fertilizers.jpg` | Carte catégorie **« Intrants & semences »** ; encart de la section Intrants ; **bannière de la page Intrants** ; fiche Engrais NPK |
| 4 | `WhatsApp Image 2026-12-05 at 13.26.52.jpeg` | `harvest-women-beans.jpg` | Bande **« Notre impact »** (fond) ; **bannière Financement** ; article « Subventions agricoles » |
| 5 | `WhatsApp Image 2026-12-05 at 13.26.53 (1).jpeg` | `seedlings-fertilizer.jpg` | Section **Intrants** (visuel principal) ; page Intrants (nutrition des sols) ; fiche Semences DMR ; article « Engrais naturels » |
| 6 | `WhatsApp Image 2026-12-05 at 13.26.53 (2).jpeg` | `farmers-mobile.jpg` | Section **« Comment ça marche »** ; article « Vendre au juste prix grâce au mobile » |
| 7 | `WhatsApp Image 2026-12-05 at 13.26.53.jpeg` | `market-baskets-grains.jpg` | Carte catégorie **« Céréales & légumineuses »** ; **bannière Alertes prix** ; page Achats groupés ; article Semences |
| 8 | `WhatsApp Image 2026-12-05 at 13.26.54 (1).jpeg` | `vendor-women-market.jpg` | Section **« Histoires du terrain »** (Awa, vendeuse) ; **bannière Support / Aide** |
| 9 | `WhatsApp Image 2026-12-05 at 13.26.54 (2).jpeg` | `logistics-motos-bananas.jpg` | Carte catégorie **« Transport & logistique »** ; carte service « Motos cargo » ; histoire du transporteur |
| 10 | `WhatsApp Image 2026-12-05 at 13.26.54 (3).jpeg` | `logistics-loading-bananas.jpg` | Carte service **« Pickup & fourgon »** ; page Logistique |
| 11 | `WhatsApp Image 2026-12-05 at 13.26.54.jpeg` | `logistics-pickup-greens.jpg` | Carte service **« Collecte express »** ; **bannière de la page Logistique** |
| 12 | `WhatsApp Image 2026-12-05 at 13.26.55 (1).jpeg` | `market-produce-grid.jpg` | Carte catégorie **« Fruits & légumes »** ; **bannière Marketplace** ; bannière page Carte |
| 13 | `WhatsApp Image 2026-12-05 at 13.26.55 (2).jpeg` | `farmer-cassava-field.jpg` | Vignette produit **Manioc frais** ; article « Irrigation goutte à goutte » |
| 14 | `WhatsApp Image 2026-12-05 at 13.26.55.jpeg` | `basket-fresh-produce.jpg` | Bande **newsletter / CTA** ; **bannière Panier** ; article Tomates ; base du visuel produit Tomates |
| 15 | `WhatsApp Image 2026-12-05 at 13.26.56 (1).jpeg` | `tractor-plowing.jpg` | Carte catégorie **« Matériel & mécanisation »** ; projet « Mécanisation partagée » |
| 16 | `WhatsApp Image 2026-12-05 at 13.26.56 (2).jpeg` | `agronomist-tablet.jpg` | Histoire **« Éric, agronome »** ; **bannière Forum** |
| 17 | `WhatsApp Image 2026-12-05 at 13.26.56 (3).jpeg` | `export-truck-vegetables.jpg` | Carte service **« Camions & export »** |
| 18 | `WhatsApp Image 2026-12-05 at 13.26.56.jpeg` | `farmer-pepper-field.jpg` | **Bannière Blog** ; portrait de la carte flottante du hero |
| 19 | Logo officiel AGRILINK (`image.png`) | `logo-mark.png`, `logo-full.png`, `logo-192.png`, `logo-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`, `favicon-16.png`, `favicon.ico` | Emblème du header, **logo complet dans le pied de page et la section d’installation**, favicons, icônes PWA (dont maskable) |

### Vignettes produits (recadrées dans les photos)

| Fichier | Source du recadrage | Produit |
|---|---|---|
| `products/tomates.jpg` | `basket-fresh-produce.jpg` | Tomates fraîches |
| `products/riz.jpg` | `market-baskets-grains.jpg` | Riz blanc parfumé |
| `products/plantains.jpg` | `market-baskets-grains.jpg` | Plantains mûrs |
| `products/piment.jpg` | `market-produce-grid.jpg` | Piment rouge |
| `products/cacao.jpg` | `market-baskets-grains.jpg` | Cacao bio AOC |
| `products/manioc.jpg` | `farmer-cassava-field.jpg` | Manioc frais |

> Les produits sans photo dédiée (poulet, œufs) utilisent une vignette illustrée cohérente avec la charte (icône sur fond dégradé).

### Photo d'accueil

- `hero-field.jpg` / `hero-field-960.jpg` — *Women farming cassava in Sierra Leone*, photographie d’**Annie Spratt** sur Unsplash, utilisée sous **Unsplash License** (gratuite pour un usage commercial, sans attribution obligatoire). L’attribution est conservée ici par courtoisie.
- L’image est servie en `srcset` (960 px / 1920 px) et préchargée pour un affichage immédiat.

### Fichiers ajoutés lors de la mise à jour

`assets/images/hero-field.jpg`, `hero-field-960.jpg`, `field-sunrise.jpg`, `logo-full.png`, `icon-maskable-512.png`, `assets/js/app.js` (géolocalisation, financement, PWA), `REFONTE.md`.

---

## 2. Ce qui ne fonctionnait pas / manquait, et ce qui a été corrigé

| Problème constaté | Correction apportée |
|---|---|
| Aucune image sur le site : uniquement des emojis | 18 photos intégrées + logo + 6 vignettes produits, avec `alt`, `loading="lazy"` et dimensions |
| Logo fourni inutilisé | Logo détouré, décliné en favicons et icônes PWA |
| Bouton « mode sombre » sans aucun style | Thème sombre complet, mémorisé, sans clignotement au chargement |
| Bannière d'installation et mode hors ligne annoncés mais aucun `manifest` ni service worker | `manifest.webmanifest` + `sw.js` (cache applicatif) + enregistrement |
| Navigation de 11 liens qui débordait sur mobile | Menu « Ressources », tiroir mobile, barre d'onglets basse |
| Classe `.section-title` utilisée mais non définie | Système de titres complet (`.section-head`, `.eyebrow`) |
| Comparateur cassé (filtre par nom → une seule ligne) | Données multi-régions par produit + tableau + **graphique Chart.js** (bibliothèque chargée mais jamais utilisée) |
| Toasts empilés au même endroit, erreurs indistinguables | Pile de notifications, icônes et couleurs par type, fermeture manuelle |
| Pas de routage : impossible de partager une page | Routage par ancre (`#/marketplace`), bouton retour du navigateur, titres de page dynamiques |
| Connexion factice | Modale de compte (connexion / inscription) avec état persisté |
| Formulaire de suivi sans cohérence | Suivi de commande avec étapes, transporteurs et devis |
| Pas de FAQ, pas de page « devenir vendeur », pas de newsletter | FAQ (6 questions), formulaire vendeur, newsletter |
| Aucun référencement social | Open Graph, Twitter Card, canonical, données structurées JSON-LD, `robots.txt`, `sitemap.xml` |
| Accessibilité faible | Lien d'évitement, focus visibles, `aria-*`, navigation clavier, contrastes, `prefers-reduced-motion` |
| Pas de page d'erreur | `404.html` aux couleurs du site |
| Panier sans images ni frais de livraison | Panier détaillé : visuels, quantités, livraison offerte dès 25 000 FCFA, récapitulatif, paiement |
| Aucune vérification de cohérence | Suite de tests DOM (13 vues), audit des assets et des classes CSS |

---

## 3. Nouvelle structure

```
/
├── index.html               Page unique (shell + SEO + PWA)
├── 404.html                 Page d'erreur personnalisée
├── assets/
│   ├── css/styles.css       Design system complet (~1 200 lignes)
│   ├── js/app.js            Données + vues + interactions
│   └── images/              18 photos, logo, favicons, og-image, products/
├── manifest.webmanifest     Application installable
├── sw.js                    Service worker (mode hors ligne)
├── favicon.ico / favicon-*.png / apple-touch-icon
├── robots.txt / sitemap.xml
├── netlify.toml / _redirects
└── backend/                 API existante (inchangée)
```

---

## 4. Design system

- **Couleurs** : vert forêt (`#0f4433`), vert feuille (`#218a63`), or (`#e9a83e`), fonds sable très clairs.
- **Typographie** : Plus Jakarta Sans (titres) + Inter (textes).
- **Composants** : boutons (primaire, or, contour, WhatsApp), cartes produit, cartes catégorie photo, bandeaux, panneaux, tableaux, formulaires, modales, notifications, chat.
- **Responsive** : 3 points de rupture (1 180 / 980 / 720 px) + ajustements 460 px.
- **Thème sombre** : variables CSS dédiées et contrastes vérifiés.

---

## 5. Tester en local

Aucun build n'est nécessaire :

```bash
# ouverture directe
start index.html

# ou serveur local (recommandé pour la PWA et les chemins)
npx serve .
```

Routes disponibles : `#/home`, `#/marketplace`, `#/phyto`, `#/finance`, `#/logistic`, `#/comparator`, `#/alerts`, `#/bulk`, `#/blog`, `#/forum`, `#/map`, `#/support`, `#/cart`.

---

## 6. Déploiement

- **Netlify** : `netlify.toml` mis à jour (en-têtes de cache/sécurité, proxy `/api/*` conservé, page 404 honorée). Aucune commande de build.
- **Hébergement classique** : déposer tout le dossier à la racine ; le site fonctionne sans serveur applicatif.
- Le service worker ne s'active qu'en `http(s)` (pas en `file://`).

---

## 7. Données de démonstration

Les produits, prix, projets, articles et sujets de forum sont des données de démonstration stockées dans `assets/js/app.js`. Le panier, les alertes prix, les préférences de thème et le compte sont conservés dans le `localStorage` du navigateur. Les commandes et demandes de devis sont transmises par WhatsApp au `+237 671 355 725`.


---

## 8. Aperçus de contrôle

Les captures de vérification (desktop, mobile, thème sombre, comparateur, panier) sont dans `docs/apercu/`.
