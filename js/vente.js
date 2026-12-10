/* Page de vente (vente.html) : cartes produits construites depuis PRODUITS de js/data.js,
   liens WhatsApp avec message prérempli, année du pied de page et retrait de l'annonce de la foire. */

(function () {
  const waLien = (message) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  const echapper = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  /* ── Préparations ── */
  const liste = document.getElementById('vente-produits');
  if (liste) {
    liste.innerHTML = PRODUITS.map((p) => `
      <article class="product">
        ${p.image ? `<div class="product-visual photo" style="--img:url('${new URL(p.image, document.baseURI).href}')">
          <img src="${p.image}" alt="${echapper(p.nom)}" loading="lazy" decoding="async"></div>` : ''}
        <div class="product-body">
          <span class="chip" data-cat="${echapper(p.categorie)}">${echapper(p.categorie)}</span>
          <h3>${echapper(p.nom)}</h3>
          <p class="format">${echapper(p.format)}</p>
          <p>${echapper(p.texte)}</p>
          <div class="product-foot">
            <span class="price">${p.prix ? echapper(p.prix) : 'Prix sur WhatsApp'}</span>
            <a class="btn btn-wa btn-sm" href="${waLien(`Bonjour Élixir du Terroir, je viens de votre page de commande. Je voudrais commander « ${p.nom} ».`)}"><svg aria-hidden="true"><use href="#i-wa"/></svg>Commander</a>
          </div>
        </div>
      </article>`).join('');
  }

  /* ── Liens WhatsApp avec message prérempli ── */
  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLien(a.dataset.wa); });

  /* ── Barre de commande (téléphone) : cachée tant que le bouton du haut est visible ── */
  const barre = document.querySelector('.v-barre');
  const boutonHaut = document.querySelector('.v-hero .btn-wa');
  if (barre && boutonHaut && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => barre.classList.toggle('visible', !e.isIntersecting)).observe(boutonHaut);
  } else if (barre) {
    barre.classList.add('visible');
  }

  document.getElementById('annee').textContent = new Date().getFullYear();

  /* ── Annonce de la foire : retirée le 14 décembre 2026, comme sur index.html ── */
  if (new Date() >= new Date('2026-12-14T00:00:00')) {
    document.querySelectorAll('.annonce-foire').forEach((e) => e.remove());
  }
})();
