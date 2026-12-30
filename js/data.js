/* Contenu du site : c'est ici qu'on modifie les produits, les fiches plantes et les épisodes.
   Les vues TikTok sont relevées le 29/10/2026. Prix en FCFA (affiches de la cliente, 29/12/2026). */

const SITE = {
  whatsapp: '22896376439',
  whatsappAffiche: '+228 96 37 64 39',
  tiktok: 'https://www.tiktok.com/@_elizir',
  facebook: 'https://www.facebook.com/people/Elixir-du-Terroir/61583865537441/',
  instagram: 'https://www.instagram.com/elixirduterroir/',
  /* Photos : déposer le fichier dans img/ puis indiquer son chemin, ex. 'img/fondatrice.jpg'.
     Tant que c'est null, le site affiche l'illustration. */
  photos: {
    accueil: 'img/fondatrice.webp',   // photo de profil TikTok (1080 × 1080), à remplacer par l'original
    portrait: 'img/reseaux/p2.jpg',  // format portrait 4:5, pour « Derrière la marque » (visuel Instagram « La nature a ses secrets », choisi par Pierre le 24/11/2026)
  },
};

/* « image » : photo du produit. Le 29/12/2026, Pierre a fait retirer les anciennes sauf Antibiox ; Erexium, Grow Max et Thé Sensia viennent de
   l'affiche en couverture de la vidéo TikTok épinglée 7691434409148321045 (noms lus sur les étiquettes).
   Les descriptions reprennent les étiquettes et les publications de la marque.
   Sans image, le site dessine une bouteille à partir de « visuel ».
   « nomAConfirmer » : true ajoute la mention « nom à confirmer ».
   « meilleur » : true pour le best-seller, affiché en premier avec un badge (« Antibiotiques », Pierre, 29/12/2026).
   « image: null » : l'emplacement affiche « Photo à venir ».
   « prix » : nombre en FCFA (null = « Prix sur WhatsApp »). « options » : plusieurs formats, chacun avec son prix.
   « atikedi » : true range le produit dans la rubrique « Atikédi ».
   « mots » : autres mots que le client peut taper dans la barre de recherche.
   « kit » : true range le produit dans « Traitements et kits ». Le nom sert à garder le panier du client : ne pas le changer sans raison. */
