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
