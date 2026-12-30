# Élixir du Terroir · L'essence pure de la tradition

Site vitrine d'**Élixir du Terroir**, herboristerie traditionnelle à Zanguéra, Lomé (Togo). Réseaux : [TikTok @_elizir](https://www.tiktok.com/@_elizir) · [Facebook](https://www.facebook.com/people/Elixir-du-Terroir/61583865537441/) · [Instagram @elixirduterroir](https://www.instagram.com/elixirduterroir/).

**En ligne : [dekopigold.github.io/Elixir-du-terroir](https://dekopigold.github.io/Elixir-du-terroir/)**

> Version maquette : les informations encore à valider avec la cliente portent la mention « à confirmer » sur le site.

## Ce que fait le site

- Présente la marque, la fondatrice et la boutique de Zanguéra
- Montre les préparations (Le Fruit du Désir, VIRILIS, Mélange Spécial, Antibiox, plantes au détail), avec commande par WhatsApp et message prérempli
- Affiche les visuels publiés sur Facebook et Instagram, avec les liens vers les trois réseaux
- Regroupe les astuces TikTok en **fiches plantes** filtrables, avec la vidéo lisible sur place
- Reprend la série « À la source » (villages, marché d'Akodésséwa) épisode par épisode
- Répond aux questions fréquentes des abonnés : où trouver, noms des plantes, précautions, confidentialité

## Modifier le contenu

Presque tout se change dans **`js/data.js`**, sans toucher au reste :

| Pour… | Modifier |
|---|---|
| Ajouter ou changer un produit, un prix | `PRODUITS` (`prix` : un nombre, ex. `10000` ; `options` pour plusieurs formats ; `mots` pour la barre de recherche ; `atikedi: true` pour les atikédi, `kit: true` pour les traitements et kits) |
| Ajouter une fiche plante | `PLANTES` : l'`id` est la fin de l'URL de la vidéo TikTok ; enregistrer sa miniature dans `img/videos/<id>.jpg` |
| Ajouter un épisode « À la source » | `EPISODES` |
| Changer les visuels « Sur nos réseaux » | `RESEAUX` (image dans `img/reseaux/`, lien vers la publication) |
| Ajouter les photos | déposer le fichier dans `img/`, puis renseigner `SITE.photos` |
| Ajouter la photo d'un produit ou d'un kit | déposer le fichier dans `img/produits/` (de préférence en WebP, 600 px de large, moins de 40 Ko), puis remplacer `image: null` par son chemin dans `PRODUITS` |
| Changer le numéro WhatsApp | `SITE.whatsapp` (et les liens `wa.me` de `index.html`) |

Les textes fixes (fondatrice, boutique, FAQ) sont dans `index.html`.

## À demander à la cliente

- [ ] Nom de famille de la fondatrice (le site dit « Marie », corrigé le 29/12/2026) et quelques lignes sur son parcours ; les mentions légales gardent « nom et prénom à confirmer »
- [x] Position de la boutique : 6.237284, 1.119640 (donnée par Pierre le 29/12/2026), reliée à Google Maps
- [x] Prix des produits, traitements et kits : affiches de la cliente du 29/12/2026, dans `PRODUITS`
- [ ] Le nom du flacon rouge à étiquette blanche « Traitement… » vu sur les photos
- [ ] Tarif de livraison (le site dit « livraison partout, écrivez-nous pour le tarif »)
- [x] Rendez-vous du mardi au samedi de 9h30 à 20h, livraisons le lundi (notes du 29/12/2026) ; moyens de paiement (Yas, Flooz, espèces), donnés le 24/11/2026
- [ ] Logo en haute définition (SVG ou PNG transparent) : le site utilise pour l'instant le logo détouré d'un visuel TikTok (`img/logo-vert.png` pour fond clair, `img/logo-blanc.png` pour fond foncé, `img/favicon.png`)
- [ ] Photos : l'original de la photo d'accueil (pour l'instant la photo de profil TikTok, signée « RFE »), un portrait, chaque produit
- [ ] Noms locaux (éwé, mina) des plantes des fiches
- [ ] Agrément de tradipraticienne éventuel, à afficher
- [ ] Compte WhatsApp Business et fiche Google Business Profile (voir plus bas)

## Technique

- HTML, CSS et JavaScript, conçu d'abord pour le téléphone et léger à charger. Seule dépendance : GSAP 3.15.1 pour les animations (copie locale dans `vendor/`, licence gratuite, voir `vendor/README.md`)
- Bandeau bordeaux sous le haut de page : défile en boucle (CSS, construit par `js/main.js`), s'arrête au survol, reste fixe si le visiteur a demandé moins de mouvement
- Animations (`js/anim-tete.js` et `js/anim.js`) : le haut de page monte en cascade, les blocs glissent de 28 px en entrant à l'écran, les trois chiffres du haut de page comptent une fois (les vraies valeurs restent écrites dans `index.html`, attributs `data-to`). Rien n'est caché ni en fondu : une personne qui ne défile pas voit tout. Aucune animation si le visiteur a demandé moins de mouvement. **Après une modification de `js/anim.js`, augmenter son numéro de version dans `index.html` (`anim.js?v=2`)** : GitHub Pages garde les fichiers dix minutes.
- Police Raleway (celle de greendreams.pe), hébergée dans `fonts/` (licence SIL OFL) ; « Raleway secours » est Arial ajusté à la même largeur, pour que rien ne bouge pendant le chargement
- Vidéos : miniatures enregistrées dans `img/videos/` (une par vidéo, nommée avec son identifiant TikTok) ; le lecteur officiel TikTok se charge seulement au clic
- Produits : photos découpées dans les visuels Facebook et TikTok de la marque (`img/produits/`), à remplacer par de vraies photos produit
- Sécurité : politique CSP en balise `<meta>` (scripts limités à ceux du site, un hash pour le petit script en ligne, `frame-src` limité au lecteur TikTok), referrer policy et `.well-known/security.txt` (`_config.yml` le fait publier). **Si le script en ligne de `index.html` change, recalculer son hash** avec `securiser.py` du skill `site-vitrine-pme`, sinon il est bloqué.
- Déploiement automatique sur GitHub Pages à chaque push sur `main` : Pages est réglé sur « Deploy from a branch » (`main`, racine), il n'y a pas de workflow. L'ancien `.github/workflows/static.yml` a été supprimé le 24/11/2026 : il doublait ce déploiement et échouait de façon irrégulière
- Animations en plus de GSAP : `css/animations-pme.css` et `js/animations-pme.js` (sans bibliothèque, environ 4 Ko compressés), réglés sur la balise `<script>` en bas de `index.html`. Ajoutés : bouton magnétique, halo et carte inclinée (produits, fiches plantes, épisodes, publications), curseur (anneau vert), menu déroulant des produits sous « Produits » (construit depuis `PRODUITS` de `js/data.js`), bouton retour en haut au-dessus du bouton WhatsApp. Les effets liés à la souris ne tournent que sur ordinateur ; rien ne bouge si le téléphone demande moins d'animations. Le reste (menu collant, apparition GSAP, défilement doux, survol) existait déjà.

## Référencement Google

Déjà en place dans le site :

- titre et description avec les mots que les gens tapent (« herboristerie », « plantes médicinales », « Lomé », « Zanguéra ») ;
- adresse canonique, aperçu de partage (Facebook, WhatsApp) et image d'aperçu ;
- données structurées lues par Google : la boutique (adresse, téléphone, réseaux), le site et la FAQ ;
- `sitemap.xml` avec la page et les photos produits.

À faire une fois, avec un compte Google :

1. **Search Console** ([search.google.com/search-console](https://search.google.com/search-console)) : ajouter la propriété « Préfixe de l'URL » `https://dekopigold.github.io/Elixir-du-terroir/`, choisir la validation par **balise HTML**, coller la balise à l'endroit prévu dans `<head>` de `index.html`, publier, puis cliquer sur « Valider ».
2. Dans Search Console, menu **Sitemaps** : envoyer `sitemap.xml`. Puis **Inspection de l'URL** sur l'adresse du site → « Demander l'indexation ».
3. **Google Business Profile** ([business.google.com](https://business.google.com)) : à créer par la cliente avec son propre compte. Catégorie « Herboristerie », adresse à Zanguéra, téléphone, horaires, lien vers le site. C'est ce qui la fera apparaître sur Google Maps quand on cherche « herboriste Lomé ».
4. Plus tard : un nom de domaine à elle (par exemple `elixirduterroir.com` ou `.tg`) donnera un site plus facile à retenir et à référencer. Il faudra alors mettre à jour l'adresse canonique, `og:url`, les données structurées et `sitemap.xml`.

```
index.html      la page
css/style.css   la mise en forme
js/data.js      le contenu modifiable
js/main.js      l'affichage, les filtres et la fenêtre vidéo
img/            photo d'accueil, produits/, reseaux/ et videos/ (miniatures)
sitemap.xml     plan du site pour Google
```

## Réalisation

[DEKOPI GOLD](https://produits.pierredegboevi.com/)
