/* ==========================================================================
   AGRILINK — Application front-end (vanilla JS)
   Marketplace agricole du Cameroun
   ========================================================================== */
'use strict';

/* -------------------------------------------------------------------------- */
/*  1. Configuration                                                          */
/* -------------------------------------------------------------------------- */
const CFG = {
  phone: '237671355725',
  phoneLabel: '+237 671 355 725',
  phoneIntl: '+491772657242',
  email: 'agri3link@gmail.com',
  currency: 'FCFA',
  deliveryFee: 500,
  commission: '3 %',
  deliveryLabel: '24–72 h'
};

/* Les 10 régions du Cameroun, avec un point de repère pour la géolocalisation. */
const REGIONS = [
  { name: 'Adamaoua', lat: 7.316, lng: 13.583 },
  { name: 'Centre', lat: 4.573, lng: 11.752 },
  { name: 'Est', lat: 4.000, lng: 14.000 },
  { name: 'Extrême-Nord', lat: 11.000, lng: 14.600 },
  { name: 'Littoral', lat: 4.200, lng: 9.900 },
  { name: 'Nord', lat: 8.800, lng: 13.900 },
  { name: 'Nord-Ouest', lat: 6.200, lng: 10.400 },
  { name: 'Ouest', lat: 5.500, lng: 10.600 },
  { name: 'Sud', lat: 2.800, lng: 11.600 },
  { name: 'Sud-Ouest', lat: 4.900, lng: 9.300 }
];
const REGION_NAMES = REGIONS.map(r => r.name);

const IMG = {
  hero: 'assets/images/hero-field.jpg',
  marketGrid: 'assets/images/market-produce-grid.jpg',
  marketStall: 'assets/images/market-stall-produce.jpg',
  grains: 'assets/images/market-baskets-grains.jpg',
  inputs: 'assets/images/inputs-fertilizers.jpg',
  seeds: 'assets/images/seedlings-fertilizer.jpg',
  harvest: 'assets/images/harvest-women-beans.jpg',
  mobile: 'assets/images/farmers-mobile.jpg',
  vendor: 'assets/images/vendor-women-market.jpg',
  moto: 'assets/images/logistics-motos-bananas.jpg',
  loading: 'assets/images/logistics-loading-bananas.jpg',
  pickup: 'assets/images/logistics-pickup-greens.jpg',
  cassava: 'assets/images/farmer-cassava-field.jpg',
  basket: 'assets/images/basket-fresh-produce.jpg',
  tractor: 'assets/images/tractor-plowing.jpg',
  tablet: 'assets/images/agronomist-tablet.jpg',
  truck: 'assets/images/export-truck-vegetables.jpg',
  pepper: 'assets/images/farmer-pepper-field.jpg',
  fieldSunrise: 'assets/images/field-sunrise.jpg',
  tomates: 'assets/images/products/tomates.jpg',
  plantains: 'assets/images/products/plantains.jpg',
  piment: 'assets/images/products/piment.jpg',
  riz: 'assets/images/products/riz.jpg',
  cacao: 'assets/images/products/cacao.jpg',
  manioc: 'assets/images/products/manioc.jpg'
};

/* -------------------------------------------------------------------------- */
/*  2. Données                                                                */
/* -------------------------------------------------------------------------- */
const products = [
  {
    id: 1, name: 'Tomates fraîches', cat: 'fruits-legumes', catLabel: 'Fruits & légumes',
    img: IMG.tomates, price: 1200, oldPrice: 1500, unit: 'kg', region: 'Centre',
    seller: 'Ferme Mbankolo', rating: 4.7, reviews: 38, stock: 180, maxStock: 260,
    promo: '-20 %', verified: true, lat: 3.872, lng: 11.516,
    desc: 'Tomates rondes récoltées du matin, calibre moyen, issues de pleine terre à Mbankolo. Idéales pour la revente en marché ou la restauration.',
    markets: [{ region: 'Centre', price: 1200 }, { region: 'Littoral', price: 1350 }, { region: 'Ouest', price: 1100 }, { region: 'Sud', price: 1250 }]
  },
  {
    id: 2, name: 'Riz blanc parfumé', cat: 'cereales', catLabel: 'Céréales & légumineuses',
    img: IMG.riz, price: 850, oldPrice: 1000, unit: 'kg', region: 'Ouest',
    seller: 'Alima S.', rating: 4.6, reviews: 24, stock: 420, maxStock: 500,
    promo: '-15 %', verified: true, lat: 5.472, lng: 10.424,
    desc: 'Riz blanc trié et stocké à l’abri de l’humidité, grain long. Sacs de 50 kg disponibles pour les grossistes.',
    markets: [{ region: 'Ouest', price: 850 }, { region: 'Centre', price: 900 }, { region: 'Nord', price: 780 }, { region: 'Littoral', price: 950 }]
  },
  {
    id: 3, name: 'Poulets de chair', cat: 'elevage', catLabel: 'Élevage & aviculture',
    icon: 'fa-drumstick-bite', price: 3500, oldPrice: 0, unit: 'unité', region: 'Littoral',
    seller: 'Aviculture Douala', rating: 4.4, reviews: 17, stock: 45, maxStock: 200,
    promo: '', verified: true, lat: 4.061, lng: 9.752,
    desc: 'Poulets de chair élevés au sol, poids moyen 1,8 kg, abattus le jour de la livraison. Livraison en chaîne du froid sur Douala.',
    markets: [{ region: 'Littoral', price: 3500 }, { region: 'Centre', price: 3800 }, { region: 'Ouest', price: 3600 }, { region: 'Sud', price: 3700 }]
  },
  {
    id: 4, name: 'Plantains mûrs', cat: 'fruits-legumes', catLabel: 'Fruits & légumes',
    img: IMG.plantains, price: 1800, oldPrice: 2200, unit: 'régime', region: 'Est',
    seller: 'Martine K.', rating: 4.8, reviews: 41, stock: 80, maxStock: 120,
    promo: '-18 %', verified: true, lat: 4.579, lng: 13.682,
    desc: 'Régimes de plantain de première qualité, récoltés à maturité. Calibres homogènes, transport soigné depuis l’Est.',
    markets: [{ region: 'Est', price: 1800 }, { region: 'Centre', price: 2000 }, { region: 'Littoral', price: 2100 }, { region: 'Sud', price: 1900 }]
  },
  {
    id: 5, name: 'Cacao bio AOC', cat: 'export', catLabel: 'Cacao & export',
    img: IMG.cacao, price: 4500, oldPrice: 5000, unit: 'kg', region: 'Sud',
    seller: 'Coopérative Cacao Sud', rating: 4.9, reviews: 63, stock: 120, maxStock: 300,
    promo: '-10 %', verified: true, lat: 2.931, lng: 11.148,
    desc: 'Fèves de cacao fermentées et séchées naturellement, traçabilité complète, lot certifié bio. Analyse qualité disponible sur demande.',
    markets: [{ region: 'Sud', price: 4500 }, { region: 'Centre', price: 4700 }, { region: 'Littoral', price: 4600 }, { region: 'Est', price: 4400 }]
  },
  {
    id: 6, name: 'Manioc frais', cat: 'tubercules', catLabel: 'Racines & tubercules',
    img: IMG.manioc, price: 600, oldPrice: 0, unit: 'kg', region: 'Centre',
    seller: 'Ferme Mbankolo', rating: 4.4, reviews: 12, stock: 300, maxStock: 400,
    promo: '', verified: true, lat: 3.902, lng: 11.548,
    desc: 'Manioc frais récolté la veille de l’expédition. Variété à chair blanche, faible teneur en fibres, idéale pour le bâton ou la transformation.',
    markets: [{ region: 'Centre', price: 600 }, { region: 'Sud', price: 650 }, { region: 'Littoral', price: 700 }, { region: 'Est', price: 620 }]
  },
  {
    id: 7, name: 'Piment rouge', cat: 'fruits-legumes', catLabel: 'Fruits & légumes',
    img: IMG.piment, price: 800, oldPrice: 1000, unit: 'kg', region: 'Ouest',
    seller: 'Awa T.', rating: 4.8, reviews: 29, stock: 60, maxStock: 100,
    promo: '-20 %', verified: true, lat: 5.492, lng: 10.398,
    desc: 'Piment rouge fort, séché au soleil ou frais selon la commande. Idéal pour les restaurateurs et les transformateurs.',
    markets: [{ region: 'Ouest', price: 800 }, { region: 'Littoral', price: 900 }, { region: 'Centre', price: 850 }, { region: 'Nord-Ouest', price: 780 }]
  },
  {
    id: 8, name: 'Œufs frais (plateau)', cat: 'elevage', catLabel: 'Élevage & aviculture',
    icon: 'fa-egg', price: 1500, oldPrice: 0, unit: 'plateau de 30', region: 'Littoral',
    seller: 'Aviculture Douala', rating: 4.5, reviews: 22, stock: 150, maxStock: 250,
    promo: '', verified: true, lat: 4.041, lng: 9.79,
    desc: 'Œufs de ferme ramassés le matin, plateau de 30. Traçabilité de la ferme à la livraison, conservation optimale.',
    markets: [{ region: 'Littoral', price: 1500 }, { region: 'Centre', price: 1600 }, { region: 'Ouest', price: 1550 }, { region: 'Sud', price: 1650 }]
  }
];

const categories = [
  { label: 'Fruits & légumes', desc: 'Tomates, plantains, piment…', count: '1 240 produits', img: IMG.marketGrid, filter: 'fruits-legumes' },
  { label: 'Céréales & légumineuses', desc: 'Maïs, riz, haricots, arachide', count: '860 produits', img: IMG.grains, filter: 'cereales' },
  { label: 'Intrants & semences', desc: 'Engrais NPK, semences certifiées', count: '310 références', img: IMG.inputs, tab: 'phyto' },
  { label: 'Marché de gros', desc: 'B2B, coopératives, grossistes', count: 'Volume & devis', img: IMG.marketStall, tab: 'bulk' },
  { label: 'Transport & logistique', desc: 'Collecte, moto, camion 20 t', count: '120 transporteurs', img: IMG.moto, tab: 'logistic' },
  { label: 'Matériel & mécanisation', desc: 'Tracteurs, motoculteurs', count: '75 prestataires', img: IMG.tractor, tab: 'finance' }
];

const phytoProducts = [
  {
    id: 101, name: 'Engrais NPK 15-15-15', company: 'Elgon Kenya', price: 22000, desc: 'Sac de 50 kg',
    badge: '-10 %', img: IMG.inputs, desc2: 'Formule équilibrée pour céréales, maraîchage et tubercules.', composition: 'N 15 % · P 15 % · K 15 %'
  },
  {
    id: 102, name: 'Semences de maïs DMR', company: 'SemCam', price: 12500, desc: 'Sachet de 5 kg',
    badge: 'Certifié', img: IMG.seeds, desc2: 'Variété améliorée tolérante à la sécheresse, cycle 95 jours.', composition: 'Levée ≥ 92 % · pureté 99 %'
  },
  {
    id: 103, name: 'Engrais foliaire bio', company: 'AgriChimie', price: 9500, desc: 'Bidon de 5 L',
    badge: 'Bio', icon: 'fa-leaf', desc2: 'Renforce la floraison et la nouaison, utilisable en agriculture biologique.', composition: 'Extraits d’algues · oligo-éléments'
  },
  {
    id: 104, name: 'Herbicide sélectif', company: 'PhytoPlus', price: 8900, desc: 'Bidon de 1 L',
    badge: 'Homologué', icon: 'fa-spray-can-sparkles', desc2: 'Désherbage post-levée sur maïs et sorgho, délai avant récolte 40 jours.', composition: 'Matière active homologuée'
  }
];

const projects = [
  {
    id: 201, title: 'Pépinière d’avocatiers', budget: 2500000, region: 'Ouest', roi: '25 %',
    owner: 'Guy F.', img: IMG.seeds, tag: 'Maraîchage',
    desc: '2 ha d’avocatiers greffés, irrigation solaire et contrat d’achat avec deux supermarchés de Bafoussam.'
  },
  {
    id: 202, title: 'Mécanisation partagée', budget: 4800000, region: 'Centre', roi: '22 %',
    owner: 'Coopérative Nyong', img: IMG.tractor, tag: 'Matériel',
    desc: 'Un tracteur 75 ch et deux motoculteurs mis à disposition de 40 exploitations, facturation à l’hectare.'
  },
  {
    id: 203, title: 'Micro-élevage de lapins', budget: 800000, region: 'Centre', roi: '35 %',
    owner: 'Rose N.', icon: 'fa-carrot', tag: 'Élevage',
    desc: 'Élevage intensif de 120 reproducteurs, alimentation locale et débouché restaurants à Yaoundé.'
  }
];

const blogPosts = [
  {
    id: 1, title: 'Réussir sa saison de tomates au Cameroun', excerpt: 'Préparation du sol, variétés adaptées, lutte préventive contre le mildiou : le calendrier complet du maraîcher.',
    date: '15 mai 2026', category: 'Conseils', img: IMG.basket, author: 'Équipe agronomique',
    body: [
      'La tomate reste la culture maraîchère la plus rentable — et la plus exigeante — du pays. Entre la préparation du sol et la récolte, chaque étape conditionne le rendement final.',
      'Commencez par un sol bien drainé, enrichi de 20 à 30 tonnes de compost par hectare deux semaines avant la plantation. Un pH compris entre 6 et 6,8 garantit une bonne assimilation des nutriments.',
      'Choisissez des variétés résistantes au flétrissement bactérien et adaptées à votre altitude. En zone humide, privilégiez les variétés à port déterminé pour raccourcir le cycle et réduire l’exposition aux maladies.',
      'Le mildiou se prévient, il ne se guérit pas. Aérez les plantations (80 cm entre rangs), paillez, évitez l’irrigation sur le feuillage et inspectez les plants deux fois par semaine dès la floraison.',
      'Enfin, récoltez à maturité commerciale et livrez rapidement : une tomate perd sa valeur en 48 h sans chaîne de froid. C’est exactement ce que le réseau logistique AGRILINK sécurise.'
    ]
  },
  {
    id: 2, title: 'Subventions agricoles 2026 : ce qui change', excerpt: 'Nouvelles enveloppes pour les coopératives, accès simplifié au matériel et guichet unique numérique.',
    date: '10 mai 2026', category: 'Actualités', img: IMG.harvest, author: 'Rédaction AGRILINK',
    body: [
      'Le dispositif d’appui au secteur agricole évolue cette année avec un objectif clair : toucher davantage de petites exploitations et de coopératives féminines.',
      'Les demandes passent désormais par un guichet unique dématérialisé. Les dossiers incomplets restent la première cause de rejet : préparez à l’avance votre titre foncier ou attestation d’exploitation, vos statuts de coopérative et votre plan d’affaires.',
      'Les enveloppes couvrent le matériel d’irrigation, les semences certifiées et une partie des frais de mécanisation. Les projets portés par des groupements de producteurs sont prioritaires.',
      'Notre conseil : déposez votre dossier le plus tôt possible. Les commissions se réunissent par vagues et les crédits disponibles diminuent au fil de l’année.',
      'AGRILINK accompagne gratuitement ses vendeurs dans le montage du dossier technique — contactez un conseiller au ' + CFG.phoneLabel + '.'
    ]
  },
  {
    id: 3, title: 'Irrigation goutte à goutte : le guide complet', excerpt: 'Dimensionnement, coût réel, entretien : comment installer un système goutte à goutte adapté à une parcelle de 1 à 5 ha.',
    date: '5 mai 2026', category: 'Technique', img: IMG.fieldSunrise, author: 'Ing. Samuel A.',
    body: [
      'Le goutte à goutte apporte l’eau au pied du plant, au goutte-à-goutte, sans mouiller le feuillage. Résultat : jusqu’à 60 % d’eau économisée et une forte baisse des maladies foliaires.',
      'Comptez un débit de 2 à 4 litres par heure et par goutteur, un écartement adapté à la culture (30 cm en maraîchage, 60 cm en bananier) et un filtre à sable en tête de réseau.',
      'Le coût d’installation observé sur le terrain varie de 1 200 000 à 2 500 000 FCFA pour un hectare, subventions déduites. Le retour sur investissement se situe souvent sur deux saisons.',
      'L’entretien est la clé de la durée de vie : purgez les rampes chaque quinzaine, nettoyez le filtre et injectez un produit de désinfection une fois par mois.',
      'Un système mal entretenu se bouche en une saison. Formez un référent sur votre exploitation et tenez un carnet de maintenance.'
    ]
  },
  {
    id: 4, title: 'Engrais naturels : produire son compost', excerpt: 'Une méthode simple en 6 étapes pour transformer les résidus de récolte en engrais gratuit et disponible.',
    date: '28 avril 2026', category: 'Conseils', img: IMG.seeds, author: 'Équipe agronomique',
    body: [
      'Le compost est l’engrais le plus rentable de la ferme : il est fabriqué à partir de résidus que vous jetez déjà.',
      'Construisez une plateforme de 2 m sur 1,5 m, à l’ombre, à l’abri du ruissellement. Alternez une couche de déchets verts (tontes, épluchures) et une couche de matière sèche (paille, cendre, broyat).',
      'Humidifiez au fur et à mesure : le tas doit être aussi humide qu’une éponge essorée. Retournez-le toutes les deux ou trois semaines pour l’oxygéner.',
      'La montée en température (50–60 °C) est le signe d’une bonne fermentation : elle détruit les graines de mauvaises herbes et les pathogènes.',
      'Après 8 à 12 semaines, le compost est mûr : odeur de sous-bois, texture grumeleuse. Épandez 400 g à 1 kg par pied selon la culture.'
    ]
  },
  {
    id: 5, title: 'Semences certifiées : éviter les contrefaçons', excerpt: 'Savoir lire une étiquette, vérifier le numéro de lot et reconnaître un emballage falsifié.',
    date: '20 avril 2026', category: 'Sécurité', img: IMG.grains, author: 'Rédaction AGRILINK',
    body: [
      'Une semence non certifiée fait perdre en moyenne 25 % de rendement. Sur le marché, les faux sachets imitent parfois parfaitement l’original.',
      'Vérifiez systématiquement quatre éléments : le numéro de lot, la date de péremption, le taux de germination annoncé et l’homologation de la variété.',
      'Un sachet thermoscellé ne doit pas être percé ni recollé. Privilégiez les distributeurs agréés et demandez un reçu nominatif.',
      'En cas de doute, un test de germination rapide (10 graines dans un linge humide pendant 5 jours) ne coûte rien et vous évite une saison perdue.',
      'Tous les intrants vendus sur AGRILINK sont fournis par des distributeurs vérifiés et traçables.'
    ]
  },
  {
    id: 6, title: 'Vendre au juste prix grâce au mobile', excerpt: 'Comparer les prix régionaux, suivre la tendance et choisir le bon jour de vente depuis votre téléphone.',
    date: '12 avril 2026', category: 'Numérique', img: IMG.mobile, author: 'Rédaction AGRILINK',
    body: [
      'Sur un même produit, l’écart de prix entre deux régions atteint souvent 30 %. Sans information, le producteur subit le prix de l’acheteur.',
      'Le comparateur AGRILINK affiche les prix pratiqués par région. Un simple détour de lecture permet de négocier avec le bon ordre de grandeur en main.',
      'Les alertes prix vous préviennent quand un produit atteint votre seuil cible : plus besoin de téléphoner chaque jour à trois revendeurs.',
      'Vendez dès que le cours est haut, mais attention aux coûts de transport. La page logistique calcule un devis avant la mise en relation.',
      'Enfin, soignez votre fiche vendeur : photos réelles, calibre et quantité annoncés fidèlement. Les vendeurs notés au-dessus de 4,5 vendent trois fois plus vite.'
    ]
  }
];