const PRODUITS = [
  {
    nom: 'Le Fruit du Désir',
    format: 'Bouteille, prête à boire',
    categorie: 'Bien-être féminin',
    texte: "Préparation traditionnelle à base de plantes, proposée comme accompagnement bien-être. Ce n'est pas un médicament et aucun résultat n'est garanti. Mode d'emploi et précautions expliqués sur WhatsApp.",
    prix: 8000,
    image: null,
    visuel: { type: 'liquide', liquide: '#6E1A26', etiquette: '#8C2333', bouchon: '#6FA35A', lignes: ['Le Fruit', 'du Désir'] },
  },
  {
    nom: 'Le Fruit du Désir, écorces',
    format: 'Écorces à préparer',
    categorie: 'Bien-être féminin',
    texte: "La même recette en écorces séchées, à préparer chez vous en suivant nos indications. Pas un médicament.",
    prix: 15000,
    image: null,
    visuel: { type: 'ecorces', etiquette: '#8C2333', bouchon: '#6FA35A', lignes: ['Le Fruit', 'du Désir'] },
  },
  {
    nom: 'VIRILIS',
    format: 'Bouteille, sans alcool',
    categorie: 'Bien-être intime',
    texte: "Préparation traditionnelle sans alcool, à base de plantes et de racines, proposée pour le bien-être intime. Ce n'est pas un médicament et aucun effet n'est garanti. Déconseillée sans avis médical en cas de traitement ou de maladie du cœur.",
    prix: 5000,
    image: null,
    visuel: { type: 'liquide', liquide: '#7A4A2A', etiquette: '#4C7A3C', bouchon: '#6FA35A', lignes: ['VIRILIS'] },
  },
  {
    nom: 'Mélange Spécial',
    format: 'Écorces et racines, avec alcool',
    note: "Contient de l'alcool.",
    categorie: 'Préparation maison',
    texte: "Préparé à Lomé avec des écorces et des racines. Contient de l'alcool : déconseillé aux enfants, aux femmes enceintes, aux conducteurs et aux personnes sous traitement. Mode d'emploi indiqué sur l'étiquette.",
    prix: 10000,
    image: null,
    visuel: { type: 'ecorces', etiquette: '#F4EEE4', texteEtiquette: '#8C2333', bouchon: '#D9602B', lignes: ['Mélange', 'Spécial'] },
  },
  {
    nom: 'Antibiox',
    format: 'Poudre de plantes, en pot',
    categorie: 'Confort urinaire',
    texte: "Poudre de plantes traditionnellement utilisées pour le confort urinaire. Ce n'est ni un antibiotique ni un traitement : en cas de brûlures, de fièvre ou de douleurs, consultez un médecin.",
    options: [{ id: 'G', nom: 'Grand format', prix: 12000 }, { id: 'P', nom: 'Petit format', prix: 5000 }],
    image: 'img/produits/antibiox.webp',
    visuel: { type: 'feuilles', etiquette: '#8C2333', bouchon: '#2F8F3A', lignes: ['Antibiox'] },
  },
  /* Affiche « Nos produits » de la cliente (29/12/2026). Photo : déposer le fichier dans img/produits/, puis écrire son chemin dans « image ». */
  { nom: 'Antibiotiques', meilleur: true, categorie: 'Best-seller', image: null, prix: 5000, texte: "Préparation à base de plantes, ce n'est pas un médicament antibiotique." },
  { nom: 'Hémorroïdes', image: null, prix: 8000 },
  { nom: 'Perle intime', image: null, prix: 5000 },
  { nom: 'Perle intime, écorces', image: null, prix: 10000 },
  { nom: 'Erexium', image: 'img/produits/erexium.webp', options: [{ id: 'G', nom: 'Grand format', prix: 12000 }, { id: 'P', nom: 'Petit format', prix: 5000 }] },
  { nom: 'Galanga', image: null, options: [{ id: 'G', nom: 'Grand format', prix: 20000 }, { id: 'P', nom: 'Petit format', prix: 10000 }] },
  { nom: 'Baume', image: null, options: [{ id: 'G', nom: 'Grand format', prix: 7500 }, { id: 'P', nom: 'Petit format', prix: 3500 }] },
  { nom: 'Grow Max', image: 'img/produits/grow-max.webp', options: [{ id: 'G', nom: 'Grand format', prix: 20000 }, { id: 'P', nom: 'Petit format', prix: 15000 }] },
  { nom: 'Calcium', image: null, prix: 7500 },
  { nom: 'Thé équilibre vital', image: null, prix: 3500 },
  { nom: 'Thé Sensia', image: 'img/produits/the-sensia.webp', prix: 7000 },
  { nom: 'Sinusite', image: null, prix: 2500 },
  { nom: 'Poudre de moringa', image: null, prix: 2000 },
  { nom: 'Miel', image: null, prix: 3000 },
  { nom: 'Suppo pour la hanche', mots: 'suppositoire', image: null, prix: 5000 },
  { nom: 'Ovule pour les femmes', image: null, prix: 3000 },
  /* Atikédi (Pierre, 29/12/2026) : prix différents selon le modèle. Bocal à anse : 25 000 F avec l'alcool (Pierre, 30/12/2026) ; les autres pas encore donnés. Écrire le montant dans « prix » dès qu'il est connu.
     Photos : publication TikTok 7719198978327203080. */
  { atikedi: true, nom: 'Atikédi, carafe haute', image: 'img/produits/atikedi-carafe-haute.webp', prix: null, note: 'Carafe en verre, bouchon en liège.' },
  { atikedi: true, nom: 'Atikédi, carafe ronde', image: 'img/produits/atikedi-carafe-ronde.webp', prix: null, note: 'Carafe en verre, bouchon en liège.' },
  { atikedi: true, nom: 'Atikédi, bocal strié', image: 'img/produits/atikedi-bocal-strie.webp', prix: null, note: 'Bocal en verre avec robinet.' },
  { atikedi: true, nom: 'Atikédi, bocal à anse', format: 'avec alcool', image: 'img/produits/atikedi-bocal-anse.webp', prix: 25000, note: "Bocal en verre avec anse et robinet. Contient de l'alcool." },
  /* Affiche « Traitements & kits » (29/12/2026). « aPartir » : le prix affiché est un minimum. */
  { nom: "Érection molle", kit: true, image: null, prix: 15000, aPartir: true },
  { nom: "Traitement complet de la faiblesse sexuelle", kit: true, image: null, prix: 30000, aPartir: true },
  { nom: "Traitement pour les femmes", kit: true, image: null, prix: 8000, aPartir: true },
  { nom: "Kit de grossesse", mots: "femme enceinte bébé", kit: true, image: null, prix: 28000, note: "Demandez l'avis de votre médecin ou de votre sage-femme avant toute prise." },
  { nom: "Kit contre l'infection urinaire chez l'homme", kit: true, image: null, prix: 10000, aPartir: true, note: "Fièvre, douleurs ou sang : consultez un médecin sans attendre." },
  { nom: "Kit contre l'infection urinaire chez la femme", kit: true, image: null, prix: 13000, note: "Fièvre, douleurs ou grossesse : consultez un médecin sans attendre." },
  { nom: "Éjaculation précoce", kit: true, image: null, options: [{ id: 'P', nom: 'Petite boîte', prix: 10000 }, { id: 'G', nom: 'Grande boîte', prix: 15000 }] },
  { nom: "Traitement naturel de l'infertilité chez l'homme", kit: true, image: null, prix: 30000, aPartir: true, note: "Faites d'abord des analyses avec un médecin." },
];

