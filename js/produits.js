/* Commun à l'accueil (main.js) et à la page de vente (vente.js) : clés d'articles, choix du format, emplacement photo.
   À charger après data.js. */
const CLE_PANIER = 'elixir-panier-2';
/* Clé stable tirée du nom (et du format), pas de la position dans la liste : « Grow Max », petit format → grow-max_P */
const cleProduit = (p, o) => p.nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-') + (o ? `_${o.id}` : '');
const texteSur = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/* Le best-seller passe devant, le reste garde l'ordre de data.js */
const PRODUITS_TRIES = PRODUITS.map((p, i) => ({ p, i })).sort((a, b) => (b.p.meilleur ? 1 : 0) - (a.p.meilleur ? 1 : 0));

const choixFormat = (p, i) => (p.options ? `
  <fieldset class="v-formats"><legend class="v-cache">Format de ${texteSur(p.nom)}</legend>${p.options.map((o, n) => `
    <label><input type="radio" name="format-${i}" value="${cleProduit(p, o)}"${n === 0 ? ' checked' : ''}><span>${texteSur(o.nom)}</span></label>`).join('')}
  </fieldset>` : '');

/* Emplacement photo : la photo si « image » est rempli dans data.js, sinon une feuille et « Photo à venir » */
const photoProduit = (p) => `
  <div class="p-photo${p.image ? '' : ' vide'}">${p.image
    ? `<img src="${p.image}" alt="${texteSur(p.nom)}" loading="lazy" decoding="async">`
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19c3-4 6-7 10-10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Photo à venir</span>'}${p.meilleur ? '<b class="p-meilleur">Best-seller</b>' : ''}</div>`;

/* Barre de recherche : filtre les cartes [data-produit] déjà affichées, sans tenir compte des accents, des majuscules ni du pluriel.
   Elle regarde le nom, le format, la catégorie et « mots », pas les précautions : « enceinte » ne doit pas proposer
   un produit déconseillé aux femmes enceintes. À appeler une fois les cartes affichées. */
const simplifier = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
const MOTS_VIDES = new Set(['a', 'au', 'aux', 'd', 'de', 'des', 'du', 'et', 'l', 'la', 'le', 'les', 'pour', 'un', 'une']);
function activerRecherche() {
  const form = document.getElementById('recherche'), champ = document.getElementById('recherche-champ');
  const effacer = form.querySelector('[data-effacer]'), resultat = document.querySelector('[data-resultat]'), demander = document.querySelector('[data-demander]');
  const cartes = [...document.querySelectorAll('.p-grille [data-produit]')].map((el) => {
    const p = PRODUITS[el.dataset.produit];
    return { el, texte: ` ${simplifier([p.nom, p.format, p.categorie, p.mots, p.kit && 'kit traitement'].filter(Boolean).join(' '))}` };
  });
  /* Une rubrique = la grille, son titre et sa phrase, juste au-dessus */
  const rubriques = [...document.querySelectorAll('.p-grille')].map((grille) => {
    const bloc = [grille];
    for (let e = grille.previousElementSibling; e; e = e.previousElementSibling) { bloc.push(e); if (e.matches('.v-sous-titre')) break; }
    return { grille, bloc };
  });
  function filtrer() {
    const saisie = champ.value.trim();
    const tous = simplifier(saisie).split(' ').filter(Boolean), utiles = tous.filter((m) => !MOTS_VIDES.has(m));
    const mots = (utiles.length ? utiles : tous).map((m) => (m.length > 3 ? m.replace(/[sx]$/, '') : m));
    let n = 0;
    cartes.forEach(({ el, texte }) => { const oui = mots.every((m) => texte.includes(` ${m}`)); el.hidden = !oui; if (oui) n += 1; });
    rubriques.forEach(({ grille, bloc }) => { const vide = !grille.querySelector('[data-produit]:not([hidden])'); bloc.forEach((e) => { e.hidden = vide; }); });
    effacer.hidden = !champ.value;
    resultat.textContent = !saisie ? '' : n ? `${n} résultat${n > 1 ? 's' : ''} pour « ${saisie} »` : `Aucun produit trouvé pour « ${saisie} ».`;
    demander.hidden = n > 0;
    demander.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Bonjour Élixir du Terroir, je cherche : ${saisie}. Est-ce que vous l'avez ?`)}`;
  }
  const vider = () => { champ.value = ''; filtrer(); };
  champ.addEventListener('input', filtrer);
  form.addEventListener('submit', (e) => { e.preventDefault(); champ.blur(); }); /* ferme le clavier du téléphone */
  effacer.addEventListener('click', () => { vider(); champ.focus(); });
  /* Un lien du menu vers une rubrique cachée par la recherche : on réaffiche tout avant d'y aller */
  document.addEventListener('click', (e) => {
    const lien = e.target.closest('a[href^="#"]');
    const cible = lien && lien.hash.length > 1 && document.getElementById(lien.hash.slice(1));
    if (cible && cible.hidden) vider();
  }, true);
  filtrer(); /* le navigateur peut garder la saisie après un retour en arrière */
  addEventListener('pageshow', filtrer);
}