const forumTopics = [
  {
    id: 1, title: 'Problème de mildiou sur mes tomates, que faire ?', author: 'Pierre K.',
    replies: 5, lastActivity: '2026-05-04', tag: 'Maladies',
    content: 'J’ai des taches noires sur les feuilles et les fruits commencent à pourrir. La parcelle est en zone humide, culture sous pleine pluie depuis 3 semaines. Quels traitements préventifs fonctionnent chez vous ?',
    replyList: [
      { author: 'Éric (agronome)', text: 'Retirez et brûlez les plants malades, aérez en coupant les gourmands. Sans cuivre autorisé, la bouillie bordelaise reste la base — mais respectez les délais avant récolte.' },
      { author: 'Marie B.', text: 'J’ai eu le même problème : le paillage a nettement limité les éclaboussures et la propagation.' }
    ]
  },
  {
    id: 2, title: 'Recherche fournisseur de semences certifiées de maïs', author: 'Marie B.',
    replies: 3, lastActivity: '2026-05-03', tag: 'Semences',
    content: 'Je cherche un fournisseur fiable de semences de maïs DMR pour 2 hectares en région Ouest. Quelqu’un a une adresse sérieuse avec facture ?',
    replyList: [
      { author: 'Alima S.', text: 'SemCam livre à Bafoussam. J’ai commandé 10 kg la saison passée, germination au-delà de 90 %.' }
    ]
  },
  {
    id: 3, title: 'Prix du cacao : tendance pour la campagne', author: 'Joseph D.',
    replies: 7, lastActivity: '2026-05-05', tag: 'Marchés',
    content: 'Le prix bord champ a encore bougé cette semaine. Vous pensez qu’il faut stocker ou vendre maintenant ? Vos retours d’expérience m’intéressent.',
    replyList: [
      { author: 'Coopérative Cacao Sud', text: 'Stocker sans ventilation coûte plus cher que ça ne rapporte. Si vos fèves sont bien séchées, un mois de stockage se tente.' }
    ]
  },
  {
    id: 4, title: 'Transport frigorifique vers Douala : qui fait ?', author: 'Yann M.',
    replies: 2, lastActivity: '2026-05-02', tag: 'Logistique',
    content: 'Besoin d’un transporteur frigorifique pour 3 tonnes de légumes entre Bafoussam et Douala, deux fois par semaine. Des recommandations ?',
    replyList: []
  }
];

/* -------------------------------------------------------------------------- */
/*  3. État                                                                   */
/* -------------------------------------------------------------------------- */
const store = {
  get(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* quota / privé */ }
  }
};

let cart = store.get('agrilink_cart', []).map(item => ({ id: item.id, qty: item.qty || item.quantity || 1 }));
let priceAlerts = store.get('priceAlerts', []);
let bulkCart = store.get('bulkCart', {});
let currentUser = store.get('agrilink_user', null);
let mapInstance = null;
let compareChart = null;
let marketFilter = { q: '', region: '', cat: '' };
/* Position de l'utilisateur détectée via navigator.geolocation (persistée). */
let geoState = store.get('agrilink_geo', null);
let geoMap = null;
let pendingProjectFile = null;
let deferredInstallPrompt = null;

/* -------------------------------------------------------------------------- */
/*  4. Utilitaires                                                            */
/* -------------------------------------------------------------------------- */
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const money = n => `${Number(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ')} ${CFG.currency}`;
const esc = str => String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON_STYLES = ['fa-solid', 'fa-regular', 'fa-brands', 'fa-light', 'fa-thin', 'fa-duotone'];
const icon = (name, cls = '') => {
  const parts = String(name).split(/\s+/).filter(Boolean);
  const style = parts.find(p => ICON_STYLES.includes(p)) || 'fa-solid';
  const glyph = parts.filter(p => !ICON_STYLES.includes(p)).join(' ');
  return `<i class="${style} ${glyph} ${cls}" aria-hidden="true"></i>`;
};
const findProduct = id => products.find(p => p.id === Number(id));
const photo = (p, alt) => p.img
  ? `<img src="${p.img}" alt="${esc(alt || p.name || '')}" loading="lazy" decoding="async">`
  : `<i class="fa-solid ${p.icon}" aria-hidden="true"></i>`;
const deliveryFeeFor = subtotal => (subtotal >= 25000 ? 0 : CFG.deliveryFee);

function toast(message, type = 'success', timeout = 3600) {
  const stack = document.getElementById('toastStack');
  if (!stack) return;
  const ic = { success: 'fa-circle-check', error: 'fa-circle-exclamation', info: 'fa-circle-info' }[type] || 'fa-circle-check';
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.innerHTML = `<i class="fa-solid ${ic}"></i><div>${message}</div><button type="button" aria-label="Fermer la notification">✕</button>`;
  el.querySelector('button').addEventListener('click', () => el.remove());
  stack.appendChild(el);
  while (stack.children.length > 4) stack.firstElementChild.remove();
  setTimeout(() => {
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 260);
  }, timeout);
}

function whatsapp(message, phone = CFG.phone) {
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
}

function orderWhatsApp(id) {
  const p = findProduct(id);
  if (!p) return;
  whatsapp(`Bonjour AGRILINK, je souhaite commander :\n• ${p.name} — ${money(p.price)} / ${p.unit}\nVendeur : ${p.seller} (${p.region})\nMerci de me confirmer la disponibilité et le délai de livraison.`);
}

function setText(sel, value) { const el = $(sel); if (el) el.textContent = value; }

function scrollToTopSoft() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
}

/* -------------------------------------------------------------------------- */
/*  5. Composants réutilisables                                               */
/* -------------------------------------------------------------------------- */
function pageHero({ title, subtitle, image, crumb, eyebrow }) {
  return `
    <section class="page-hero">
      <div class="page-hero-img"><img src="${image}" alt="" aria-hidden="true" fetchpriority="high" decoding="async"></div>
      <div class="container">
        <nav class="crumbs" aria-label="Fil d'Ariane">
          <a href="#/" data-tab="home">Accueil</a>${icon('fa-chevron-right')}<span>${crumb || title}</span>
        </nav>
        ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}
        <h1>${title}</h1>
        ${subtitle ? `<p>${subtitle}</p>` : ''}
      </div>
    </section>`;
}

function productCard(p) {
  const stockPct = Math.max(8, Math.min(100, Math.round((p.stock / p.maxStock) * 100)));
  const promo = p.promo ? `<span class="badge badge--gold">${p.promo}</span>` : '';
  const low = p.stock < 50 ? `<span class="badge badge--muted">Stock limité</span>` : '';
  return `
    <article class="product-card reveal">
      <div class="product-media ${p.img ? '' : 'product-media--icon'}" onclick="APP.viewProduct(${p.id})" role="button" tabindex="0"
           onkeydown="if(event.key==='Enter'){APP.viewProduct(${p.id})}" aria-label="Voir ${esc(p.name)}">
        ${photo(p)}
        <div class="product-badges">${promo}${low}</div>
        <button type="button" class="product-fav" onclick="event.stopPropagation();APP.toast('Les favoris arrivent bientôt','info')" aria-label="Ajouter ${esc(p.name)} aux favoris">
          ${icon('fa-regular fa-heart')}
        </button>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.catLabel}</span>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-meta">
          <span>${icon('fa-location-dot')} ${p.region}</span>
          <span>${icon('fa-user-tie')} ${p.seller}</span>
        </div>
        <div class="product-rating">${icon('fa-star')} ${p.rating.toFixed(1)} <span class="form-note">(${p.reviews} avis)</span></div>
        <div class="stock-line">
          <span class="stock-bar"><i style="width:${stockPct}%"></i></span>
          <span>${p.stock} dispo.</span>
        </div>
        <div class="product-price">
          <strong>${money(p.price)}</strong><small>/ ${p.unit}</small>
          ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ''}
        </div>
        <div class="product-actions">
          <button type="button" class="btn btn-primary" onclick="APP.addToCart(${p.id})">
            ${icon('fa-basket-shopping')} Ajouter
          </button>
          <button type="button" class="btn btn-whatsapp btn-icon" onclick="APP.orderWhatsApp(${p.id})" aria-label="Commander ${esc(p.name)} sur WhatsApp">
            ${icon('fa-brands fa-whatsapp')}
          </button>
        </div>
      </div>
    </article>`;
}

/* -------------------------------------------------------------------------- */
/*  6. Page d'accueil                                                         */
/* -------------------------------------------------------------------------- */
function renderHome() {
  const featured = products.slice(0, 8);
  const posts = blogPosts.slice(0, 3);

  const html = `
    <!-- HERO -->
    <section class="hero hero--photo">
      <div class="hero-bg">
        <img src="assets/images/hero-field.jpg"
             srcset="assets/images/hero-field-960.jpg 960w, assets/images/hero-field.jpg 1920w"
             sizes="100vw"
             alt="Agricultrices récoltant le manioc dans un champ verdoyant" width="1920" height="1080"
             fetchpriority="high" decoding="async">
      </div>
      <div class="container hero-inner">
        <div class="hero-copy">
          <span class="eyebrow">Marketplace agricole · Cameroun</span>
          <h1>Vendez votre récolte et achetez <span class="hl">au juste prix</span>, partout au Cameroun</h1>
          <p class="hero-lead">AGRILINK relie producteurs, coopératives, acheteurs et transporteurs. Produits frais traçables, intrants certifiés, paiement Mobile Money et livraison dans les 10 régions.</p>
          <div class="hero-actions">
            <a class="btn btn-gold btn-lg" href="#/marketplace" data-tab="marketplace">${icon('fa-store')} Explorer le marché</a>
            <button type="button" class="btn btn-ghost btn-lg" onclick="APP.openVendorForm()">${icon('fa-seedling')} Devenir vendeur</button>
          </div>
          <div class="hero-actions" style="margin-top:12px">
            <button type="button" class="btn btn-ghost btn-sm" onclick="APP.locate({ go: true })">
              ${icon('fa-location-dot')} Voir les produits près de chez moi
            </button>
          </div>
          <div class="hero-stats">
            <div class="stat"><strong data-count="2500" data-suffix="+">2 500+</strong><span>producteurs actifs</span></div>
            <div class="stat"><strong data-count="10">10</strong><span>régions couvertes</span></div>
            <div class="stat"><strong>24–72 h</strong><span>délai de livraison</span></div>
          </div>
        </div>
        <div class="hero-side">
          <div class="hero-glass">
            <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
            <div><strong>Produits près de vous</strong><span>Détection de votre région en un clic</span></div>
          </div>
          <div class="hero-glass">
            <i class="fa-solid fa-truck-fast" aria-hidden="true"></i>
            <div><strong>Livraison 24–72 h</strong><span>Partout au Cameroun, selon la région</span></div>
          </div>
          <div class="hero-glass">
            <img class="hero-avatar" src="${IMG.vendor}" alt="" aria-hidden="true" loading="lazy">
            <div><strong>Awa · Productrice</strong><span><span class="stars">★★★★★</span> 4,9/5 · 132 ventes</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CONFIANCE -->
    <div class="trust-strip">
      <div class="container trust-inner">
        <span class="trust-item">${icon('fa-shield-halved')}<span>Paiement sécurisé<small>Mobile Money &amp; carte</small></span></span>
        <span class="trust-item">${icon('fa-truck-fast')}<span>Livraison 24–72 h<small>Partout au Cameroun</small></span></span>
        <span class="trust-item">${icon('fa-certificate')}<span>Intrants certifiés<small>Distributeurs agréés</small></span></span>
        <span class="trust-item">${icon('fa-headset')}<span>Support 7j/7<small>WhatsApp &amp; téléphone</small></span></span>
        <span class="trust-item">${icon('fa-rotate-left')}<span>Satisfait ou remplacé<small>Litige traité en 72 h</small></span></span>
      </div>
    </div>

    <!-- CATÉGORIES -->
    <section class="section">
      <div class="container">
        <div class="section-head section-head--split">
          <div>
            <span class="eyebrow">Explorer</span>
            <h2>Des produits et services pensés pour le terrain</h2>
            <p>Du champ au marché de gros, en passant par le tracteur et le camion : tout l’écosystème agricole au même endroit.</p>
          </div>
          <a class="section-link" href="#/marketplace" data-tab="marketplace">Voir tout le catalogue ${icon('fa-arrow-right')}</a>
        </div>
        <div class="cat-grid">
          ${categories.map((c, i) => `
            <a class="cat-card reveal" data-delay="${i % 3}" href="#/${c.tab || 'marketplace'}" ${c.tab ? `data-tab="${c.tab}"` : `data-tab="marketplace" data-cat="${c.filter}"`}>
              <img src="${c.img}" alt="${esc(c.label)}" loading="lazy" decoding="async">
              <span class="cat-arrow">${icon('fa-arrow-right')}</span>
              <div class="cat-body">
                <h3>${c.label}</h3>
                <p>${c.desc} · ${c.count}</p>
              </div>
            </a>`).join('')}
        </div>
      </div>
    </section>

    <!-- PRODUITS -->
    <section class="section section--alt">
      <div class="container">
        <div class="section-head section-head--split">
          <div>
            <span class="eyebrow">Récolte du jour</span>
            <h2>Produits en vedette</h2>
            <p>Prix directs producteurs, stocks vérifiés chaque matin par nos équipes régionales.</p>
          </div>
          <a class="section-link" href="#/marketplace" data-tab="marketplace">Tous les produits ${icon('fa-arrow-right')}</a>
        </div>
        <div class="product-grid">${featured.map(productCard).join('')}</div>
      </div>
    </section>

    <!-- COMMENT ÇA MARCHE -->
    <section class="section">
      <div class="container split">
        <div class="split-copy reveal">
          <span class="eyebrow">Comment ça marche</span>
          <h2>Trois étapes, de la parcelle à la livraison</h2>
          <p>Pas d’abonnement, pas de matériel spécifique : un téléphone suffit. Nos conseillers accompagnent chaque nouveau vendeur.</p>
          <div class="steps" style="margin-top:26px">
            <div class="step">
              <span class="step-num">1</span>
              <div><h3>Créez votre compte vérifié</h3><p>Identité, exploitation et localisation : la vérification prend moins de 24 h.</p></div>
            </div>
            <div class="step">
              <span class="step-num">2</span>
              <div><h3>Publiez ou commandez</h3><p>Photos réelles, quantité, prix : votre offre est visible par tous les acheteurs de la région.</p></div>
            </div>
            <div class="step">
              <span class="step-num">3</span>
              <div><h3>Payez et faites-vous livrer</h3><p>Mobile Money, carte ou paiement à la livraison. Transporteur assigné et suivi jusqu’à destination.</p></div>
            </div>
          </div>
          <p class="form-note" style="margin-top:18px">${icon('fa-circle-info')} Commission de ${CFG.commission} uniquement à la vente — aucune avance.</p>
        </div>
        <div class="split-media reveal" data-delay="1">
          <div class="split-img"><img src="${IMG.mobile}" alt="Deux jeunes agriculteurs consultent la marketplace sur leur téléphone" loading="lazy" decoding="async"></div>
        </div>
      </div>
    </section>

    <!-- INTRANTS -->
    <section class="section section--alt">
      <div class="container split split--reverse">
        <div class="split-copy reveal">
          <span class="eyebrow">Intrants &amp; semences</span>
          <h2>Le bon intrant, au bon dosage, au bon moment</h2>
          <p>Engrais NPK, semences certifiées et produits homologués, sourcés auprès de distributeurs agréés. Chaque lot est traçable jusqu’à son importateur.</p>
          <ul class="checklist">
            <li>${icon('fa-check')}<span><strong>Engrais NPK 15-15-15</strong> en sac de 50 kg, stock permanent.</span></li>
            <li>${icon('fa-check')}<span><strong>Semences certifiées</strong> avec taux de germination garanti.</span></li>
            <li>${icon('fa-check')}<span><strong>Conseil d’application</strong> offert par un agronome partenaire.</span></li>
            <li>${icon('fa-check')}<span><strong>Livraison en sacs</strong> jusqu’à votre exploitation.</span></li>
          </ul>
          <div class="split-actions">
            <a class="btn btn-primary" href="#/phyto" data-tab="phyto">${icon('fa-flask')} Voir les intrants</a>
            <button type="button" class="btn btn-ghost" onclick="APP.orderInputs()">Demander un devis</button>
          </div>
        </div>
        <div class="split-media split-stack reveal" data-delay="1">
          <div class="split-img"><img src="${IMG.seeds}" alt="Jeunes pousses et granulés d’engrais dans une main" loading="lazy" decoding="async"></div>
          <div class="split-inset"><img src="${IMG.inputs}" alt="Sacs d’engrais et bidons de produits phytosanitaires" loading="lazy" decoding="async"></div>
        </div>
      </div>
    </section>

    <!-- LOGISTIQUE -->
    <section class="section">
      <div class="container">
        <div class="section-head section-head--split">
          <div>
            <span class="eyebrow">Logistique</span>
            <h2>Une chaîne de transport adaptée à vos volumes</h2>
            <p>Moto pour le dernier kilomètre, pickup pour la collecte groupée, camion pour l’export : le bon véhicule, au bon prix.</p>
          </div>
          <a class="section-link" href="#/logistic" data-tab="logistic">Demander un transport ${icon('fa-arrow-right')}</a>
        </div>
        <div class="feature-grid">
          <article class="feature-card reveal">
            <img src="${IMG.pickup}" alt="Pickup chargé de feuilles de légumes fraîches" loading="lazy" decoding="async">
            <div class="feature-body">
              <span class="feature-tag">${icon('fa-bolt')} Collecte express</span>
              <h3>Pickup &amp; tricycles</h3>
              <p>Collecte en ferme et livraison urbaine en moins de 24 h, pour les commandes de 200 kg à 1,5 t.</p>
              <a class="feature-link" href="#/logistic" data-tab="logistic">Estimer un prix ${icon('fa-arrow-right')}</a>
            </div>
          </article>
          <article class="feature-card reveal" data-delay="1">
            <img src="${IMG.loading}" alt="Chargement de régimes de bananes plantain sur une moto" loading="lazy" decoding="async">
            <div class="feature-body">
              <span class="feature-tag">${icon('fa-motorcycle')} Dernier kilomètre</span>
              <h3>Motos cargo</h3>
              <p>Des centaines de conducteurs partenaires pour atteindre les marchés et quartiers difficiles d’accès.</p>
              <a class="feature-link" href="#/logistic" data-tab="logistic">Trouver un transporteur ${icon('fa-arrow-right')}</a>
            </div>
          </article>
          <article class="feature-card reveal" data-delay="2">
            <img src="${IMG.truck}" alt="Camion semi-remorque décoré de fruits et légumes devant un entrepôt" loading="lazy" decoding="async">
            <div class="feature-body">
              <span class="feature-tag">${icon('fa-truck-moving')} Gros volumes</span>
              <h3>Camions &amp; export</h3>
              <p>Groupage vers les ports de Douala et Kribi, documentation export et suivi GPS sur les longs trajets.</p>
              <a class="feature-link" href="#/logistic" data-tab="logistic">Voir les capacités ${icon('fa-arrow-right')}</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- IMPACT -->
    <section class="impact">
      <div class="impact-bg"><img src="${IMG.harvest}" alt="Femmes récoltant des légumes dans un champ" loading="lazy" decoding="async"></div>
      <div class="container impact-inner">
        <div class="reveal">
          <span class="eyebrow">Notre impact</span>
          <h2>Chaque commande fait vivre une famille rurale</h2>
          <p>En supprimant les intermédiaires inutiles, AGRILINK augmente le revenu net du producteur de 18 % en moyenne, tout en garantissant à l’acheteur une traçabilité complète.</p>
          <div class="split-actions">
            <a class="btn btn-gold" href="#/finance" data-tab="finance">${icon('fa-hand-holding-dollar')} Financer un projet</a>
            <a class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,.35)" href="#/blog" data-tab="blog">Lire nos reportages</a>
          </div>
        </div>
        <div class="impact-stats reveal" data-delay="1">
          <div class="impact-stat"><strong data-count="2500" data-suffix="+">2 500+</strong><span>Producteurs accompagnés</span></div>
          <div class="impact-stat"><strong data-count="12000" data-suffix="+">12 000+</strong><span>Commandes livrées</span></div>
          <div class="impact-stat"><strong data-count="18" data-suffix=" %">18 %</strong><span>Revenu net supplémentaire</span></div>
          <div class="impact-stat"><strong data-count="48" data-suffix=" h">48 h</strong><span>Délai moyen de paiement</span></div>
        </div>
      </div>
    </section>

    <!-- TÉMOIGNAGES -->
    <section class="section">
      <div class="container">
        <div class="section-head section-head--center">
          <span class="eyebrow eyebrow--center">Ils utilisent AGRILINK</span>
          <h2>Des histoires du terrain</h2>
          <p>Producteurs, agronomes et transporteurs racontent comment la plateforme change leur quotidien.</p>
        </div>
        <div class="story-grid">
          <article class="story-card reveal">
            <div class="story-media"><img src="${IMG.vendor}" alt="Vendeuse de légumes sur un marché camerounais" loading="lazy" decoding="async"><span class="badge">Vendeuse</span></div>
            <div class="story-body">
              <p class="story-quote">Avant, je vendais au premier venu, au prix qu’il proposait. Aujourd’hui je publie mes légumes le matin et je vends en 48 h au prix du marché.</p>
              <div class="story-author"><img class="story-avatar" src="${IMG.vendor}" alt="" aria-hidden="true" loading="lazy"><div><strong>Awa T.</strong><span>Maraîchère · Bafoussam</span></div></div>
            </div>
          </article>
          <article class="story-card reveal" data-delay="1">
            <div class="story-media"><img src="${IMG.tablet}" alt="Agronome utilisant une tablette dans un champ" loading="lazy" decoding="async"><span class="badge">Agronome</span></div>
            <div class="story-body">
              <p class="story-quote">Je suis 60 exploitations. Le comparateur de prix me fait gagner des heures : je conseille sur des chiffres réels, plus au ressenti.</p>
              <div class="story-author"><img class="story-avatar" src="${IMG.tablet}" alt="" aria-hidden="true" loading="lazy"><div><strong>Éric N.</strong><span>Agronome conseil · Yaoundé</span></div></div>
            </div>
          </article>
          <article class="story-card reveal" data-delay="2">
            <div class="story-media"><img src="${IMG.moto}" alt="Conducteurs de motos transportant des régimes de bananes" loading="lazy" decoding="async"><span class="badge">Transporteur</span></div>
            <div class="story-body">
              <p class="story-quote">Je ne cherche plus de chargement à la journée. Les courses arrivent sur mon téléphone et je suis payé sous 48 h.</p>
              <div class="story-author"><img class="story-avatar" src="${IMG.moto}" alt="" aria-hidden="true" loading="lazy"><div><strong>Sadjo M.</strong><span>Conducteur cargo · Douala</span></div></div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- BLOG -->
    <section class="section section--alt">
      <div class="container">
        <div class="section-head section-head--split">
          <div>
            <span class="eyebrow">Le journal</span>
            <h2>Conseils, marchés et techniques</h2>
            <p>Des articles rédigés par notre équipe agronomique et des producteurs partenaires.</p>
          </div>
          <a class="section-link" href="#/blog" data-tab="blog">Tout le blog ${icon('fa-arrow-right')}</a>
        </div>
        <div class="blog-grid">
          ${posts.map((post, i) => `
            <article class="post-card reveal" data-delay="${i}" onclick="APP.showBlogPost(${post.id})" role="button" tabindex="0"
              onkeydown="if(event.key==='Enter'){APP.showBlogPost(${post.id})}">
              <div class="post-media">
                <img src="${post.img}" alt="${esc(post.title)}" loading="lazy" decoding="async">
                <span class="badge post-cat">${post.category}</span>
              </div>
              <div class="post-body">
                <span class="post-date">${icon('fa-regular fa-calendar')} ${post.date} · ${post.author}</span>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <span class="post-more">Lire la suite ${icon('fa-arrow-right')}</span>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <!-- INSTALLATION PWA -->
    <section class="install-block">
      <div class="container install-inner">
        <div class="install-copy">
          <span class="eyebrow">Application mobile</span>
          <h2>Emportez AGRILINK au champ</h2>
          <p>Installez l’application en quelques secondes : accès rapide depuis l’écran d’accueil, consultation hors ligne et alertes de prix. Aucun magasin d’applications nécessaire.</p>
          <div class="install-steps">
            <div class="install-step"><b>1</b><span>Ouvrez cette page sur votre téléphone (ou scannez le QR code).</span></div>
            <div class="install-step"><b>2</b><span>Appuyez sur <strong>Installer l’application</strong> dans le bandeau, ou sur le menu du navigateur.</span></div>
            <div class="install-step"><b>3</b><span>Sur iPhone : <strong>Partager</strong> puis <strong>« Sur l’écran d’accueil »</strong>.</span></div>
          </div>
          <div class="install-actions">
            <button type="button" class="btn btn-gold" onclick="APP.installApp()">${icon('fa-download')} Installer l’application</button>
            <button type="button" class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,.38)" onclick="APP.showIosGuide()">${icon('fa-apple')} Guide iPhone</button>
          </div>
        </div>
        <div class="install-qr">
          <img src="assets/images/logo-full.png" alt="" class="brand-mini" width="120" height="110" loading="lazy" aria-hidden="true">
          <div id="installQr"></div>
          <strong>Scannez avec votre téléphone</strong>
          <p>Visez le code avec l’appareil photo pour ouvrir AGRILINK sur mobile.</p>
          <div class="install-platforms">
            <span>${icon('fa-android')} Android</span>
            <span>${icon('fa-apple')} iPhone</span>
          </div>
        </div>
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="cta-wrap">
      <div class="container">
        <div class="cta-band reveal">
          <div class="cta-copy">
            <span class="eyebrow" style="color:var(--gold-500)">Reste informé</span>
            <h2>Les prix du marché, chaque semaine dans votre boîte</h2>
            <p>Cours des produits, nouvelles aides publiques et conseils de saison. Une synthèse courte, utile, sans publicité.</p>
            <form class="cta-form" id="newsletterForm" novalidate>
              <label class="sr-only" for="newsletterEmail">Votre adresse e-mail</label>
              <input type="email" id="newsletterEmail" name="email" placeholder="votre@email.com" required autocomplete="email">
              <button type="submit" class="btn btn-gold">S’abonner</button>
            </form>
            <p class="cta-note">Pas de spam · un clic pour se désinscrire · fréquence hebdomadaire</p>
          </div>
          <div class="cta-media">
            <img src="${IMG.basket}" alt="Panier de fruits et légumes frais" loading="lazy" decoding="async">
          </div>
        </div>
      </div>
    </section>

    <!-- PARTENAIRES -->
    <div class="partners">
      <div class="container partners-inner">
        <span class="partners-label">Ils nous font confiance</span>
        <span class="partner">Elgon Kenya</span>
        <span class="partner">SemCam</span>
        <span class="partner">AgriChimie</span>
        <span class="partner">MTN MoMo</span>
        <span class="partner">Orange Money</span>
        <span class="partner">Coop. Cacao Sud</span>
      </div>
    </div>`;

  document.getElementById('mainContent').innerHTML = html;
  initInstallQr();
}

/* -------------------------------------------------------------------------- */
/*  7. Marketplace                                                            */
/* -------------------------------------------------------------------------- */
function renderMarketplace() {
  const cats = [...new Map(products.map(p => [p.cat, p.catLabel])).entries()];
  const regionLabel = marketFilter.region || 'Toutes les régions';

  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'La marketplace agricole du Cameroun',
      subtitle: 'Produits frais, céréales, tubercules et cacao : achetez directement auprès de producteurs et coopératives vérifiés, dans les 10 régions.',
      image: IMG.marketGrid, crumb: 'Marketplace', eyebrow: 'Catalogue'
    })}
    <section class="section section--tight">
      <div class="container">
        <div class="toolbar">
          <div class="search-field">
            ${icon('fa-magnifying-glass')}
            <label class="sr-only" for="searchInput">Rechercher un produit</label>
            <input type="search" id="searchInput" placeholder="Rechercher : tomate, maïs, cacao…" value="${esc(marketFilter.q)}">
          </div>
          <label class="sr-only" for="regionFilter">Filtrer par région</label>
          <select id="regionFilter">
            <option value="">Toutes les régions</option>
            ${REGION_NAMES.map(r => `<option value="${r}" ${marketFilter.region === r ? 'selected' : ''}>${r}</option>`).join('')}
          </select>
          <label class="sr-only" for="sortSelect">Trier les produits</label>
          <select id="sortSelect">
            <option value="default">Tri : pertinence</option>
            ${geoState ? `<option value="nearby" ${geoState.sort !== 'default' ? 'selected' : ''}>Proximité</option>` : ''}
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="rating">Mieux notés</option>
          </select>
          <button type="button" class="btn btn-outline" onclick="APP.locate()">
            ${icon('fa-location-crosshairs')} Me localiser
          </button>
          <button type="button" class="btn btn-whatsapp" onclick="APP.shareMarket('237671355725')">${icon('fa-brands fa-whatsapp')} Partager</button>
        </div>

        <div id="geoPanel"></div>

        <div class="chips" style="margin-bottom:22px">
          <button type="button" class="chip ${marketFilter.cat === '' ? 'is-active' : ''}" data-cat-filter="">Tous les produits</button>
          ${cats.map(([key, label]) => `<button type="button" class="chip ${marketFilter.cat === key ? 'is-active' : ''}" data-cat-filter="${key}">${label}</button>`).join('')}
        </div>

        <div class="panel-head" style="margin-bottom:16px">
          <div><h2 style="font-size:1.15rem" id="resultCount">${products.length} produits disponibles</h2></div>
          <span class="form-note">${icon('fa-shield-halved')} Prix contrôlés chaque semaine · ${regionLabel}</span>
        </div>
        <div class="product-grid" id="productGrid"></div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container split">
        <div class="split-copy">
          <span class="eyebrow">Vous produisez ?</span>
          <h2>Vendez votre récolte avant même de la sortir du champ</h2>
          <p>Créez votre fiche en 5 minutes, fixez votre prix et recevez les commandes par WhatsApp. Nous gérons la visibilité, le paiement et la logistique.</p>
          <ul class="checklist">
            <li>${icon('fa-check')}<span>Aucun abonnement, commission uniquement à la vente.</span></li>
            <li>${icon('fa-check')}<span>Paiement Mobile Money sous 48 h après livraison.</span></li>
            <li>${icon('fa-check')}<span>Accompagnement photo et description offert.</span></li>
          </ul>
          <div class="split-actions">
            <button type="button" class="btn btn-primary" onclick="APP.openVendorForm()">${icon('fa-seedling')} Devenir vendeur</button>
            <button type="button" class="btn btn-ghost" onclick="APP.openChat()">Poser une question</button>
          </div>
        </div>
        <div class="split-media">
          <div class="split-img"><img src="${IMG.marketStall}" alt="Étal de marché coloré avec fruits et légumes" loading="lazy" decoding="async"></div>
        </div>
      </div>
    </section>`;

  filterProducts();
  wireMarketplace();
  renderGeoPanel();
  initReveal();
  setActiveNav('marketplace');
}