/* 15000 → « 15 000 F » ; « À partir de » quand le prix est un minimum ou qu'il y a plusieurs formats ; « Prix sur WhatsApp » sans prix. */
const formatPrix = (n) => `${String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0')}\u00a0F`;
const prixAffiche = (p) => {
  if (p.options) return `À partir de ${formatPrix(Math.min(...p.options.map((o) => o.prix)))}`;
  return p.prix ? `${p.aPartir ? 'À partir de ' : ''}${formatPrix(p.prix)}` : 'Prix sur WhatsApp';
};

/* Visuels publiés sur Facebook et Instagram (dossier img/reseaux), chacun relié à sa publication. */
const RESEAUX = [
  { image: 'img/reseaux/p2.jpg', lien: 'https://www.instagram.com/elixirduterroir/p/DeXd5halJWM/', reseau: 'Instagram',
    alt: "Visuel « La nature a ses secrets, nous savons les valoriser » avec les bouteilles Le Fruit du Désir et VIRILIS" },
  { image: 'img/reseaux/p1.jpg', lien: 'https://www.instagram.com/elixirduterroir/p/DeY-DoXAYpj/', reseau: 'Instagram',
    alt: "Visuel « Ravivez la flamme » présentant VIRILIS, formule sans alcool" },
  { image: 'img/reseaux/p3.jpg', lien: 'https://www.instagram.com/elixirduterroir/p/DeU5Gn8gazZ/', reseau: 'Instagram',
    alt: "Visuel « Un mélange, un savoir-faire » présentant le Mélange Spécial" },
  { image: 'img/reseaux/p7.jpg', lien: 'https://www.facebook.com/photo/?fbid=122141046753128851', reseau: 'Facebook',
    alt: "Visuel présentant le pot Antibiox entre deux feuilles" },
  { image: 'img/reseaux/p9.jpg', lien: 'https://www.facebook.com/photo/?fbid=122140950429128851', reseau: 'Facebook',
    alt: "Visuel « Des solutions naturelles existent, passez chez Élixir du Terroir pour des conseils adaptés »" },
  { image: 'img/reseaux/p4.jpg', lien: 'https://www.facebook.com/photo/?fbid=122147658921128851', reseau: 'Facebook',
    alt: "Visuel « Bienvenue octobre ! Prendre soin de soi, c'est aussi apprendre à écouter la nature »" },
];