function wireMarketplace() {
  const search = document.getElementById('searchInput');
  const region = document.getElementById('regionFilter');
  const sort = document.getElementById('sortSelect');

  if (search) {
    let t;
    search.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        marketFilter.q = search.value.trim();
        filterProducts();
      }, 200);
    });
  }
  if (region) {
    region.addEventListener('change', () => {
      marketFilter.region = region.value;
      filterProducts();
    });
  }
  if (sort) sort.addEventListener('change', filterProducts);

  $$('[data-cat-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      marketFilter.cat = btn.dataset.catFilter;
      $$('[data-cat-filter]').forEach(b => b.classList.toggle('is-active', b === btn));
      filterProducts();
    });
  });
}

function filterProducts() {
  const sort = document.getElementById('sortSelect');
  const sortBy = sort ? sort.value : 'default';
  let list = products.filter(p => {
    const q = marketFilter.q.toLowerCase();
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.seller.toLowerCase().includes(q) || p.catLabel.toLowerCase().includes(q);
    const matchRegion = !marketFilter.region || p.region === marketFilter.region;
    const matchCat = !marketFilter.cat || p.cat === marketFilter.cat;
    return matchQ && matchRegion && matchCat;
  });

  if (sortBy === 'nearby' && geoState) {
    list = list.slice().sort((a, b) => distanceToUser(a) - distanceToUser(b));
  } else if (sortBy === 'price-asc') {
    list = list.slice().sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    list = list.slice().sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    list = list.slice().sort((a, b) => b.rating - a.rating);
  }

  const grid = document.getElementById('productGrid');
  const count = document.getElementById('resultCount');
  if (!grid) return;

  if (count) {
    const suffix = marketFilter.region ? ` · ${marketFilter.region}` : '';
    count.textContent = `${list.length} produit${list.length > 1 ? 's' : ''} disponible${list.length > 1 ? 's' : ''}${suffix}`;
  }

  grid.innerHTML = list.length
    ? list.map(productCard).join('')
    : `<div class="empty" style="grid-column:1/-1">
         ${icon('fa-magnifying-glass')}
         <h3>Aucun produit ne correspond</h3>
         <p>Essayez un autre mot-clé, une autre région ou réinitialisez les filtres.</p>
         <button type="button" class="btn btn-outline" onclick="APP.resetFilters()">Réinitialiser les filtres</button>
       </div>`;
  initReveal();
}

/* -------------------------------------------------------------------------- */
/*  7 bis. Géolocalisation & proximité                                        */
/* -------------------------------------------------------------------------- */
function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function distanceToUser(product) {
  if (!geoState || !product.lat || !product.lng) return Infinity;
  return distanceKm(geoState.lat, geoState.lng, product.lat, product.lng);
}

function nearestRegion(lat, lng) {
  return REGIONS.reduce((best, region) => {
    const d = distanceKm(lat, lng, region.lat, region.lng);
    return !best || d < best.distance ? { ...region, distance: d } : best;
  }, null);
}

function locate(opts = {}) {
  if (!('geolocation' in navigator)) {
    toast('La géolocalisation n’est pas disponible sur cet appareil.', 'error');
    return;
  }
  toast('Recherche de votre position…', 'info');
  navigator.geolocation.getCurrentPosition(
    position => {
      const { latitude: lat, longitude: lng, accuracy } = position.coords;
      const near = nearestRegion(lat, lng);
      geoState = {
        lat, lng,
        accuracy: Math.round(accuracy || 0),
        region: near.name,
        distance: Math.round(near.distance),
        sort: 'nearby',
        at: Date.now()
      };
      store.set('agrilink_geo', geoState);
      marketFilter.region = near.name;
      toast(`Position détectée : région ${near.name} (à ~${Math.round(near.distance)} km).`);
      if (opts.go || currentRoute !== 'marketplace') {
        loadModule('marketplace');
      } else {
        const regionSelect = document.getElementById('regionFilter');
        if (regionSelect) regionSelect.value = near.name;
        renderGeoPanel();
        filterProducts();
        scrollToTopSoft();
      }
    },
    error => {
      const messages = {
        1: 'Localisation refusée. Autorisez l’accès à votre position dans les réglages du navigateur.',
        2: 'Position indisponible. Vérifiez votre connexion ou réessayez.',
        3: 'La localisation prend trop de temps. Réessayez dans un instant.'
      };
      toast(messages[error.code] || 'Impossible de vous localiser.', 'error');
    },
    { enableHighAccuracy: false, timeout: 9000, maximumAge: 300000 }
  );
}

function clearGeo() {
  geoState = null;
  marketFilter.region = '';
  try { localStorage.removeItem('agrilink_geo'); } catch (e) {}
  const regionSelect = document.getElementById('regionFilter');
  if (regionSelect) regionSelect.value = '';
  renderGeoPanel();
  filterProducts();
  toast('Filtre de proximité désactivé. Toutes les régions sont affichées.', 'info');
}

function renderGeoPanel() {
  const panel = document.getElementById('geoPanel');
  if (!panel) return;
  if (geoMap) { geoMap.remove(); geoMap = null; }
  if (!geoState) { panel.innerHTML = ''; return; }

  const nearby = products
    .filter(p => p.lat)
    .map(p => ({ ...p, distance: distanceToUser(p) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 4);

  panel.innerHTML = `
    <div class="geo-banner">
      ${icon('fa-location-crosshairs')}
      <div>
        <strong>Autour de ${esc(geoState.region)}</strong>
        <span>Position détectée à ~${geoState.distance} km du centre de la région · ${nearby.length} vendeur${nearby.length > 1 ? 's' : ''} à proximité</span>
      </div>
      <div class="geo-actions">
        <a class="btn btn-ghost btn-sm" href="#/map" data-tab="map">${icon('fa-map-location-dot')} Voir la carte</a>
        <button type="button" class="btn btn-ghost btn-sm" onclick="APP.clearGeo()">${icon('fa-xmark')} Tout le Cameroun</button>
      </div>
    </div>
    <div class="geo-layout">
      <div class="geo-panel">
        <h3>Vendeurs les plus proches</h3>
        <p>Triés par distance réelle à partir de votre position.</p>
        <div class="geo-list">
          ${nearby.map(p => `
            <div class="geo-list-item" onclick="APP.viewProduct(${p.id})" role="button" tabindex="0"
                 onkeydown="if(event.key==='Enter'){APP.viewProduct(${p.id})}">
              ${p.img ? `<img src="${p.img}" alt="" aria-hidden="true" loading="lazy">` : `<div style="width:38px;height:38px;display:grid;place-items:center;background:var(--brand-100);border-radius:8px;color:var(--brand-700)">${icon(p.icon)}</div>`}
              <div><strong>${p.name}</strong><span>${p.seller} · ${p.region}</span></div>
              <span class="geo-distance">${p.distance < 1 ? 'moins d’1 km' : Math.round(p.distance) + ' km'}</span>
            </div>`).join('')}
        </div>
      </div>
      <div class="geo-panel">
        <h3>Votre zone</h3>
        <p>Votre position et les vendeurs les plus proches.</p>
        <div id="geoMiniMap"></div>
      </div>
    </div>`;

  if (typeof L !== 'undefined') {
    const map = L.map('geoMiniMap', { scrollWheelZoom: false, attributionControl: false }).setView([geoState.lat, geoState.lng], 7);
    geoMap = map;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    L.circleMarker([geoState.lat, geoState.lng], {
      radius: 8, color: '#fff', weight: 3, fillColor: '#218a63', fillOpacity: 1
    }).addTo(map).bindPopup('Vous êtes ici');
    const bounds = [[geoState.lat, geoState.lng]];
    nearby.forEach(p => {
      bounds.push([p.lat, p.lng]);
      L.marker([p.lat, p.lng]).addTo(map).bindPopup(`<b>${p.name}</b><br>${p.seller} · ${p.region}<br>${money(p.price)} / ${p.unit}`);
    });
    map.fitBounds(bounds, { padding: [26, 26], maxZoom: 9 });
    setTimeout(() => map.invalidateSize(), 120);
  }
}

function resetFilters() {
  marketFilter = { q: '', region: '', cat: '' };
  const search = document.getElementById('searchInput');
  const region = document.getElementById('regionFilter');
  if (search) search.value = '';
  if (region) region.value = '';
  $$('[data-cat-filter]').forEach(b => b.classList.toggle('is-active', b.dataset.catFilter === ''));
  filterProducts();
}

function viewProduct(id) {
  const p = findProduct(id);
  if (!p) return;
  const pct = Math.max(8, Math.min(100, Math.round((p.stock / p.maxStock) * 100)));
  openModal(`
    <div class="product-detail">
      <div class="product-detail-media">
        ${p.img ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy">` : `<i class="fa-solid ${p.icon}"></i>`}
        ${p.promo ? `<span class="badge badge--gold">${p.promo}</span>` : ''}
      </div>
      <span class="product-cat">${p.catLabel}</span>
      <h2 id="modalTitle" style="margin:4px 0 6px">${p.name}</h2>
      <div class="product-meta" style="margin-bottom:10px">
        <span>${icon('fa-location-dot')} ${p.region}</span>
        <span>${icon('fa-user-tie')} ${p.seller}</span>
        <span>${icon('fa-circle-check')} Vendeur vérifié</span>
      </div>
      <p style="font-size:.9rem;color:var(--ink-soft);margin-bottom:14px">${p.desc}</p>
      <div class="product-price" style="padding-top:0;margin-bottom:10px">
        <strong style="font-size:1.5rem">${money(p.price)}</strong><small>/ ${p.unit}</small>
        ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ''}
      </div>
      <div class="stock-line" style="margin-bottom:16px">
        <span class="stock-bar"><i style="width:${pct}%"></i></span>
        <span>${p.stock} disponible${p.stock > 1 ? 's' : ''}</span>
      </div>
      <div class="product-rating" style="margin-bottom:18px">${icon('fa-star')} ${p.rating.toFixed(1)}/5 <span class="form-note">(${p.reviews} avis vérifiés)</span></div>
      <div class="product-actions" style="margin-bottom:10px">
        <button type="button" class="btn btn-primary" onclick="APP.addToCart(${p.id}); APP.closeModal()">${icon('fa-basket-shopping')} Ajouter au panier</button>
        <button type="button" class="btn btn-whatsapp" onclick="APP.orderWhatsApp(${p.id})">${icon('fa-brands fa-whatsapp')} Commander</button>
      </div>
      <p class="form-note">${icon('fa-truck-fast')} Livraison 24–72 h selon la région · ${icon('fa-rotate-left')} remboursé si non conforme</p>
      <div style="display:flex;align-items:center;gap:14px;margin-top:18px;padding-top:16px;border-top:1px solid var(--line-soft)">
        <div id="productQRCodeDetail"></div>
        <p class="form-note" style="margin:0">Scannez pour retrouver cette fiche produit. Chaque lot est tracé jusqu’à la parcelle.</p>
      </div>
    </div>`);

  const qr = document.getElementById('productQRCodeDetail');
  if (qr && window.QRCode) {
    new QRCode(qr, { text: `https://agrilink.cm/product/${p.id}`, width: 84, height: 84, colorDark: '#0f4433', colorLight: '#ffffff' });
  }
}

/* -------------------------------------------------------------------------- */
/*  8. Intrants                                                               */
/* -------------------------------------------------------------------------- */
function renderPhyto() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Intrants agricoles & semences certifiées',
      subtitle: 'Engrais, semences et produits homologués sélectionnés auprès de distributeurs agréés. Devis B2B et livraison en sacs.',
      image: IMG.inputs, crumb: 'Intrants', eyebrow: 'Boutique pro'
    })}
    <section class="section section--tight">
      <div class="container">
        <div class="section-head section-head--split">
          <div>
            <span class="eyebrow">Catalogue intrants</span>
            <h2>Des références contrôlées, des doses justes</h2>
            <p>Chaque produit est accompagné de sa composition et de son conseil d’utilisation. Les prix sont donnés hors transport.</p>
          </div>
          <span class="badge badge--ok">${icon('fa-certificate')} Distributeurs agréés</span>
        </div>
        <div class="product-grid">
          ${phytoProducts.map(p => `
            <article class="product-card reveal">
              <div class="product-media ${p.img ? '' : 'product-media--icon'}">
                ${photo(p)}
                <div class="product-badges"><span class="badge badge--gold">${p.badge}</span></div>
              </div>
              <div class="product-body">
                <span class="product-cat">${p.company}</span>
                <h3 class="product-title">${p.name}</h3>
                <p class="form-note">${p.desc2}</p>
                <div class="product-meta"><span>${icon('fa-flask')} ${p.composition}</span></div>
                <div class="product-price"><strong>${money(p.price)}</strong><small>/ ${p.desc}</small></div>
                <div class="product-actions">
                  <button type="button" class="btn btn-primary" onclick="APP.orderInput(${p.id})">${icon('fa-file-invoice-dollar')} Commander B2B</button>
                  <button type="button" class="btn btn-whatsapp btn-icon" onclick="APP.orderInput(${p.id})" aria-label="Devis WhatsApp">${icon('fa-brands fa-whatsapp')}</button>
                </div>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container split">
        <div class="split-copy">
          <span class="eyebrow">Nutrition des sols</span>
          <h2>Un rendement se prépare avant les semis</h2>
          <p>Un sol fatigué ne répond pas aux engrais. Nos agronomes partenaires réalisent un diagnostic simple (pH, matière organique, structure) et proposent une fertilisation raisonnée.</p>
          <ul class="checklist">
            <li>${icon('fa-check')}<span><strong>Diagnostic de sol</strong> sur 3 points de prélèvement.</span></li>
            <li>${icon('fa-check')}<span><strong>Programme de fertilisation</strong> par culture et par stade.</span></li>
            <li>${icon('fa-check')}<span><strong>Suivi de parcelle</strong> deux visites incluses.</span></li>
          </ul>
          <div class="split-actions">
            <button type="button" class="btn btn-primary" onclick="APP.requestSoilTest()">${icon('fa-microscope')} Demander un diagnostic</button>
            <button type="button" class="btn btn-ghost" onclick="APP.openChat()">Parler à un agronome</button>
          </div>
        </div>
        <div class="split-media">
          <div class="split-img"><img src="${IMG.seeds}" alt="Pousses et engrais granulés" loading="lazy" decoding="async"></div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="panel">
          <div class="panel-head"><h3>${icon('fa-triangle-exclamation')} Bonnes pratiques d’utilisation</h3></div>
          <div class="contact-grid">
            <div class="contact-card">${icon('fa-hand')}<strong>Portez des gants</strong><span>Manipulez les produits phytosanitaires avec un équipement de protection.</span></div>
            <div class="contact-card">${icon('fa-scale-balanced')}<strong>Respectez la dose</strong><span>Surdoser n’augmente pas le rendement et pollue les sols.</span></div>
            <div class="contact-card">${icon('fa-calendar-check')}<strong>Respectez les délais</strong><span>Délai avant récolte obligatoire après tout traitement.</span></div>
          </div>
        </div>
      </div>
    </section>`;
  initReveal();
  setActiveNav('phyto');
}

function orderInput(id) {
  const p = phytoProducts.find(x => x.id === Number(id));
  if (!p) return;
  whatsapp(`Bonjour AGRILINK, demande de devis intrants :\n• ${p.name} (${p.company}) — ${money(p.price)} / ${p.desc}\nQuantité souhaitée : \nRégion de livraison : `);
}

/* -------------------------------------------------------------------------- */
/*  9. Financement                                                            */
/* -------------------------------------------------------------------------- */
function renderFinance() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Financement de projets agricoles',
      subtitle: 'Présentez votre projet directement sur la plateforme : notre équipe étudie chaque dossier et revient vers vous par email sous 48 h.',
      image: IMG.harvest, crumb: 'Financement', eyebrow: 'Investissement'
    })}
    <section class="section section--tight">
      <div class="container stat-row">
        <div class="mini-stat"><strong>1,2 Md</strong><span>FCFA mobilisés depuis 2024</span></div>
        <div class="mini-stat"><strong>47</strong><span>projets financés</span></div>
        <div class="mini-stat"><strong>22 %</strong><span>rentabilité moyenne</span></div>
        <div class="mini-stat"><strong>48 h</strong><span>délai d’étude d’un dossier</span></div>
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="container">
        <div class="finance-grid">
          <div class="panel">
            <span class="eyebrow">Porteur de projet</span>
            <h2 style="margin:10px 0 8px;font-size:1.5rem">Soumettez votre dossier de financement</h2>
            <p class="form-note" style="margin-bottom:18px">Aucun frais de dossier. Votre demande est enregistrée sur la plateforme et traitée par notre équipe.</p>

            <div id="projectFormWrap">
              <form id="projectForm" novalidate>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="projectName">Nom et prénom du porteur *</label>
                    <input type="text" id="projectName" placeholder="Ex. Guy Fotso" autocomplete="name" required>
                  </div>
                  <div class="form-group">
                    <label for="projectEmail">Adresse email *</label>
                    <input type="email" id="projectEmail" placeholder="vous@exemple.com" autocomplete="email" required>
                  </div>
                </div>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="projectPhone">Téléphone / WhatsApp</label>
                    <input type="tel" id="projectPhone" placeholder="6XX XXX XXX" autocomplete="tel">
                  </div>
                  <div class="form-group">
                    <label for="projectRegion">Région du projet *</label>
                    <select id="projectRegion" required>
                      ${REGION_NAMES.map(r => `<option ${r === ((geoState && geoState.region) || 'Centre') ? 'selected' : ''}>${r}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div class="form-grid">
                  <div class="form-group">
                    <label for="projectAmount">Montant souhaité (FCFA) *</label>
                    <input type="number" id="projectAmount" placeholder="Ex. 2500000" min="50000" step="50000" required>
                  </div>
                  <div class="form-group">
                    <label for="projectType">Type de projet</label>
                    <select id="projectType">
                      <option>Production végétale</option>
                      <option>Élevage / aviculture</option>
                      <option>Transformation</option>
                      <option>Matériel &amp; mécanisation</option>
                      <option>Irrigation</option>
                      <option>Stockage / logistique</option>
                    </select>
                  </div>
                </div>
                <div class="form-group">
                  <label for="projectDesc">Description du projet *</label>
                  <textarea id="projectDesc" rows="5" placeholder="Culture, surface, expérience, débouchés, garanties, calendrier de remboursement…" required></textarea>
                  <p class="hint">20 caractères minimum. Plus votre description est précise, plus l’étude est rapide.</p>
                </div>
                <div class="form-group">
                  <label>Pièce jointe</label>
                  <label class="upload-zone" id="uploadZone" for="projectFile">
                    <i class="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i>
                    <strong>Ajouter un document</strong>
                    <span>Business plan, titre foncier, devis… (PDF, JPG ou PNG · 5 Mo max.)</span>
                    <input type="file" id="projectFile" accept=".pdf,.jpg,.jpeg,.png" onchange="APP.onProjectFile(this)">
                  </label>
                  <div id="uploadFile"></div>
                </div>
                <button type="submit" class="btn btn-primary btn-block">${icon('fa-paper-plane')} Soumettre mon projet</button>
                <p class="form-note" style="margin-top:10px">${icon('fa-lock')} Données confidentielles, utilisées uniquement pour l’étude de votre dossier.</p>
              </form>
            </div>

            <div id="projectSuccess" hidden></div>
          </div>

          <aside class="finance-side">
            <div class="finance-note">
              <strong>${icon('fa-list-check')} Pièces qui accélèrent l’étude</strong>
              <ul>
                <li>${icon('fa-check')}<span>Pièce d’identité du porteur</span></li>
                <li>${icon('fa-check')}<span>Justificatif d’exploitation ou titre foncier</span></li>
                <li>${icon('fa-check')}<span>Devis matériel ou semences</span></li>
                <li>${icon('fa-check')}<span>Plan d’affaires simplifié</span></li>
              </ul>
            </div>
            <div class="finance-note" style="background:var(--success-bg);border-color:var(--brand-200)">
              <strong>${icon('fa-clock')} Et ensuite ?</strong>
              <p style="margin-top:6px">Votre dossier est enregistré et transmis à notre comité. Vous recevez un email de confirmation immédiatement, puis une réponse sous 48 h ouvrées.</p>
            </div>
            <div class="panel" style="padding:0;overflow:hidden">
              <img src="${IMG.tractor}" alt="Tracteur labourant un champ avec des villageois" loading="lazy" decoding="async" style="width:100%;aspect-ratio:16/10;object-fit:cover">
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section section--alt" id="myProjectsSection" hidden>
      <div class="container">
        <div class="section-head section-head--split">
          <div>
            <span class="eyebrow">Suivi</span>
            <h2>Mes projets soumis</h2>
            <p>Retrouvez ici les dossiers envoyés depuis cet appareil.</p>
          </div>
        </div>
        <div id="myProjectsList" style="display:grid;gap:10px"></div>
      </div>
    </section>

    <section class="section section--alt" style="background:var(--surface)">
      <div class="container">
        <div class="section-head section-head--split">
          <div>
            <span class="eyebrow">Opportunités</span>
            <h2>Projets récents à financer</h2>
            <p>Des dossiers audités, portés par des producteurs et coopératives identifiés.</p>
          </div>
        </div>
        <div class="product-grid product-grid--3">
          ${projects.map((p, i) => `
            <article class="product-card reveal" data-delay="${i % 3}">
              <div class="product-media ${p.img ? '' : 'product-media--icon'}">
                ${photo(p, p.title)}
                <div class="product-badges"><span class="badge badge--info">${p.tag}</span></div>
              </div>
              <div class="product-body">
                <h3 class="product-title">${p.title}</h3>
                <p class="form-note">${p.desc}</p>
                <div class="product-meta"><span>${icon('fa-location-dot')} ${p.region}</span><span>${icon('fa-user-tie')} ${p.owner}</span></div>
                <div class="stat-row" style="grid-template-columns:1fr 1fr;gap:8px;margin-top:4px">
                  <div class="mini-stat" style="padding:10px"><strong style="font-size:1rem">${money(p.budget)}</strong><span>Budget</span></div>
                  <div class="mini-stat" style="padding:10px"><strong style="font-size:1rem">${p.roi}</strong><span>Rentabilité</span></div>
                </div>
                <div class="product-actions">
                  <button type="button" class="btn btn-primary" onclick="APP.invest(${p.id})">${icon('fa-hand-holding-dollar')} Investir</button>
                </div>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>`;
  initReveal();
  setActiveNav('finance');
  pendingProjectFile = null;
  const form = document.getElementById('projectForm');
  if (form) form.addEventListener('submit', submitProject);
  renderMyProjects();
}

/* -------------------------------------------------------------------------- */
/*  Financement : stockage local, upload et suivi                             */
/* -------------------------------------------------------------------------- */
const PROJECT_KEY = 'agrilink_finance_projects';
const MAX_FILE_MB = 5;

function getSubmittedProjects() { return store.get(PROJECT_KEY, []); }

function onProjectFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const allowed = ['application/pdf', 'image/jpeg', 'image/png'];
  const sizeMb = file.size / (1024 * 1024);
  if (file.size === 0) {
    toast('Le fichier sélectionné est vide.', 'error');
    input.value = '';
    return;
  }
  if (!allowed.includes(file.type)) {
    toast('Format non accepté : utilisez un PDF, un JPG ou un PNG.', 'error');
    input.value = '';
    return;
  }
  if (sizeMb > MAX_FILE_MB) {
    toast(`Fichier trop lourd (${sizeMb.toFixed(1)} Mo). Maximum ${MAX_FILE_MB} Mo.`, 'error');
    input.value = '';
    return;
  }
  pendingProjectFile = { name: file.name, size: file.size, type: file.type };
  const box = document.getElementById('uploadFile');
  if (box) {
    box.innerHTML = `
      <div class="upload-file">
        ${icon('fa-file-lines')}
        <div><strong>${esc(file.name)}</strong><br><span class="form-note">${(file.size / 1024).toFixed(0)} Ko</span></div>
        <button type="button" aria-label="Retirer le fichier" onclick="APP.clearProjectFile()">${icon('fa-xmark')}</button>
      </div>`;
  }
  toast('Document ajouté au dossier.');
}

function clearProjectFile() {
  pendingProjectFile = null;
  const input = document.getElementById('projectFile');
  if (input) input.value = '';
  const box = document.getElementById('uploadFile');
  if (box) box.innerHTML = '';
}

function submitProject(e) {
  e.preventDefault();
  const name = (document.getElementById('projectName').value || '').trim();
  const email = (document.getElementById('projectEmail').value || '').trim();
  const phone = (document.getElementById('projectPhone').value || '').trim();
  const region = document.getElementById('projectRegion').value;
  const amount = Number(document.getElementById('projectAmount').value || 0);
  const type = document.getElementById('projectType').value;
  const desc = (document.getElementById('projectDesc').value || '').trim();

  if (name.length < 2) { toast('Indiquez le nom du porteur de projet.', 'error'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { toast('Adresse email invalide : elle servira à vous répondre.', 'error'); return; }
  if (!REGION_NAMES.includes(region)) { toast('Sélectionnez une région valide.', 'error'); return; }
  if (!amount || amount < 50000) { toast('Le montant souhaité doit être d’au moins 50 000 FCFA.', 'error'); return; }
  if (desc.length < 20) { toast('Décrivez votre projet en 20 caractères minimum.', 'error'); return; }

  const now = new Date();
  const ref = 'AGL-FIN-' + String(now.getFullYear()).slice(-2) + '-' + String(1000 + getSubmittedProjects().length + 1).padStart(3, '0');
  const project = {
    id: 'p' + Date.now(),
    ref,
    name, email, phone, region,
    amount,
    type,
    desc,
    fileName: pendingProjectFile ? pendingProjectFile.name : '',
    fileSize: pendingProjectFile ? pendingProjectFile.size : 0,
    fileType: pendingProjectFile ? pendingProjectFile.type : '',
    status: 'En cours d’examen',
    createdAt: now.toISOString()
  };

  const list = getSubmittedProjects();
  list.unshift(project);
  store.set(PROJECT_KEY, list.slice(0, 30));

  const wrap = document.getElementById('projectFormWrap');
  const success = document.getElementById('projectSuccess');
  if (wrap) wrap.hidden = true;
  if (success) {
    success.hidden = false;
    success.innerHTML = `
      <div class="form-success" role="status">
        <span class="success-icon">${icon('fa-circle-check')}</span>
        <h3>Votre projet a bien été soumis à notre équipe.</h3>
        <p>Vous serez contacté par email à <strong>${esc(email)}</strong> sous 48 h ouvrées. Conservez cette référence pour tout suivi.</p>
        <span class="success-ref">${ref}</span>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px">
          <button type="button" class="btn btn-primary" onclick="APP.newProject()">Soumettre un autre projet</button>
          <a class="btn btn-ghost" href="#/marketplace" data-tab="marketplace">Retour au marché</a>
        </div>
      </div>`;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  pendingProjectFile = null;
  toast(`Dossier ${ref} enregistré. Confirmation envoyée à ${email}.`);
  renderMyProjects();
}

function newProject() {
  const wrap = document.getElementById('projectFormWrap');
  const success = document.getElementById('projectSuccess');
  const form = document.getElementById('projectForm');
  if (form) form.reset();
  clearProjectFile();
  if (success) { success.hidden = true; success.innerHTML = ''; }
  if (wrap) wrap.hidden = false;
  const first = document.getElementById('projectName');
  if (first) first.focus();
}

function renderMyProjects() {
  const section = document.getElementById('myProjectsSection');
  const list = document.getElementById('myProjectsList');
  if (!section || !list) return;
  const items = getSubmittedProjects();
  section.hidden = items.length === 0;
  if (!items.length) return;
  list.innerHTML = items.map(p => `
    <div class="project-item">
      <div>
        <h4>${esc(p.name)} · ${esc(p.type)}</h4>
        <p>${esc(p.region)} · ${money(p.amount)} · déposé le ${new Date(p.createdAt).toLocaleDateString('fr-FR')}</p>
        <div class="project-meta">
          <span>${icon('fa-hashtag')} ${esc(p.ref)}</span>
          <span>${icon('fa-envelope')} ${esc(p.email)}</span>
          ${p.fileName ? `<span>${icon('fa-paperclip')} ${esc(p.fileName)}</span>` : ''}
        </div>
      </div>
      <div style="display:grid;gap:6px;justify-items:end">
        <span class="badge badge--info">${esc(p.status)}</span>
        <button type="button" onclick="APP.deleteProject('${p.id}')">${icon('fa-trash-can')} Retirer</button>
      </div>
    </div>`).join('');
}

function deleteProject(id) {
  const list = getSubmittedProjects().filter(p => p.id !== id);
  store.set(PROJECT_KEY, list);
  renderMyProjects();
  toast('Projet retiré de votre liste.', 'info');
}

function invest(id) {
  const p = projects.find(x => x.id === Number(id));
  if (!p) return;
  whatsapp(`Bonjour AGRILINK, je souhaite investir dans le projet « ${p.title} » (${money(p.budget)}, ${p.region}). Merci de m’envoyer le dossier complet.`);
}

/* -------------------------------------------------------------------------- */
/* 10. Logistique                                                             */
/* -------------------------------------------------------------------------- */
function renderLogistic() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Logistique & transport agricole',
      subtitle: 'Collecte en ferme, livraison urbaine et transport vers les ports. Suivez chaque expédition en temps réel.',
      image: IMG.pickup, crumb: 'Logistique', eyebrow: 'Chaîne d’approvisionnement'
    })}
    <section class="section section--tight">
      <div class="container">
        <div class="panel">
          <div class="panel-head">
            <div><h3>Suivre une expédition</h3><p>Entrez votre numéro de commande (ex. AGL-2026-0412).</p></div>
            <span class="badge badge--ok">${icon('fa-satellite-dish')} Suivi temps réel</span>
          </div>
          <div class="form-grid" style="align-items:end">
            <div class="form-group" style="margin:0">
              <label for="trackingNumber">Numéro de commande</label>
              <input type="text" id="trackingNumber" placeholder="AGL-2026-____" autocomplete="off">
            </div>
            <div class="form-group" style="margin:0">
              <label for="trackingPhone">Téléphone associé</label>
              <input type="tel" id="trackingPhone" placeholder="6XX XXX XXX">
            </div>
            <button type="button" class="btn btn-primary" onclick="APP.trackOrder()">${icon('fa-magnifying-glass-location')} Suivre</button>
          </div>
          <div id="trackingResult" style="margin-top:18px"></div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Capacités</span>
          <h2>Trois formats, une seule promesse</h2>
          <p>Des transporteurs partenaires évalués après chaque course, avec un devis connu avant le chargement.</p>
        </div>
        <div class="feature-grid">
          <article class="feature-card reveal">
            <img src="${IMG.moto}" alt="Motos chargées de bananes sur une piste rurale" loading="lazy" decoding="async">
            <div class="feature-body">
              <span class="feature-tag">${icon('fa-motorcycle')} 50 – 150 kg</span>
              <h3>Moto cargo</h3>
              <p>Accès aux pistes et aux marchés de quartier. Idéal pour les produits très périssables et les petites séries.</p>
              <span class="feature-link">Délai moyen : 3 h ${icon('fa-clock')}</span>
            </div>
          </article>
          <article class="feature-card reveal" data-delay="1">
            <img src="${IMG.loading}" alt="Chargement de bananes plantain sur un porte-bagages" loading="lazy" decoding="async">
            <div class="feature-body">
              <span class="feature-tag">${icon('fa-truck-pickup')} 500 kg – 1,5 t</span>
              <h3>Pickup &amp; fourgon</h3>
              <p>Collecte groupée entre plusieurs producteurs d’une même localité pour diviser le coût du trajet.</p>
              <span class="feature-link">Délai moyen : 12 h ${icon('fa-clock')}</span>
            </div>
          </article>
          <article class="feature-card reveal" data-delay="2">
            <img src="${IMG.truck}" alt="Semi-remorque de transport de fruits et légumes" loading="lazy" decoding="async">
            <div class="feature-body">
              <span class="feature-tag">${icon('fa-truck-moving')} 5 – 30 t</span>
              <h3>Camion &amp; export</h3>
              <p>Groupage vers Douala et Kribi, containers réfrigérés et dossier export complet (phytosanitaire, origine).</p>
              <span class="feature-link">Délai moyen : 24 h ${icon('fa-clock')}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container split">
        <div class="split-copy">
          <span class="eyebrow">Partenaires transporteurs</span>
          <h2>Faites transporter votre récolte</h2>
          <p>Décrivez votre chargement : nous sélectionnons le transporteur disponible le plus proche et vous transmettons un devis ferme.</p>
          <ul class="checklist">
            <li>${icon('fa-check')}<span>Devis sous 2 h en journée, 24 h/24 par WhatsApp.</span></li>
            <li>${icon('fa-check')}<span>Assurance marchandise incluse jusqu’à 500 000 FCFA.</span></li>
            <li>${icon('fa-check')}<span>Paiement après livraison confirmée par l’acheteur.</span></li>
          </ul>
          <div class="split-actions">
            <button type="button" class="btn btn-primary" onclick="APP.requestTransport()">${icon('fa-truck-fast')} Demander un transport</button>
            <a class="btn btn-ghost" href="#/support" data-tab="support">${icon('fa-headset')} Contacter le support</a>
          </div>
        </div>
        <div class="split-media">
          <div class="split-img"><img src="${IMG.loading}" alt="Chargement de produits agricoles pour le transport" loading="lazy" decoding="async"></div>
        </div>
      </div>
    </section>`;
  initReveal();
  setActiveNav('logistic');
}

function trackOrder() {
  const num = (document.getElementById('trackingNumber').value || '').trim().toUpperCase();
  const phone = (document.getElementById('trackingPhone').value || '').trim();
  const box = document.getElementById('trackingResult');
  if (!box) return;
  if (!num) { toast('Saisissez un numéro de commande.', 'error'); return; }

  const steps = [
    { label: 'Commande confirmée', desc: 'Paiement reçu · 12 mai, 08:14', done: true },
    { label: 'Collecte en ferme', desc: 'Chargement à Bafoussam · 12 mai, 16:40', done: true },
    { label: 'En transit', desc: 'Arrivée au hub de Douala prévue aujourd’hui', done: true, current: true },
    { label: 'Livraison', desc: 'Prévue demain avant 18 h', done: false }
  ];
  box.innerHTML = `
    <div class="panel" style="background:var(--surface-2);border-color:var(--brand-200)">
      <div class="panel-head" style="margin-bottom:12px">
        <div><h4 style="font-size:.95rem">Colis ${esc(num)}</h4><p class="form-note">${phone ? `Téléphone : ${esc(phone)} · ` : ''}3 articles · 18 kg</p></div>
        <span class="badge badge--info">${icon('fa-truck-fast')} En transit</span>
      </div>
      <div class="steps">
        ${steps.map(s => `
          <div class="step">
            <span class="step-num" style="${s.done ? 'background:var(--success-bg);color:var(--success);border-color:var(--brand-200)' : 'opacity:.55'}">${s.done ? icon('fa-check') : icon('fa-ellipsis')}</span>
            <div><h3 style="font-size:.92rem;color:${s.current ? 'var(--brand-700)' : 'var(--ink)'}">${s.label}</h3><p>${s.desc}</p></div>
          </div>`).join('')}
      </div>
      <p class="form-note" style="margin-top:12px">${icon('fa-circle-info')} Ce suivi est une démonstration. En production, les statuts proviennent du prestataire logistique.</p>
    </div>`;
  toast('Suivi chargé.', 'info');
}

function requestTransport() {
  whatsapp('Bonjour AGRILINK, je souhaite un transport agricole.\nProduit : \nQuantité / poids : \nVille de départ : \nDestination : \nDate souhaitée : ');
}

/* -------------------------------------------------------------------------- */
/* 11. Support                                                                */
/* -------------------------------------------------------------------------- */
function renderSupport() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Aide & support',
      subtitle: 'Une équipe locale, joignable par téléphone et WhatsApp 7 jours sur 7. Réponse moyenne : 12 minutes.',
      image: IMG.vendor, crumb: 'Aide', eyebrow: 'Support'
    })}
    <section class="section section--tight">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-card">${icon('fa-phone')}<strong>Cameroun</strong><a href="tel:+237671355725">${CFG.phoneLabel}</a><span>Lun–Sam · 8 h – 18 h</span></div>
          <div class="contact-card">${icon('fa-globe')}<strong>International</strong><a href="tel:+491772657242">${CFG.phoneIntl}</a><span>Lun–Ven · 9 h – 17 h</span></div>
          <div class="contact-card">${icon('fa-brands fa-whatsapp')}<strong>WhatsApp</strong><a href="https://wa.me/${CFG.phone}" target="_blank" rel="noopener">Écrire maintenant</a><span>Réponse ~12 min</span></div>
          <div class="contact-card">${icon('fa-envelope')}<strong>E-mail</strong><a href="mailto:${CFG.email}">${CFG.email}</a><span>Réponse sous 24 h</span></div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="container split" style="align-items:start">
        <div>
          <div class="section-head" style="margin-bottom:20px">
            <span class="eyebrow">Questions fréquentes</span>
            <h2>On répond avant que vous ne demandiez</h2>
          </div>
          <div class="faq">
            <details class="faq-item" open>
              <summary>Comment devenir vendeur sur AGRILINK ? ${icon('fa-plus')}</summary>
              <p>Créez votre compte, renseignez votre exploitation et envoyez une pièce d’identité. La vérification prend moins de 24 h. Un conseiller vous aide ensuite à photographier et décrire vos produits. <a href="#" onclick="APP.openVendorForm(); return false;">Remplir le formulaire vendeur</a>.</p>
            </details>
            <details class="faq-item">
              <summary>Quels moyens de paiement acceptez-vous ? ${icon('fa-plus')}</summary>
              <p>MTN Mobile Money, Orange Money, carte bancaire (Visa/Mastercard) et paiement à la livraison (+${money(CFG.deliveryFee)}). Les fonds vendeurs sont libérés sous 48 h après confirmation de réception.</p>
            </details>
            <details class="faq-item">
              <summary>Que se passe-t-il si le produit livré n’est pas conforme ? ${icon('fa-plus')}</summary>
              <p>Signalez-le dans les 24 h via WhatsApp avec des photos. Nous ouvrons un litige traité en 72 h ouvrées : remplacement, avoir ou remboursement intégral selon le constat.</p>
            </details>
            <details class="faq-item">
              <summary>Livrez-vous en dehors de Douala et Yaoundé ? ${icon('fa-plus')}</summary>
              <p>Oui. Nous livrons dans les 10 régions du Cameroun par groupage : 24 à 48 h pour Douala, Yaoundé et Bafoussam, 48 à 72 h pour les autres chefs-lieux. Le délai exact est confirmé avant la commande.</p>
            </details>
            <details class="faq-item">
              <summary>Puis-je commander en gros pour un restaurant ? ${icon('fa-plus')}</summary>
              <p>Bien sûr : la page <a href="#/bulk" data-tab="bulk">Achats groupés</a> calcule un devis dégressif dès 100 kg et un commercial vous rappelle sous 24 h.</p>
            </details>
            <details class="faq-item">
              <summary>Comment suivre ma commande ? ${icon('fa-plus')}</summary>
              <p>Rendez-vous sur <a href="#/logistic" data-tab="logistic">Logistique</a> et saisissez votre numéro de commande (format AGL-2026-XXXX). Vous recevez aussi un SMS à chaque changement de statut.</p>
            </details>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><div><h3>Écrire au support</h3><p>Nous répondons sous 24 h ouvrées.</p></div></div>
          <form id="supportForm" novalidate>
            <div class="form-group">
              <label for="supportName">Votre nom</label>
              <input type="text" id="supportName" placeholder="Nom et prénom" required autocomplete="name">
            </div>
            <div class="form-group">
              <label for="supportEmail">Votre e-mail ou téléphone</label>
              <input type="text" id="supportEmail" placeholder="votre@email.com ou 6XX XXX XXX" required>
            </div>
            <div class="form-group">
              <label for="supportMsg">Décrivez votre demande</label>
              <textarea id="supportMsg" rows="5" placeholder="Plus de détails nous aident à répondre plus vite…" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">${icon('fa-paper-plane')} Envoyer le message</button>
            <button type="button" class="btn btn-whatsapp btn-block" style="margin-top:10px" onclick="APP.supportWhatsApp()">${icon('fa-brands fa-whatsapp')} Discuter sur WhatsApp</button>
          </form>
        </div>
      </div>
    </section>`;
  initReveal();
  setActiveNav('support');
  const form = document.getElementById('supportForm');
  if (form) form.addEventListener('submit', sendSupport);
}

function sendSupport(e) {
  e.preventDefault();
  const name = (document.getElementById('supportName').value || '').trim();
  const contact = (document.getElementById('supportEmail').value || '').trim();
  const msg = (document.getElementById('supportMsg').value || '').trim();
  if (!name || !contact || !msg) { toast('Merci de remplir les trois champs.', 'error'); return; }
  whatsapp(`📧 SUPPORT AGRILINK\nNom : ${name}\nContact : ${contact}\nMessage : ${msg}`);
  toast('Message transmis ! Nous revenons vers vous très vite.');
  e.target.reset();
}

/* -------------------------------------------------------------------------- */
/* 12. Panier                                                                 */
/* -------------------------------------------------------------------------- */
function cartCount() { return cart.reduce((sum, item) => sum + item.qty, 0); }
function cartTotal() { return cart.reduce((sum, item) => { const p = findProduct(item.id); return sum + (p ? p.price * item.qty : 0); }, 0); }

function updateCartUI() {
  store.set('agrilink_cart', cart);
  document.querySelectorAll('#cartCount').forEach(el => { el.textContent = cartCount(); });
}

function addToCart(id) {
  const p = findProduct(id);
  if (!p) return;
  const existing = cart.find(item => item.id === p.id);
  if (existing) existing.qty += 1;
  else cart.push({ id: p.id, qty: 1 });
  updateCartUI();
  toast(`${p.name} ajouté au panier.`);
  if (location.hash.includes('cart')) renderCart();
}

function setQty(id, qty) {
  const item = cart.find(i => i.id === Number(id));
  if (!item) return;
  if (qty <= 0) cart = cart.filter(i => i.id !== Number(id));
  else item.qty = qty;
  updateCartUI();
  if (location.hash.includes('cart')) renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));
  updateCartUI();
  renderCart();
  toast('Produit retiré du panier.', 'info');
}

function renderCart() {
  if (!cart.length) {
    document.getElementById('mainContent').innerHTML = `
      ${pageHero({ title: 'Mon panier', subtitle: 'Vos produits sélectionnés, prêts à être livrés.', image: IMG.basket, crumb: 'Panier' })}
      <section class="section">
        <div class="container">
          <div class="panel empty">
            ${icon('fa-basket-shopping')}
            <h3>Votre panier est vide</h3>
            <p>Parcourez le catalogue et ajoutez vos premiers produits.</p>
            <a class="btn btn-primary" href="#/marketplace" data-tab="marketplace">${icon('fa-store')} Explorer le marché</a>
          </div>
        </div>
      </section>`;
    setActiveNav('cart');
    return;
  }

  const subtotal = cartTotal();
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({ title: 'Mon panier', subtitle: `${cartCount()} article${cartCount() > 1 ? 's' : ''} · livraison calculée à l’étape suivante.`, image: IMG.basket, crumb: 'Panier' })}
    <section class="section section--tight">
      <div class="container cart-layout">
        <div class="panel">
          <div class="panel-head"><div><h3>Articles</h3><p>Modifiez les quantités avant validation.</p></div>
            <a class="section-link" href="#/marketplace" data-tab="marketplace">Continuer mes achats ${icon('fa-arrow-right')}</a></div>
          <div class="cart-list">
            ${cart.map(item => {
              const p = findProduct(item.id);
              if (!p) return '';
              return `
              <div class="cart-item">
                <div class="cart-media">${p.img ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy">` : icon(p.icon, '')}</div>
                <div>
                  <div class="cart-name">${p.name}</div>
                  <div class="cart-unit">${money(p.price)} / ${p.unit} · ${p.seller} (${p.region})</div>
                  <div class="qty">
                    <button type="button" onclick="APP.setQty(${p.id}, ${item.qty - 1})" aria-label="Diminuer la quantité">${icon('fa-minus')}</button>
                    <span aria-live="polite">${item.qty}</span>
                    <button type="button" onclick="APP.setQty(${p.id}, ${item.qty + 1})" aria-label="Augmenter la quantité">${icon('fa-plus')}</button>
                  </div>
                </div>
                <div class="cart-side">
                  <strong>${money(p.price * item.qty)}</strong>
                  <button type="button" class="cart-remove" onclick="APP.removeFromCart(${p.id})">${icon('fa-trash-can')} Retirer</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>

        <aside class="panel summary" aria-label="Récapitulatif de commande">
          <h3>Récapitulatif</h3>
          <div class="summary-row"><span>Sous-total</span><span>${money(subtotal)}</span></div>
          <div class="summary-row"><span>Livraison</span><span id="deliveryFee">À définir</span></div>
          <div class="summary-row"><span>Commission plateforme</span><span>Incluse</span></div>
          <div class="summary-row summary-row--total"><span>Total</span><span id="cartTotal">${money(subtotal)}</span></div>

          <div class="form-group">
            <label for="paymentMethod">Mode de paiement</label>
            <select id="paymentMethod" onchange="APP.recalcCart()">
              <option value="momo">MTN Mobile Money</option>
              <option value="orange">Orange Money</option>
              <option value="delivery">Paiement à la livraison (+${money(CFG.deliveryFee)})</option>
            </select>
          </div>
          <div class="form-group">
            <label for="phoneNumber">Numéro de téléphone</label>
            <input type="tel" id="phoneNumber" placeholder="6XX XXX XXX" autocomplete="tel" required>
          </div>
          <div class="form-group">
            <label for="address">Adresse de livraison</label>
            <input type="text" id="address" placeholder="Ville, quartier, point de repère" autocomplete="street-address" required>
          </div>
          <button type="button" class="btn btn-primary btn-block" onclick="APP.checkout()">${icon('fa-lock')} Valider la commande</button>
          <button type="button" class="btn btn-whatsapp btn-block" onclick="APP.cartWhatsApp()">${icon('fa-brands fa-whatsapp')} Commander via WhatsApp</button>
          <p class="form-note">${icon('fa-shield-halved')} Paiement protégé. Les fonds vendeurs ne sont libérés qu’après réception confirmée.</p>
        </aside>
      </div>
    </section>`;
  initReveal();
  setActiveNav('cart');
  recalcCart();
}

function recalcCart() {
  const method = document.getElementById('paymentMethod');
  const feeEl = document.getElementById('deliveryFee');
  const totalEl = document.getElementById('cartTotal');
  if (!method || !feeEl || !totalEl) return;
  const subtotal = cartTotal();
  const fee = deliveryFeeFor(subtotal);
  feeEl.textContent = fee ? money(fee) : 'Offerte';
  totalEl.textContent = money(subtotal + fee);
}

function checkout() {
  const phone = (document.getElementById('phoneNumber').value || '').replace(/\D/g, '');
  const address = (document.getElementById('address').value || '').trim();
  const method = document.getElementById('paymentMethod').value;
  if (phone.length < 9) { toast('Numéro invalide : entrez 9 chiffres (6XX XXX XXX).', 'error'); return; }
  if (!address) { toast('Indiquez une adresse de livraison.', 'error'); return; }
  if (!cart.length) { toast('Votre panier est vide.', 'error'); return; }

  const subtotal = cartTotal();
  const fee = deliveryFeeFor(subtotal);
  const total = subtotal + fee;
  const orderId = 'AGL-2026-' + String(Date.now()).slice(-4);
  const label = method === 'delivery' ? 'Paiement à la livraison' : method === 'orange' ? 'Orange Money' : 'MTN Mobile Money';
  const lines = cart.map(i => { const p = findProduct(i.id); return `• ${p.name} × ${i.qty} = ${money(p.price * i.qty)}`; }).join('\n');

  whatsapp(`🛒 NOUVELLE COMMANDE ${orderId}\n${lines}\nSous-total : ${money(subtotal)}\nLivraison : ${fee ? money(fee) : 'offerte'}\nTotal : ${money(total)} (${label})\nTéléphone : ${phone}\nAdresse : ${address}`);
  toast(`Commande ${orderId} enregistrée ! Confirmation par SMS au ${phone}.`);
  toast(`${label} · ${money(total)} — livraison prévue sous 24 à 72 h selon votre région.`, 'info');
  cart = [];
  updateCartUI();
  setTimeout(() => loadModule('marketplace'), 2200);
}

function cartWhatsApp() {
  const total = cartTotal();
  const lines = cart.map(i => { const p = findProduct(i.id); return `• ${p.name} × ${i.qty}`; }).join('\n');
  whatsapp(`Bonjour AGRILINK, je souhaite finaliser ma commande :\n${lines}\nTotal produits : ${money(total)}\nMerci de me confirmer la livraison.`);
}

/* -------------------------------------------------------------------------- */
/* 13. Comparateur de prix                                                    */
/* -------------------------------------------------------------------------- */
function renderComparator() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Comparateur de prix par région',
      subtitle: 'Un même produit ne vaut pas le même prix partout. Comparez avant de vendre ou d’acheter.',
      image: IMG.marketStall, crumb: 'Comparateur', eyebrow: 'Intelligence marché'
    })}
    <section class="section section--tight">
      <div class="container">
        <div class="toolbar">
          <div class="search-field" style="flex:1 1 280px">
            ${icon('fa-seedling')}
            <label class="sr-only" for="compareProduct">Produit à comparer</label>
            <select id="compareProduct" style="padding-left:40px">
              ${products.map(p => `<option value="${p.id}">${p.name} — ${p.region} (${money(p.price)})</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn btn-primary" onclick="APP.compare()">${icon('fa-chart-simple')} Comparer</button>
          <button type="button" class="btn btn-ghost" onclick="APP.openAlerts()">${icon('fa-bell')} Créer une alerte</button>
        </div>
        <div id="compareResults"></div>
      </div>
    </section>`;
  initReveal();
  setActiveNav('comparator');
  compare();
}

function compare() {
  const sel = document.getElementById('compareProduct');
  const box = document.getElementById('compareResults');
  if (!sel || !box) return;
  const p = findProduct(sel.value);
  if (!p) return;

  const rows = p.markets.slice().sort((a, b) => a.price - b.price);
  const best = rows[0];
  const worst = rows[rows.length - 1];
  const spread = worst.price - best.price;
  const spreadPct = Math.round((spread / worst.price) * 100);

  box.innerHTML = `
    <div class="compare-layout">
      <div class="panel">
        <div class="panel-head">
          <div><h3>${p.name}</h3><p>Prix relevés cette semaine · ${p.markets.length} marchés</p></div>
          <span class="badge badge--ok">${icon('fa-arrow-trend-down')} Écart ${spreadPct} %</span>
        </div>
        <div class="chart-wrap"><canvas id="compareChart" aria-label="Graphique des prix par région" role="img"></canvas></div>
        <p class="legend-note">${icon('fa-circle-info')} Données indicatives issues des relevés de nos agents régionaux.</p>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Détail par région</h3></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Région</th><th>Prix</th><th>Écart</th></tr></thead>
            <tbody>
              ${rows.map(r => `
                <tr class="${r.region === best.region ? 'is-best' : ''}">
                  <td>${icon('fa-location-dot')} ${r.region}${r.region === best.region ? ' · meilleur prix' : ''}</td>
                  <td><strong>${money(r.price)}</strong></td>
                  <td>${r.price === best.price ? '—' : '+' + money(r.price - best.price)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="stat-row" style="margin-top:16px">
          <div class="mini-stat"><strong>${money(best.price)}</strong><span>Meilleur prix · ${best.region}</span></div>
          <div class="mini-stat"><strong>${money(spread)}</strong><span>Économie potentielle / ${p.unit}</span></div>
        </div>
        <div class="split-actions" style="margin-top:16px">
          <button type="button" class="btn btn-primary" onclick="APP.addToCart(${p.id})">${icon('fa-basket-shopping')} Acheter au meilleur prix</button>
          <button type="button" class="btn btn-outline" onclick="APP.alertFromProduct(${p.id})">${icon('fa-bell')} M’alerter</button>
        </div>
      </div>
    </div>`;

  if (typeof Chart === 'undefined') return;
  const canvas = document.getElementById('compareChart');
  if (!canvas) return;
  if (compareChart) compareChart.destroy();
  const styles = getComputedStyle(document.documentElement);
  const brand = styles.getPropertyValue('--brand-500').trim() || '#218a63';
  const gold = styles.getPropertyValue('--gold-500').trim() || '#e9a83e';
  const line = styles.getPropertyValue('--line').trim() || '#dbe8e1';
  const ink = styles.getPropertyValue('--ink').trim() || '#10251c';

  compareChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: rows.map(r => r.region),
      datasets: [{
        label: `Prix (${CFG.currency})`,
        data: rows.map(r => r.price),
        backgroundColor: rows.map(r => r.region === best.region ? brand : gold),
        borderRadius: 8,
        maxBarThickness: 46
      }]
    },
    options: {
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => money(ctx.parsed.y) } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: ink, font: { family: 'Inter', size: 11 } } },
        y: {
          beginAtZero: true,
          grid: { color: line },
          ticks: { color: ink, font: { family: 'Inter', size: 11 }, callback: v => Number(v).toLocaleString('fr-FR') }
        }
      }
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 14. Alertes prix                                                           */
/* -------------------------------------------------------------------------- */
function renderPriceAlerts() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Alertes prix',
      subtitle: 'Choisissez un produit et un prix cible : nous vous prévenons dès que le marché passe sous votre seuil.',
      image: IMG.grains, crumb: 'Alertes prix', eyebrow: 'Notifications'
    })}
    <section class="section section--tight">
      <div class="container split" style="align-items:start">
        <div class="panel">
          <div class="panel-head"><div><h3>Créer une alerte</h3><p>Aucune limite de nombre d’alertes.</p></div></div>
          <form id="alertForm" novalidate>
            <div class="form-group">
              <label for="alertProduct">Produit suivi</label>
              <select id="alertProduct">
                ${products.map(p => `<option value="${p.id}">${p.name} — actuellement ${money(p.price)}</option>`).join('')}
              </select>
            </div>
            <div class="form-grid">
              <div class="form-group">
                <label for="targetPrice">Prix cible (FCFA)</label>
                <input type="number" id="targetPrice" placeholder="Ex. 1000" min="100" step="50" required>
              </div>
              <div class="form-group">
                <label for="alertContact">E-mail ou téléphone</label>
                <input type="text" id="alertContact" placeholder="votre@email.com ou 6XX XXX XXX" required>
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-block">${icon('fa-bell')} Créer l’alerte</button>
            <p class="form-note" style="margin-top:10px">${icon('fa-circle-info')} Démonstration : les alertes sont enregistrées dans votre navigateur.</p>
          </form>
        </div>
        <div>
          <div class="panel-head" style="margin-bottom:14px"><div><h3>Mes alertes actives</h3><p id="alertCount"></p></div>
            <button type="button" class="btn btn-ghost btn-sm" onclick="APP.clearAlerts()">Tout supprimer</button>
          </div>
          <div id="activeAlerts" style="display:grid;gap:10px"></div>
        </div>
      </div>
    </section>`;
  initReveal();
  setActiveNav('alerts');
  const form = document.getElementById('alertForm');
  if (form) form.addEventListener('submit', createAlert);
  displayAlerts();
}

function createAlert(e) {
  e.preventDefault();
  const productId = Number(document.getElementById('alertProduct').value);
  const targetPrice = Number(document.getElementById('targetPrice').value);
  const contact = (document.getElementById('alertContact').value || '').trim();
  const p = findProduct(productId);
  if (!p || !targetPrice || !contact) { toast('Renseignez le prix cible et un contact.', 'error'); return; }
  if (targetPrice >= p.price) {
    toast(`Le prix cible doit être inférieur au prix actuel (${money(p.price)}).`, 'error');
    return;
  }
  priceAlerts.push({ id: Date.now(), productId, productName: p.name, targetPrice, contact });
  store.set('priceAlerts', priceAlerts);
  toast(`Alerte créée : ${p.name} sous ${money(targetPrice)}.`);
  e.target.reset();
  displayAlerts();
}

function displayAlerts() {
  const box = document.getElementById('activeAlerts');
  const count = document.getElementById('alertCount');
  if (!box) return;
  if (count) count.textContent = priceAlerts.length ? `${priceAlerts.length} alerte${priceAlerts.length > 1 ? 's' : ''} enregistrée${priceAlerts.length > 1 ? 's' : ''}` : 'Aucune alerte pour le moment';
  if (!priceAlerts.length) {
    box.innerHTML = `<div class="empty" style="background:var(--surface);border:1px dashed var(--line);border-radius:var(--radius)">${icon('fa-bell-slash')}<h3>Aucune alerte</h3><p>Créez votre première alerte pour suivre un produit.</p></div>`;
    return;
  }
  box.innerHTML = priceAlerts.map(a => {
    const p = findProduct(a.productId);
    const current = p ? p.price : a.targetPrice;
    const triggered = current <= a.targetPrice;
    return `
      <div class="alert-card ${triggered ? 'is-triggered' : ''}">
        <div class="alert-head">
          <h4>${esc(a.productName)}</h4>
          <span class="badge ${triggered ? 'badge--ok' : 'badge--muted'}">${triggered ? 'Prix atteint' : 'En veille'}</span>
        </div>
        <p>Prix actuel : <strong>${money(current)}</strong> · Cible : ${money(a.targetPrice)}</p>
        <p>${icon('fa-envelope')} ${esc(a.contact)}</p>
        <button type="button" class="btn btn-ghost btn-sm" style="justify-self:start;margin-top:4px" onclick="APP.removeAlert(${a.id})">${icon('fa-trash-can')} Supprimer</button>
      </div>`;
  }).join('');
}

function removeAlert(id) {
  priceAlerts = priceAlerts.filter(a => a.id !== Number(id));
  store.set('priceAlerts', priceAlerts);
  displayAlerts();
  toast('Alerte supprimée.', 'info');
}

function clearAlerts() {
  if (!priceAlerts.length) { toast('Aucune alerte à supprimer.', 'info'); return; }
  priceAlerts = [];
  store.set('priceAlerts', priceAlerts);
  displayAlerts();
  toast('Toutes les alertes ont été supprimées.', 'info');
}

function alertFromProduct(id) {
  const p = findProduct(id);
  loadModule('alerts');
  setTimeout(() => {
    const sel = document.getElementById('alertProduct');
    const target = document.getElementById('targetPrice');
    if (sel && p) sel.value = String(p.id);
    if (target && p) target.value = String(Math.round(p.price * 0.9));
    if (target) target.focus();
  }, 60);
}

/* -------------------------------------------------------------------------- */
/* 15. Achats groupés                                                         */
/* -------------------------------------------------------------------------- */
function renderBulkOrder() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Achats groupés & B2B',
      subtitle: 'Restaurants, supermarchés, cantines et grossistes : constituez votre commande, obtenez un devis dégressif.',
      image: IMG.grains, crumb: 'Achats groupés', eyebrow: 'Professionnels'
    })}
    <section class="section section--tight">
      <div class="container split" style="align-items:start">
        <div class="panel">
          <div class="panel-head"><div><h3>Constituer la commande</h3><p>Indiquez les quantités : le total se met à jour automatiquement.</p></div></div>
          <div id="bulkProductsList"></div>
        </div>
        <aside class="panel summary" aria-label="Récapitulatif du devis">
          <h3>Devis estimé</h3>
          <div id="bulkSummary"></div>
          <div class="form-group">
            <label for="bulkCompany">Société / organisation</label>
            <input type="text" id="bulkCompany" placeholder="Nom de l’entreprise">
          </div>
          <div class="form-group">
            <label for="bulkPhone">Téléphone</label>
            <input type="tel" id="bulkPhone" placeholder="6XX XXX XXX" required>
          </div>
          <button type="button" class="btn btn-primary btn-block" onclick="APP.submitBulk()">${icon('fa-file-invoice-dollar')} Demander un devis</button>
          <p class="form-note">${icon('fa-circle-info')} Remise automatique : −5 % dès 25 000 FCFA, −10 % dès 100 000 FCFA.</p>
        </aside>
      </div>
    </section>`;
  initReveal();
  setActiveNav('bulk');
  renderBulkRows();
}