/* Une fiche par vidéo. id = identifiant de la vidéo TikTok (fin de l'URL).
   « local » (nom en éwé ou en mina) est à compléter avec la cliente. */
const PLANTES = [
  { id: '7621260657631038741', titre: "Plantes citées pour la respiration", cat: 'Respiration', vues: 198900,
    texte: "Au marché d'Akodésséwa, les plantes que la tradition associe à la respiration. L'asthme est une maladie qui se suit avec un médecin : ne remplacez jamais votre traitement. C'est notre vidéo la plus vue." },
  { id: '7583363110837308684', titre: 'Aubergine sauvage, corossol et citron', cat: 'Plantes à connaître', vues: 195900,
    latin: 'Solanum sp. · Annona muricata · Citrus limon',
    texte: "Trois ingrédients faciles à trouver, présentés en vidéo. Plus de 4 500 personnes ont enregistré cette vidéo." },
  { id: '7540468250598067461', titre: "Troubles de l'éjaculation", cat: 'Bien-être intime', vues: 129100,
    texte: "Les causes possibles et les habitudes à revoir. Si le problème dure, parlez-en à un médecin : il peut avoir une cause médicale." },
  { id: '7600507046844271893', titre: 'Les feuilles de teck', cat: 'Plantes à connaître', vues: 74400,
    latin: 'Tectona grandis',
    texte: "Beaucoup passent à côté sans les voir. Leurs usages traditionnels, présentés en vidéo." },
  { id: '7538906898930683141', titre: 'Le gongoli', cat: 'Plantes à connaître', vues: 47300,
    texte: "Une plante de chez nous et ses usages, expliqués en vidéo." },
  { id: '7539552184875158789', titre: 'Oignon blanc et miel', cat: 'Bien-être intime', vues: 36100,
    latin: 'Allium cepa',
    texte: "Une recette traditionnelle montrée dans la vidéo. Son efficacité n'est pas démontrée. Si les difficultés d'érection durent, consultez un médecin : elles peuvent révéler un diabète ou un problème cardiaque.",
    recette: "Broyer 6 bulbes d'oignon blanc et en extraire le jus. Mélanger avec du miel. 2 cuillères, 3 fois par jour, pendant une semaine." },
  { id: '7538779621177756933', titre: 'Les feuilles de goyave', cat: 'Plantes à connaître', vues: 27500,
    latin: 'Psidium guajava',
    texte: "Le goyavier pousse dans beaucoup de cours. Les usages traditionnels de ses feuilles, montrés en vidéo." },
  { id: '7610129293280021780', titre: 'Thé de feuilles de mangue', cat: 'Sommeil & stress', vues: 21400,
    latin: 'Mangifera indica',
    texte: "Les feuilles de mangue sont traditionnellement bues en infusion le soir. Aucun effet sur le sommeil ou le stress n'est garanti.",
    recette: "Prendre des feuilles pas trop mûres et les préparer en infusion." },
  { id: '7539143685338860806', titre: 'La papaye verte', cat: 'Plantes à connaître', vues: 7207,
    latin: 'Carica papaya',
    texte: "Pourquoi utiliser la papaye avant qu'elle soit mûre." },
  { id: '7620074089234877716', titre: 'Une astuce contre les hémorroïdes', cat: 'Confort digestif', vues: 5920,
    texte: "Une astuce traditionnelle filmée au marché. En cas de saignement ou de douleur qui dure, consultez un médecin." },
  { id: '7539912288153701638', titre: "L'eau de gombo", cat: 'Plantes à connaître', vues: 4546,
    latin: 'Abelmoschus esculentus',
    texte: "Comment préparer l'eau de gombo, et son usage traditionnel." },
  { id: '7540253514790915333', titre: "L'éjaculation retardée", cat: 'Bien-être intime', vues: 4404,
    texte: "Stress, médicaments, alcool, diabète, habitudes : les causes possibles. Quand cela dure, un médecin est le bon interlocuteur." },
  { id: '7539262850963868984', titre: 'La poudre de graines de mangue', cat: 'Plantes à connaître', vues: 3548,
    latin: 'Mangifera indica',
    texte: "Les graines qu'on jette d'habitude, transformées en poudre. Recette traditionnelle, sans effet démontré.",
    recette: "Couper les graines en morceaux, les sécher au soleil puis les broyer. 1 cuillère dans un verre d'eau, une fois par jour, pendant 3 à 4 semaines." },
  { id: '7580415227288653112', titre: 'Les fleurs de bananier', cat: 'Bien-être intime', vues: 1241,
    latin: 'Musa sp.',
    texte: "Une préparation traditionnelle montrée dans la vidéo. Son efficacité n'est pas démontrée ; demandez l'avis d'un médecin si vous prenez un traitement.",
    recette: "Faire bouillir 10 minutes. Boire matin et soir pendant 40 jours." },
  { id: '7607830352429616402', titre: 'Ail, gingembre, citron, curcuma', cat: 'Défenses naturelles', vues: 760,
    texte: "Des ingrédients courants de la cuisine, que la tradition associe à la forme. Ils ne protègent pas contre une maladie." },
  { id: '7608232969886567698', titre: "Boire assez d'eau", cat: 'Hydratation', vues: 558,
    texte: "Un rappel simple : s'hydrater tout au long de la journée." },
];