function renderBulkRows() {
  const list = document.getElementById('bulkProductsList');
  if (!list) return;
  list.innerHTML = products.map(p => `
    <div class="bulk-row">
      <div><strong>${p.name}</strong><small>${money(p.price)} / ${p.unit} · ${p.region}</small></div>
      <div>
        <label class="sr-only" for="bulkQty_${p.id}">Quantité de ${esc(p.name)}</label>
        <input type="number" class="bulk-qty" id="bulkQty_${p.id}" min="0" step="1" value="${bulkCart[p.id] || ''}" placeholder="0"
               oninput="APP.setBulk(${p.id}, this.value)">
      </div>
      <div class="bulk-total" id="bulkTotal_${p.id}">${money((bulkCart[p.id] || 0) * p.price)}</div>
    </div>`).join('');
  updateBulkSummary();
}

function setBulk(id, value) {
  const qty = Math.max(0, parseInt(value, 10) || 0);
  if (qty > 0) bulkCart[id] = qty; else delete bulkCart[id];
  store.set('bulkCart', bulkCart);
  const p = findProduct(id);
  const cell = document.getElementById(`bulkTotal_${id}`);
  if (cell && p) cell.textContent = money(p.price * qty);
  updateBulkSummary();
}

function updateBulkSummary() {
  const box = document.getElementById('bulkSummary');
  if (!box) return;
  const entries = Object.entries(bulkCart).filter(([, qty]) => qty > 0);
  if (!entries.length) {
    box.innerHTML = `<p class="form-note">Aucun produit sélectionné pour le moment.</p>`;
    return;
  }
  let total = 0;
  const lines = entries.map(([id, qty]) => {
    const p = findProduct(id);
    if (!p) return '';
    const sub = p.price * qty;
    total += sub;
    return `<div class="summary-row"><span>${p.name} × ${qty}</span><span>${money(sub)}</span></div>`;
  }).join('');
  const discountRate = total >= 100000 ? 0.10 : total >= 25000 ? 0.05 : 0;
  const discount = Math.round(total * discountRate);
  box.innerHTML = `
    ${lines}
    <div class="summary-row" style="border-top:1px solid var(--line);padding-top:10px"><span>Sous-total</span><span>${money(total)}</span></div>
    ${discount ? `<div class="summary-row" style="color:var(--success)"><span>Remise ${Math.round(discountRate * 100)} %</span><span>− ${money(discount)}</span></div>` : ''}
    <div class="summary-row summary-row--total"><span>Total estimé</span><span>${money(total - discount)}</span></div>`;
}