/* Série « À la source » (playlist TikTok du même nom). */
const EPISODES = [
  { id: '7599000896743165240', date: '24 janv. 2026', titre: "Bienvenue dans l'aventure",
    texte: "Forêts, routes, marchés, plantes : le début des aventures herboristiques d'Élixir du Terroir." },
  { id: '7599746215432949012', date: '26 janv. 2026', titre: 'Partie 1 · Au village',
    texte: "On part dans un village, rencontrer ceux qui transmettent le savoir des plantes." },
  { id: '7600135219726798101', date: '27 janv. 2026', titre: 'Partie 2 · La gardienne des plantes',
    texte: "On rencontre une femme qui connaît les herbes, les écorces et les racines." },
  { id: '7600507046844271893', date: '28 janv. 2026', titre: 'Premier arrêt : le teck',
    texte: "Les usages traditionnels des feuilles de teck, devant lesquelles beaucoup passent sans savoir." },
  { id: '7601626759032966421', date: '31 janv. 2026', titre: 'Après la cueillette',
    texte: "Comment la plante s'utilise : matin et soir pendant 7 jours, puis 3 jours de pause." },
  { id: '7619777527736798485', date: '21 mars 2026', titre: "Au marché d'Akodésséwa",
    texte: "Au marché des féticheurs de Lomé, à Akodésséwa." },
  { id: '7620074089234877716', date: '22 mars 2026', titre: 'Les hémorroïdes',
    texte: "Une astuce traditionnelle, pour ceux qui n'osent pas en parler. Un médecin reste le premier recours." },
  { id: '7621260657631038741', date: '25 mars 2026', titre: 'Mieux respirer',
    texte: "Les plantes que la tradition associe à la respiration. Elles ne remplacent pas un traitement. Près de 200 000 vues." },
];