function submitBulk() {
  const phone = (document.getElementById('bulkPhone').value || '').replace(/\D/g, '');
  const company = (document.getElementById('bulkCompany').value || '').trim();
  const entries = Object.entries(bulkCart).filter(([, qty]) => qty > 0);
  if (!entries.length) { toast('Ajoutez au moins un produit à votre devis.', 'error'); return; }
  if (phone.length < 9) { toast('Numéro de téléphone requis (9 chiffres).', 'error'); return; }
  const lines = entries.map(([id, qty]) => { const p = findProduct(id); return `• ${p.name} × ${qty} (${p.unit})`; }).join('\n');
  whatsapp(`📦 DEMANDE DE DEVIS GROUPÉ\nSociété : ${company || 'Non précisée'}\nTéléphone : ${phone}\n${lines}`);
  toast('Demande de devis envoyée ! Un commercial vous contacte sous 24 h.');
}

/* -------------------------------------------------------------------------- */
/* 16. Blog                                                                   */
/* -------------------------------------------------------------------------- */
function renderBlog() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Le journal agricole AGRILINK',
      subtitle: 'Conseils techniques, actualités du secteur et retours d’expérience de producteurs camerounais.',
      image: IMG.pepper, crumb: 'Blog', eyebrow: 'Magazine'
    })}
    <section class="section section--tight">
      <div class="container">
        <div class="blog-grid">
          ${blogPosts.map((post, i) => `
            <article class="post-card reveal" data-delay="${i % 3}" onclick="APP.showBlogPost(${post.id})" role="button" tabindex="0"
              onkeydown="if(event.key==='Enter'){APP.showBlogPost(${post.id})}">
              <div class="post-media">
                <img src="${post.img}" alt="${esc(post.title)}" loading="lazy" decoding="async">
                <span class="badge post-cat">${post.category}</span>
              </div>
              <div class="post-body">
                <span class="post-date">${icon('fa-regular fa-calendar')} ${post.date} · ${post.author}</span>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <span class="post-more">Lire la suite ${icon('fa-arrow-right')}</span>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>`;
  initReveal();
  setActiveNav('blog');
}

function showBlogPost(id) {
  const post = blogPosts.find(p => p.id === Number(id));
  if (!post) return;
  history.replaceState(null, '', `#/blog/${post.id}`);
  document.getElementById('mainContent').innerHTML = `
    <section class="page-hero" style="min-height:clamp(240px,32vw,380px)">
      <div class="page-hero-img"><img src="${post.img}" alt="" aria-hidden="true"></div>
      <div class="container">
        <nav class="crumbs" aria-label="Fil d'Ariane">
          <a href="#/home" data-tab="home">Accueil</a>${icon('fa-chevron-right')}<a href="#/blog" data-tab="blog">Blog</a>${icon('fa-chevron-right')}<span>${post.category}</span>
        </nav>
        <span class="eyebrow">${post.category}</span>
        <h1 style="max-width:22ch">${post.title}</h1>
        <p>${icon('fa-regular fa-user')} ${post.author} · ${icon('fa-regular fa-calendar')} ${post.date} · ${icon('fa-regular fa-clock')} 5 min de lecture</p>
      </div>
    </section>
    <section class="section section--tight">
      <div class="container">
        <div class="panel" style="max-width:760px;margin-inline:auto">
          <p style="font-size:1.05rem;color:var(--ink-soft);font-weight:500;margin-bottom:22px">${post.excerpt}</p>
          ${post.body.map(par => `<p style="margin-bottom:16px;color:var(--ink-soft)">${par}</p>`).join('')}
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:26px;padding-top:20px;border-top:1px solid var(--line-soft)">
            <a class="btn btn-ghost" href="#/blog" data-tab="blog">${icon('fa-arrow-left')} Retour au blog</a>
            <button type="button" class="btn btn-whatsapp" onclick="APP.sharePost(${post.id})">${icon('fa-brands fa-whatsapp')} Partager</button>
          </div>
        </div>
      </div>
    </section>`;
  scrollToTopSoft();
}

function sharePost(id) {
  const post = blogPosts.find(p => p.id === Number(id));
  if (post) whatsapp(`Article AGRILINK à lire : « ${post.title} » — ${post.excerpt}`);
}

/* -------------------------------------------------------------------------- */
/* 17. Forum                                                                  */
/* -------------------------------------------------------------------------- */
function renderForum() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Forum communautaire',
      subtitle: 'Posez vos questions, partagez vos réussites. Producteurs et agronomes répondent chaque jour.',
      image: IMG.tablet, crumb: 'Forum', eyebrow: 'Communauté'
    })}
    <section class="section section--tight">
      <div class="container">
        <div class="panel-head">
          <div><h3>${forumTopics.length} discussions récentes</h3><p>Nouveaux sujets visibles immédiatement.</p></div>
          <button type="button" class="btn btn-primary" onclick="APP.newTopic()">${icon('fa-plus')} Nouveau sujet</button>
        </div>
        <div id="forumTopicsList" style="display:grid;gap:12px"></div>
      </div>
    </section>`;
  renderTopics();
  setActiveNav('forum');
}

function renderTopics() {
  const box = document.getElementById('forumTopicsList');
  if (!box) return;
  box.innerHTML = forumTopics.map(t => `
    <article class="topic" onclick="APP.showForumTopic(${t.id})" role="button" tabindex="0"
      onkeydown="if(event.key==='Enter'){APP.showForumTopic(${t.id})}">
      <div style="display:flex;justify-content:space-between;gap:12px;align-items:start">
        <h3>${esc(t.title)}</h3>
        <span class="badge badge--info">${esc(t.tag)}</span>
      </div>
      <p>${esc(t.content.slice(0, 140))}${t.content.length > 140 ? '…' : ''}</p>
      <div class="topic-meta">
        <span>${icon('fa-user')} ${esc(t.author)}</span>
        <span>${icon('fa-comment')} ${t.replies} réponse${t.replies > 1 ? 's' : ''}</span>
        <span>${icon('fa-clock')} ${t.lastActivity}</span>
      </div>
    </article>`).join('');
}

function newTopic() {
  openModal(`
    <h2 id="modalTitle">Nouveau sujet</h2>
    <p class="modal-sub">Décrivez précisément votre situation : culture, région, stade de la plante.</p>
    <form id="topicForm" novalidate>
      <div class="form-group"><label for="topicTitle">Titre du sujet</label><input type="text" id="topicTitle" placeholder="Ex. Taches jaunes sur feuilles de maïs" required></div>
      <div class="form-grid">
        <div class="form-group"><label for="topicAuthor">Votre nom</label><input type="text" id="topicAuthor" placeholder="Prénom ou coopérative" required></div>
        <div class="form-group"><label for="topicTag">Catégorie</label>
          <select id="topicTag"><option>Maladies</option><option>Semences</option><option>Marchés</option><option>Logistique</option><option>Matériel</option></select>
        </div>
      </div>
      <div class="form-group"><label for="topicContent">Votre message</label><textarea id="topicContent" rows="5" placeholder="Décrivez votre problème…" required></textarea></div>
      <button type="submit" class="btn btn-primary btn-block">${icon('fa-paper-plane')} Publier</button>
    </form>`);
  document.getElementById('topicForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('topicTitle').value.trim();
    const author = document.getElementById('topicAuthor').value.trim();
    const tag = document.getElementById('topicTag').value;
    const content = document.getElementById('topicContent').value.trim();
    if (!title || !author || !content) { toast('Tous les champs sont requis.', 'error'); return; }
    forumTopics.unshift({ id: Date.now(), title, author, tag, content, replies: 0, lastActivity: new Date().toISOString().slice(0, 10), replyList: [] });
    closeModal();
    renderForum();
    toast('Sujet publié !');
  });
}

function showForumTopic(id) {
  const t = forumTopics.find(x => x.id === Number(id));
  if (!t) return;
  history.replaceState(null, '', `#/forum/${t.id}`);
  document.getElementById('mainContent').innerHTML = `
    <section class="section section--tight">
      <div class="container">
        <a class="section-link" href="#/forum" data-tab="forum">${icon('fa-arrow-left')} Retour au forum</a>
        <div class="panel" style="margin-top:18px">
          <div class="panel-head">
            <div><h2 style="font-size:1.3rem">${esc(t.title)}</h2>
              <p>${icon('fa-user')} ${esc(t.author)} · ${icon('fa-clock')} ${t.lastActivity} · ${t.replies} réponse${t.replies > 1 ? 's' : ''}</p></div>
            <span class="badge badge--info">${esc(t.tag)}</span>
          </div>
          <p style="padding:16px;background:var(--surface-2);border-radius:12px;color:var(--ink-soft)">${esc(t.content)}</p>
          <h3 style="margin-top:22px;font-size:1rem">Réponses</h3>
          <div style="display:grid;gap:10px;margin-top:10px">
            ${(t.replyList || []).length
              ? t.replyList.map(r => `<div style="padding:12px 14px;border-left:3px solid var(--brand-300);background:var(--surface-2);border-radius:0 10px 10px 0">
                  <strong style="font-size:.85rem">${esc(r.author)}</strong>
                  <p style="font-size:.87rem;color:var(--ink-soft);margin-top:3px">${esc(r.text)}</p></div>`).join('')
              : '<p class="form-note">Aucune réponse pour le moment — soyez le premier à aider.</p>'}
          </div>
          <form id="replyForm" style="margin-top:18px">
            <div class="form-group"><label for="replyContent">Votre réponse</label><textarea id="replyContent" rows="3" placeholder="Partagez votre expérience…" required></textarea></div>
            <button type="submit" class="btn btn-primary">${icon('fa-reply')} Répondre</button>
          </form>
        </div>
      </div>
    </section>`;
  scrollToTopSoft();
  document.getElementById('replyForm').addEventListener('submit', e => {
    e.preventDefault();
    const text = document.getElementById('replyContent').value.trim();
    if (!text) { toast('Écrivez votre réponse.', 'error'); return; }
    const author = currentUser ? currentUser.name : 'Visiteur';
    t.replyList = t.replyList || [];
    t.replyList.push({ author, text });
    t.replies = t.replyList.length;
    toast('Réponse publiée.');
    showForumTopic(t.id);
  });
}

/* -------------------------------------------------------------------------- */
/* 18. Carte                                                                  */
/* -------------------------------------------------------------------------- */
function renderMap() {
  document.getElementById('mainContent').innerHTML = `
    ${pageHero({
      title: 'Carte des producteurs',
      subtitle: 'Localisez les vendeurs et les points de collecte près de chez vous. Activez la géolocalisation pour voir les plus proches.',
      image: IMG.marketGrid, crumb: 'Carte', eyebrow: 'Géolocalisation'
    })}
    <section class="section section--tight">
      <div class="container">
        <div class="map-layout">
          <div class="panel" style="padding:10px">
            <div id="map"></div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;padding:12px 6px 4px">
              <button type="button" class="btn btn-primary btn-sm" onclick="APP.locateMe()">${icon('fa-location-crosshairs')} Ma position</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="APP.mapZoomTo('all')">${icon('fa-globe')} Tout le pays</button>
            </div>
          </div>
          <div>
            <div class="panel-head" style="margin-bottom:12px"><div><h3>Vendeurs référencés</h3><p>${products.length} points de vente</p></div></div>
            <div class="vendor-list" id="vendorList">
              ${products.filter(p => p.lat).map(p => `
                <div class="vendor-item" onclick="APP.flyTo(${p.id})" role="button" tabindex="0" onkeydown="if(event.key==='Enter'){APP.flyTo(${p.id})}">
                  ${p.img ? `<img src="${p.img}" alt="" aria-hidden="true" loading="lazy">` : `<div style="width:54px;height:54px;display:grid;place-items:center;background:var(--brand-100);border-radius:10px;color:var(--brand-700)">${icon(p.icon)}</div>`}
                  <div><strong>${p.name}</strong><span>${p.seller} · ${p.region}</span><span>${money(p.price)} / ${p.unit}</span></div>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>`;
  setActiveNav('map');

  if (typeof L === 'undefined') {
    document.getElementById('map').innerHTML = `<div class="empty">${icon('fa-map')}<h3>Carte indisponible</h3><p>La bibliothèque cartographique n’a pas pu être chargée. Vérifiez votre connexion.</p></div>`;
    return;
  }

  if (mapInstance) { mapInstance.remove(); mapInstance = null; }
  const map = L.map('map', { scrollWheelZoom: false }).setView([4.6, 11.5], 6);
  mapInstance = map;
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(map);

  products.filter(p => p.lat).forEach(p => {
    const marker = L.marker([p.lat, p.lng], {
      icon: L.divIcon({
        className: '',
        html: `<div style="width:30px;height:30px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:linear-gradient(135deg,#218a63,#0f4433);border:2px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.3);display:grid;place-items:center">
                 <span style="transform:rotate(45deg);color:#fff;font-size:11px">${p.img ? '●' : '◆'}</span></div>`,
        iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28]
      })
    }).addTo(map);
    marker.bindPopup(`
      <div class="popup-title">${p.name}</div>
      <div>${p.seller} · ${p.region}</div>
      <div style="font-weight:700;color:#14553f;margin-top:3px">${money(p.price)} / ${p.unit}</div>
      <button class="popup-btn" onclick="APP.addToCart(${p.id})">Ajouter au panier</button>`);
    marker.productId = p.id;
  });

  setTimeout(() => map.invalidateSize(), 120);
  initReveal();
}

function flyTo(id) {
  const p = findProduct(id);
  if (!p || !mapInstance) return;
  mapInstance.setView([p.lat, p.lng], 11, { animate: true });
}

function locateMe() {
  if (!navigator.geolocation) { toast('La géolocalisation n’est pas disponible sur cet appareil.', 'error'); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude: lat, longitude: lng } = pos.coords;
    const near = nearestRegion(lat, lng);
    geoState = {
      lat, lng, region: near.name, distance: Math.round(near.distance),
      accuracy: Math.round(pos.coords.accuracy || 0), sort: 'nearby', at: Date.now()
    };
    store.set('agrilink_geo', geoState);
    if (mapInstance) {
      mapInstance.setView([lat, lng], 9);
      L.circleMarker([lat, lng], { radius: 8, color: '#fff', weight: 3, fillColor: '#218a63', fillOpacity: 1 })
        .addTo(mapInstance).bindPopup(`Vous êtes ici — région ${near.name}`).openPopup();
      products
        .filter(p => p.lat && distanceKm(lat, lng, p.lat, p.lng) < 120)
        .slice(0, 5)
        .forEach(p => L.marker([p.lat, p.lng]).addTo(mapInstance));
    }
    toast(`Région détectée : ${near.name}. Les produits proches sont prioritaires sur la marketplace.`, 'info');
  }, error => {
    const messages = {
      1: 'Localisation refusée. Autorisez l’accès dans les réglages du navigateur.',
      2: 'Position indisponible pour le moment.',
      3: 'La localisation prend trop de temps.'
    };
    toast(messages[error.code] || 'Impossible d’obtenir votre position.', 'error');
  }, { enableHighAccuracy: false, timeout: 9000, maximumAge: 300000 });
}

/* -------------------------------------------------------------------------- */
/* 19. Modales : auth, vendeur, recherche, légal                              */
/* -------------------------------------------------------------------------- */
function openModal(html, opts = {}) {
  const modal = document.getElementById('dynamicModal');
  const content = document.getElementById('modalContent');
  if (!modal || !content) return;
  content.innerHTML = html;
  modal.hidden = false;
  modal.classList.toggle('modal--wide', !!opts.wide);
  requestAnimationFrame(() => modal.classList.add('is-open'));
  document.body.style.overflow = 'hidden';
  if (opts.autofocus !== false) {
    const field = modal.querySelector('input:not([type="hidden"]), select, textarea');
    const target = field || modal.querySelector('.modal-content');
    if (target) setTimeout(() => target.focus({ preventScroll: true }), 80);
  }
}

function closeModal() {
  const modal = document.getElementById('dynamicModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
  setTimeout(() => { modal.hidden = true; document.getElementById('modalContent').innerHTML = ''; }, 180);
}

function openAuth() {
  if (currentUser) {
    openModal(`
      <h2 id="modalTitle">Mon compte</h2>
      <p class="modal-sub">Connecté en tant que <strong>${esc(currentUser.name)}</strong>${currentUser.contact ? ` · ${esc(currentUser.contact)}` : ''}</p>
      <div class="contact-grid" style="margin-bottom:18px">
        <div class="contact-card">${icon('fa-basket-shopping')}<strong>${cartCount()}</strong><span>articles dans le panier</span></div>
        <div class="contact-card">${icon('fa-bell')}<strong>${priceAlerts.length}</strong><span>alertes prix actives</span></div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-primary" href="#/marketplace" data-tab="marketplace" onclick="APP.closeModal()">${icon('fa-store')} Continuer mes achats</a>
        <button type="button" class="btn btn-ghost" onclick="APP.logout()">Se déconnecter</button>
      </div>`);
    return;
  }

  openModal(`
    <h2 id="modalTitle">Rejoindre AGRILINK</h2>
    <p class="modal-sub">Un compte pour acheter, vendre, suivre vos commandes et recevoir les alertes prix. Gratuit, sans engagement.</p>
    <div class="chips" style="margin-bottom:16px" role="tablist">
      <button type="button" class="chip is-active" data-auth-tab="login" role="tab" aria-selected="true">Connexion</button>
      <button type="button" class="chip" data-auth-tab="signup" role="tab" aria-selected="false">Créer un compte</button>
    </div>
    <form id="authForm" novalidate>
      <div class="form-group" data-signup>
        <label for="authName">Nom complet</label>
        <input type="text" id="authName" placeholder="Ex. Awa Tchoumi" autocomplete="name">
      </div>
      <div class="form-group">
        <label for="authContact">E-mail ou téléphone</label>
        <input type="text" id="authContact" placeholder="votre@email.com ou 6XX XXX XXX" autocomplete="username" required>
      </div>
      <div class="form-group" data-signup>
        <label for="authRole">Je suis…</label>
        <select id="authRole">
          <option>Producteur / vendeur</option>
          <option>Acheteur / revendeur</option>
          <option>Restaurant / hôtel</option>
          <option>Transporteur</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary btn-block">${icon('fa-arrow-right-to-bracket')} Continuer</button>
      <p class="form-note" style="margin-top:12px">${icon('fa-lock')} Démonstration locale : aucune donnée n’est envoyée à un serveur.</p>
    </form>`);

  const form = document.getElementById('authForm');
  const tabs = $$('[data-auth-tab]');
  let mode = 'login';
  form.querySelectorAll('[data-signup]').forEach(el => { el.hidden = true; });
  tabs.forEach(tab => tab.addEventListener('click', () => {
    mode = tab.dataset.authTab;
    tabs.forEach(t => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
    form.querySelectorAll('[data-signup]').forEach(el => { el.hidden = mode === 'login'; });
  }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const contact = document.getElementById('authContact').value.trim();
    const name = (document.getElementById('authName').value || '').trim();
    if (!contact) { toast('Renseignez un e-mail ou un téléphone.', 'error'); return; }
    if (mode === 'signup' && !name) { toast('Indiquez votre nom complet.', 'error'); return; }
    currentUser = {
      name: name || contact.split('@')[0] || 'Client AGRILINK',
      contact,
      role: document.getElementById('authRole') ? document.getElementById('authRole').value : 'Client'
    };
    store.set('agrilink_user', currentUser);
    updateAccountUI();
    closeModal();
    toast(`Bienvenue ${currentUser.name} ! Votre espace est prêt.`);
  });
}

function logout() {
  currentUser = null;
  try { localStorage.removeItem('agrilink_user'); } catch (e) {}
  updateAccountUI();
  closeModal();
  toast('Vous êtes déconnecté.', 'info');
}

function updateAccountUI() {
  const label = document.getElementById('accountLabel');
  if (label) label.textContent = currentUser ? currentUser.name.split(' ')[0] : 'Connexion';
  const btn = document.getElementById('showAuthBtn');
  if (btn) btn.setAttribute('aria-label', currentUser ? 'Mon compte AGRILINK' : 'Se connecter');
}

function openVendorForm() {
  openModal(`
    <h2 id="modalTitle">Devenir vendeur AGRILINK</h2>
    <p class="modal-sub">Remplissez ces informations : un conseiller vous contacte sous 24 h pour vérifier votre exploitation et activer votre boutique.</p>
    <form id="vendorForm" novalidate>
      <div class="form-grid">
        <div class="form-group"><label for="vendorName">Nom et prénom</label><input type="text" id="vendorName" placeholder="Votre nom" required></div>
        <div class="form-group"><label for="vendorPhone">Téléphone / WhatsApp</label><input type="tel" id="vendorPhone" placeholder="6XX XXX XXX" required></div>
      </div>
      <div class="form-grid">
        <div class="form-group"><label for="vendorRegion">Région</label>
          <select id="vendorRegion">${REGION_NAMES.map(r => `<option ${r === ((geoState && geoState.region) || 'Centre') ? 'selected' : ''}>${r}</option>`).join('')}</select>
        </div>
        <div class="form-group"><label for="vendorFarm">Nom de l’exploitation</label><input type="text" id="vendorFarm" placeholder="Ferme, coopérative…"></div>
      </div>
      <div class="form-group"><label for="vendorProducts">Produits à vendre</label><input type="text" id="vendorProducts" placeholder="Ex. tomates, maïs, plantains" required></div>
      <div class="form-group"><label for="vendorVolume">Volume mensuel estimé</label>
        <select id="vendorVolume"><option>Moins de 500 kg</option><option>500 kg – 2 t</option><option>2 t – 10 t</option><option>Plus de 10 t</option></select>
      </div>
      <button type="submit" class="btn btn-primary btn-block">${icon('fa-paper-plane')} Envoyer ma demande</button>
      <p class="form-note" style="margin-top:10px">${icon('fa-circle-info')} Aucun frais d’inscription. Commission de ${CFG.commission} uniquement sur les ventes réalisées.</p>
    </form>`);

  document.getElementById('vendorForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('vendorName').value.trim();
    const phone = document.getElementById('vendorPhone').value.trim();
    const products_ = document.getElementById('vendorProducts').value.trim();
    if (!name || !phone || !products_) { toast('Nom, téléphone et produits sont obligatoires.', 'error'); return; }
    const region = document.getElementById('vendorRegion').value;
    const farm = document.getElementById('vendorFarm').value.trim();
    const volume = document.getElementById('vendorVolume').value;
    whatsapp(`🌱 CANDIDATURE VENDEUR AGRILINK\nNom : ${name}\nTéléphone : ${phone}\nRégion : ${region}\nExploitation : ${farm || '—'}\nProduits : ${products_}\nVolume : ${volume}`);
    closeModal();
    toast('Demande envoyée ! Nous vous appelons sous 24 h.');
  });
}

function openSearch() {
  openModal(`
    <h2 id="modalTitle">Rechercher sur AGRILINK</h2>
    <p class="modal-sub">Produits, intrants, projets…</p>
    <form id="searchForm">
      <div class="search-field" style="margin-bottom:14px">
        ${icon('fa-magnifying-glass')}
        <label class="sr-only" for="globalSearch">Recherche</label>
        <input type="search" id="globalSearch" placeholder="Tomate, NPK, cacao…" autocomplete="off">
      </div>
      <button type="submit" class="btn btn-primary btn-block">${icon('fa-magnifying-glass')} Rechercher</button>
    </form>
    <p class="form-note" style="margin-top:18px">Suggestions</p>
    <div class="chips" style="margin-top:8px">
      ${['Tomates', 'Maïs', 'Plantains', 'Cacao', 'Engrais NPK'].map(s => `<button type="button" class="chip" onclick="APP.quickSearch('${s}')">${s}</button>`).join('')}
    </div>`);

  document.getElementById('searchForm').addEventListener('submit', e => {
    e.preventDefault();
    runSearch(document.getElementById('globalSearch').value.trim());
  });
}

function quickSearch(term) { runSearch(term); }

function runSearch(term) {
  if (!term) { toast('Saisissez un mot-clé.', 'error'); return; }
  marketFilter = { q: term, region: '', cat: '' };
  closeModal();
  loadModule('marketplace');
}

function showLegal(kind) {
  const content = {
    mentions: {
      title: 'Mentions légales',
      body: ['AGRILINK est une plateforme de mise en relation entre producteurs, acheteurs et transporteurs agricoles au Cameroun.',
        'Siège : Douala, Cameroun. Contact : ' + CFG.email + ' — ' + CFG.phoneLabel + '.',
        'L’éditeur du site est responsable des contenus qu’il publie. Les offres de produits sont publiées sous la responsabilité de leurs vendeurs, identifiés et vérifiés par nos équipes.',
        'Hébergement : plateforme statique distribuée (Netlify). Les données de démonstration sont stockées localement dans votre navigateur.']
    },
    cgv: {
      title: 'Conditions générales de vente',
      body: ['Les prix sont exprimés en francs CFA (XAF), toutes taxes comprises, hors frais de transport sauf mention contraire.',
        'La commande est confirmée après validation du paiement ou acceptation du paiement à la livraison.',
        'Le vendeur s’engage à livrer un produit conforme à la description publiée. En cas de non-conformité signalée sous 24 h, AGRILINK ouvre un litige traité sous 72 h ouvrées.',
        'Les fonds collectés pour le vendeur sont libérés sous 48 h après confirmation de réception par l’acheteur.']
    },
    confidentialite: {
      title: 'Politique de confidentialité',
      body: ['AGRILINK collecte uniquement les données nécessaires au traitement des commandes : nom, contact, adresse de livraison et historique d’achat.',
        'Ces données ne sont jamais revendues. Elles sont partagées uniquement avec le vendeur et le transporteur concernés par votre commande.',
        'Vous pouvez demander la suppression de vos données à tout moment en écrivant à ' + CFG.email + '.',
        'Cette version de démonstration stocke vos préférences (panier, thème, alertes) dans le stockage local de votre navigateur, sans transmission à un serveur.']
    }
  }[kind];
  if (!content) return;
  openModal(`
    <h2 id="modalTitle">${content.title}</h2>
    <div style="display:grid;gap:12px;margin-top:14px">
      ${content.body.map(p => `<p style="font-size:.9rem;color:var(--ink-soft)">${p}</p>`).join('')}
    </div>
    <button type="button" class="btn btn-ghost" style="margin-top:20px" onclick="APP.closeModal()">Fermer</button>`);
}

/* -------------------------------------------------------------------------- */
/* 20. Navigation & routage                                                   */
/* -------------------------------------------------------------------------- */
const ROUTES = {
  home: renderHome,
  marketplace: renderMarketplace,
  phyto: renderPhyto,
  finance: renderFinance,
  logistic: renderLogistic,
  support: renderSupport,
  cart: renderCart,
  comparator: renderComparator,
  alerts: renderPriceAlerts,
  bulk: renderBulkOrder,
  blog: renderBlog,
  forum: renderForum,
  map: renderMap
};

let currentRoute = 'home';

function parseRoute() {
  const hash = (location.hash || '').replace(/^#\/?/, '').split('/');
  return { name: hash[0] || 'home', param: hash[1] };
}

function setActiveNav(name) {
  $$('[data-tab]').forEach(el => {
    const isActive = el.dataset.tab === name;
    el.classList.toggle('is-active', isActive);
    if (isActive) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  const drop = document.getElementById('navDrop');
  if (drop) drop.classList.toggle('is-active', ['comparator', 'alerts', 'bulk', 'blog', 'forum', 'map'].includes(name));
}

function loadModule(name, opts = {}) {
  const route = ROUTES[name] ? name : 'home';
  currentRoute = route;
  if (opts.push !== false) {
    const target = '#/' + route;
    if (location.hash !== target) history.pushState(null, '', target);
  }
  closeMobileNav();
  closeDropdown();
  const fn = ROUTES[route];
  fn();
  setActiveNav(route);
  if (!opts.silent) scrollToTopSoft();
  document.title = route === 'home'
    ? 'AGRILINK — Marketplace agricole du Cameroun | Intrants, financement & logistique'
    : `${documentTitleFor(route)} | AGRILINK`;
}

function documentTitleFor(route) {
  const titles = {
    marketplace: 'Marketplace agricole', phyto: 'Intrants & semences', finance: 'Financement de projets',
    logistic: 'Logistique & transport', support: 'Aide & support', cart: 'Mon panier',
    comparator: 'Comparateur de prix', alerts: 'Alertes prix', bulk: 'Achats groupés B2B',
    blog: 'Blog agricole', forum: 'Forum communautaire', map: 'Carte des producteurs'
  };
  return titles[route] || 'AGRILINK';
}

/* -------------------------------------------------------------------------- */
/* 21. Header, menu, thème, chat, PWA                                         */
/* -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const dropBtn = document.getElementById('navDropBtn');
  const drop = document.getElementById('navDrop');
  if (dropBtn && drop) {
    dropBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = !drop.classList.contains('is-open');
      drop.classList.toggle('is-open', open);
      dropBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if (!drop.contains(e.target)) closeDropdown();
    });
  }

  const burger = document.getElementById('burgerBtn');
  const mobile = document.getElementById('mobileNav');
  const scrim = document.getElementById('scrim');
  if (burger && mobile) {
    burger.addEventListener('click', () => {
      const open = !mobile.classList.contains('is-open');
      mobile.classList.toggle('is-open', open);
      mobile.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      if (scrim) scrim.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }
  if (scrim) scrim.addEventListener('click', closeMobileNav);

  document.getElementById('cartBtn').addEventListener('click', () => loadModule('cart'));
  document.getElementById('showAuthBtn').addEventListener('click', openAuth);
  document.getElementById('searchOpen').addEventListener('click', openSearch);
  const tabSearch = document.getElementById('tabSearch');
  if (tabSearch) tabSearch.addEventListener('click', openSearch);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileNav();
      closeDropdown();
      const chat = document.getElementById('chatWindow');
      if (chat && chat.classList.contains('is-open')) toggleChat(false);
    }
  });

  document.getElementById('dynamicModal').addEventListener('click', e => {
    if (e.target.id === 'dynamicModal') closeModal();
  });
}

function closeDropdown() {
  const drop = document.getElementById('navDrop');
  if (!drop) return;
  drop.classList.remove('is-open');
  const btn = document.getElementById('navDropBtn');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function closeMobileNav() {
  const mobile = document.getElementById('mobileNav');
  const burger = document.getElementById('burgerBtn');
  const scrim = document.getElementById('scrim');
  if (!mobile) return;
  mobile.classList.remove('is-open');
  mobile.setAttribute('aria-hidden', 'true');
  if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Ouvrir le menu'); }
  if (scrim) scrim.hidden = true;
  document.body.style.overflow = '';
}

function initTheme() {
  const saved = localStorage.getItem('agrilink_theme');
  const attr = document.documentElement.dataset.theme;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(attr || saved || (prefersDark ? 'dark' : 'light'));

  document.getElementById('darkModeToggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('agrilink_theme', next);
    if (currentRoute === 'comparator') compare();
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = document.getElementById('darkModeToggle');
  if (btn) {
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    btn.innerHTML = `<i class="fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#071a13' : '#0f3d2e');
}

function initChat() {
  const widget = document.getElementById('chatWidget');
  const win = document.getElementById('chatWindow');
  const close = document.getElementById('closeChat');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  if (!widget || !win) return;

  widget.addEventListener('click', () => toggleChat());
  if (close) close.addEventListener('click', () => toggleChat(false));

  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = (input.value || '').trim();
    if (!msg) return;
    appendChat('user', msg);
    input.value = '';
    const reply = autoReply(msg);
    setTimeout(() => appendChat('bot', reply), 700);
  });

  const suggestions = ['Voir les produits', 'Devenir vendeur', 'Suivre ma commande'];
  const box = document.getElementById('chatMessages');
  if (box) {
    const wrap = document.createElement('div');
    wrap.className = 'chips';
    wrap.style.marginTop = '6px';
    suggestions.forEach(s => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = s;
      b.addEventListener('click', () => {
        appendChat('user', s);
        input.value = '';
        setTimeout(() => appendChat('bot', autoReply(s)), 650);
      });
      wrap.appendChild(b);
    });
    box.appendChild(wrap);
  }
}

function toggleChat(force) {
  const win = document.getElementById('chatWindow');
  if (!win) return;
  const open = typeof force === 'boolean' ? force : !win.classList.contains('is-open');
  win.classList.toggle('is-open', open);
  win.setAttribute('aria-hidden', String(!open));
  if (open) document.getElementById('chatInput').focus();
}

function appendChat(who, text) {
  const box = document.getElementById('chatMessages');
  if (!box) return;
  const el = document.createElement('div');
  el.className = `chat-bubble ${who}`;
  el.textContent = text;
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
}

function autoReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('vendeur') || m.includes('vendre')) return 'Excellente idée ! Cliquez sur « Devenir vendeur » : un conseiller vous appelle sous 24 h pour vérifier votre exploitation.';
  if (m.includes('commande') || m.includes('suivi') || m.includes('livr')) return 'Pour suivre une commande, ouvrez la page Logistique et saisissez votre numéro AGL-2026-XXXX. Vous pouvez aussi nous joindre sur WhatsApp.';
  if (m.includes('prix') || m.includes('produit') || m.includes('tomate') || m.includes('maïs')) return 'Nos prix sont mis à jour chaque semaine. Consultez la marketplace ou le comparateur régional pour voir les écarts de prix.';
  if (m.includes('paiement') || m.includes('momo') || m.includes('orange')) return 'Nous acceptons MTN MoMo, Orange Money, carte bancaire et le paiement à la livraison (+500 FCFA).';
  return 'Merci pour votre message ! Un conseiller vous répond ici ou sur WhatsApp au +237 671 355 725.';
}

/* -------------------------------------------------------------------------- */
/* 21 bis. Installation PWA (Android / iOS / desktop)                         */
/* -------------------------------------------------------------------------- */
function isStandalone() {
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
}

function isIOS() {
  const ua = navigator.userAgent || '';
  const iOSDevice = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const webkit = /WebKit/.test(ua);
  const notChrome = !/CriOS|FxiOS|EdgiOS/.test(ua);
  return iOSDevice && webkit && notChrome;
}

function installBarDismissed() {
  const at = Number(localStorage.getItem('agrilink_install_dismissed') || 0);
  return at && Date.now() - at < 7 * 24 * 3600 * 1000;
}

function showInstallBar() {
  const bar = document.getElementById('installBar');
  if (!bar || isStandalone() || installBarDismissed()) return;
  bar.hidden = false;
  document.body.classList.add('has-install-bar');
}

function hideInstallBar() {
  const bar = document.getElementById('installBar');
  if (bar) bar.hidden = true;
  document.body.classList.remove('has-install-bar');
}

function installApp() {
  if (isStandalone()) {
    toast('AGRILINK est déjà installé sur cet appareil. Bonne navigation !', 'info');
    return;
  }
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then(choice => {
      if (choice && choice.outcome === 'accepted') toast('Installation lancée. Retrouvez AGRILINK sur votre écran d’accueil.');
      deferredInstallPrompt = null;
      hideInstallBar();
    }).catch(() => {});
    return;
  }
  if (isIOS()) { showIosGuide(); return; }
  /* Navigateur sans invitation native (Firefox, Safari macOS, etc.) */
  openModal(`
    <h2 id="modalTitle">Installer AGRILINK</h2>
    <p class="modal-sub">L’application s’ajoute à votre écran d’accueil, sans passer par un magasin.</p>
    <div class="install-steps">
      <div class="install-step"><b>1</b><span>Ouvrez le menu de votre navigateur (les trois points ou l’icône de partage).</span></div>
      <div class="install-step"><b>2</b><span>Choisissez <strong>« Installer l’application »</strong> ou <strong>« Ajouter à l’écran d’accueil »</strong>.</span></div>
      <div class="install-step"><b>3</b><span>Confirmez : AGRILINK apparaît avec les autres applications.</span></div>
    </div>
    <div class="install-platforms">
      <span>${icon('fa-android')} Android</span><span>${icon('fa-apple')} iPhone / iPad</span><span>${icon('fa-desktop')} Ordinateur</span>
    </div>`);
}

function showIosGuide() {
  openModal(`
    <h2 id="modalTitle">Installer sur iPhone / iPad</h2>
    <p class="modal-sub">Safari ne propose pas de bouton d’installation automatique. Voici la marche à suivre :</p>
    <div class="ios-guide">
      <div class="ios-illustration" aria-hidden="true">
        <div class="ios-phone-mock">
          <div class="ios-page">
            <img src="assets/images/logo-mark.png" alt="">
            <span class="ios-line w80"></span>
            <span class="ios-line w60"></span>
            <span class="ios-line w70"></span>
            <span class="ios-line w50"></span>
          </div>
          <span class="ios-hint">Touchez ici ${icon('fa-arrow-down')}</span>
          <div class="ios-toolbar">
            <i class="fa-solid fa-chevron-left"></i>
            <i class="fa-solid fa-chevron-right"></i>
            <i class="fa-solid fa-arrow-up-from-bracket share"></i>
            <i class="fa-regular fa-bookmark"></i>
            <i class="fa-regular fa-rectangle-list"></i>
          </div>
        </div>
      </div>
      <ul class="ios-steps">
        <li><b>1</b><span>Appuyez sur l’icône <strong>Partager</strong> <i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i> en bas de Safari (ou en haut sur iPad).</span></li>
        <li><b>2</b><span>Faites défiler et choisissez <strong>« Sur l’écran d’accueil »</strong>.</span></li>
        <li><b>3</b><span>Appuyez sur <strong>Ajouter</strong> : l’icône AGRILINK apparaît sur votre écran d’accueil.</span></li>
      </ul>
      <p class="ios-note">${icon('fa-circle-info')} Cette option n’existe que dans Safari. Si vous utilisez Chrome sur iPhone, ouvrez d’abord le site dans Safari.</p>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
      <button type="button" class="btn btn-primary" onclick="APP.closeModal()">J’ai compris</button>
      <a class="btn btn-ghost" href="https://wa.me/${CFG.phone}" target="_blank" rel="noopener">Besoin d’aide ?</a>
    </div>`);
}

function initInstaller() {
  const bar = document.getElementById('installBar');
  const barBtn = document.getElementById('installBarBtn');
  const barClose = document.getElementById('installBarClose');
  const mobileBtn = document.getElementById('mobileInstallBtn');

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    showInstallBar();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    hideInstallBar();
    toast('AGRILINK est installé. Retrouvez l’application sur votre écran d’accueil.');
  });

  if (barBtn) barBtn.addEventListener('click', installApp);
  if (barClose) {
    barClose.addEventListener('click', () => {
      hideInstallBar();
      try { localStorage.setItem('agrilink_install_dismissed', String(Date.now())); } catch (e) {}
    });
  }
  if (mobileBtn) mobileBtn.addEventListener('click', () => { closeMobileNav(); installApp(); });

  /* iOS et navigateurs sans invitation native : proposer le bandeau après un délai */
  if (!isStandalone()) {
    setTimeout(showInstallBar, isIOS() ? 3200 : 5200);
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => { /* silencieux */ });
    });
  }
}

function initInstallQr() {
  const box = document.getElementById('installQr');
  if (!box || !window.QRCode) return;
  box.innerHTML = '';
  new QRCode(box, {
    text: location.origin + location.pathname + '#/home',
    width: 148, height: 148,
    colorDark: '#0f4433', colorLight: '#ffffff'
  });
}

function initNetwork() {
  const banner = document.getElementById('offlineBanner');
  const update = () => {
    const off = !navigator.onLine;
    if (banner) banner.classList.toggle('is-on', off);
  };
  update();
  window.addEventListener('online', () => { update(); toast('Connexion rétablie.', 'success'); });
  window.addEventListener('offline', () => { update(); toast('Mode hors ligne : les prix affichés peuvent dater.', 'info'); });
}

/* -------------------------------------------------------------------------- */
/* 22. Animations                                                             */
/* -------------------------------------------------------------------------- */
let revealObserver = null;
function initReveal(root = document) {
  const nodes = root.querySelectorAll('.reveal:not(.is-visible)');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach(n => n.classList.add('is-visible'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }
  nodes.forEach(n => revealObserver.observe(n));
}

function animateCounters(root = document) {
  const nodes = root.querySelectorAll('[data-count]');
  if (!nodes.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  nodes.forEach(node => {
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || '';
    if (!target || reduce) {
      node.textContent = target.toLocaleString('fr-FR') + suffix;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const step = now => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(target * eased).toLocaleString('fr-FR') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* -------------------------------------------------------------------------- */
/* 23. Démarrage                                                              */
/* -------------------------------------------------------------------------- */
function initQR() {
  const box = document.getElementById('qr-code');
  if (!box || !window.QRCode) return;
  box.innerHTML = '';
  new QRCode(box, {
    text: location.origin + location.pathname,
    width: 84, height: 84,
    colorDark: '#0f4433', colorLight: '#ffffff'
  });
}

function initLinks() {
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-tab]');
    if (!link) return;
    e.preventDefault();
    const tab = link.dataset.tab;
    if (tab === 'marketplace') {
      // navigation explicite : on repart d'un filtre propre
      marketFilter = { q: '', region: '', cat: link.dataset.cat || '' };
    }
    loadModule(tab);
  });
}

/* Formulaires globaux (newsletter) : délégués pour survivre aux re-rendus. */
function initForms() {
  document.addEventListener('submit', e => {
    const form = e.target;
    if (!form || form.id !== 'newsletterForm') return;
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const email = (input && input.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      toast('Merci d’indiquer une adresse e-mail valide.', 'error');
      if (input) input.focus();
      return;
    }
    toast('Inscription confirmée ! Les prix du marché arrivent chaque lundi.');
    form.reset();
    const note = form.parentElement.querySelector('.cta-note');
    if (note) note.innerHTML = `✓ Abonnement enregistré pour <strong>${esc(email)}</strong> · désinscription en 1 clic.`;
  });
}

function init() {
  document.body.classList.add('js-ready');
  initTheme();
  initHeader();
  initLinks();
  initForms();
  initChat();
  initInstaller();
  initNetwork();
  initQR();
  updateCartUI();
  updateAccountUI();

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Position déjà connue ? On privilégie la région de l'utilisateur. */
  if (geoState && geoState.region && REGION_NAMES.includes(geoState.region)) {
    marketFilter.region = geoState.region;
  }

  const { name, param } = parseRoute();
  if (name === 'blog' && param) {
    renderBlog();
    showBlogPost(param);
    setActiveNav('blog');
  } else if (name === 'forum' && param) {
    renderForum();
    showForumTopic(param);
    setActiveNav('forum');
  } else {
    loadModule(ROUTES[name] ? name : 'home', { push: false, silent: true });
  }

  animateCounters(document);
  initReveal(document);

  window.addEventListener('popstate', () => {
    const r = parseRoute();
    const target = ROUTES[r.name] ? r.name : 'home';
    loadModule(target, { push: false, silent: true });
    if (target === 'blog' && r.param) showBlogPost(r.param);
    if (target === 'forum' && r.param) showForumTopic(r.param);
  });
}

/* Exports pour les gestionnaires inline */
window.APP = {
  addToCart, setQty, removeFromCart, checkout, cartWhatsApp, recalcCart, viewProduct,
  orderWhatsApp, orderInput, orderInputs: () => whatsapp('Bonjour AGRILINK, je souhaite un devis pour des intrants (engrais, semences). Voici mes besoins : '),
  requestSoilTest: () => whatsapp('Bonjour AGRILINK, je souhaite un diagnostic de sol. Culture : \nSurface : \nRégion : '),
  invest, submitProject, newProject, deleteProject, onProjectFile, clearProjectFile,
  trackOrder, requestTransport, shareMarket: (p) => whatsapp('Découvrez AGRILINK, la marketplace agricole du Cameroun : produits frais, intrants certifiés et livraison en 24 à 72 h.', p),
  sharePost, supportWhatsApp: () => whatsapp('Bonjour support AGRILINK, j’ai besoin d’aide.'),
  compare, alertFromProduct, removeAlert, clearAlerts,
  setBulk, submitBulk,
  showBlogPost, showForumTopic, newTopic,
  flyTo, locateMe, locate, clearGeo,
  installApp, showIosGuide, hideInstallBar,
  openModal, closeModal, openAuth, logout, openVendorForm, openSearch, quickSearch, showLegal,
  toast, openChat: () => toggleChat(true), resetFilters
};

document.addEventListener('DOMContentLoaded', init);
