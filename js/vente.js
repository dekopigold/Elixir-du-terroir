/* Page de vente (vente.html) : cartes produits construites depuis PRODUITS de js/data.js, panier,
   message WhatsApp avec la liste des produits, année du pied de page et retrait de l'annonce de la foire. */

(function () {
  const waLien = (message) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  const echapper = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ICONE = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  /* Prix écrit en texte dans data.js (ex. '10 000 F') : on garde les chiffres pour le total. null = prix sur WhatsApp. */
  const prixNombre = (p) => (p.prix ? Number(String(p.prix).replace(/\D/g, '')) || null : null);
  const formatF = (n) => `${new Intl.NumberFormat('fr-FR').format(n)} F`;

  /* ── Panier : { indexProduit: quantité }, gardé dans le navigateur s'il le permet ── */
  const CLE = 'elixir-panier';
  let panier = {};
  try { panier = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { panier = {}; }
  Object.keys(panier).forEach((i) => { if (!PRODUITS[i] || !(panier[i] > 0)) delete panier[i]; });
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) { /* navigation privée : le panier vit le temps de la page */ } };
  const nbArticles = () => Object.values(panier).reduce((a, b) => a + b, 0);

  function changer(i, delta) {
    const q = Math.max(0, Math.min(20, (panier[i] || 0) + delta));
    if (q) panier[i] = q; else delete panier[i];
    sauver();
    afficher();
  }

  /* ── Préparations ── */
  const liste = document.getElementById('vente-produits');
  liste.innerHTML = PRODUITS.map((p, i) => `
    <article class="product" id="vente-produit-${i + 1}" data-produit="${i}">
      ${p.image ? `<div class="product-visual photo" style="--img:url('${new URL(p.image, document.baseURI).href}')">
        <img src="${p.image}" alt="${echapper(p.nom)}" loading="lazy" decoding="async"></div>` : ''}
      <div class="product-body">
        <span class="chip" data-cat="${echapper(p.categorie)}">${echapper(p.categorie)}</span>
        <h3>${echapper(p.nom)}</h3>
        <p class="format">${echapper(p.format)}</p>
        <p>${echapper(p.texte)}</p>
        <div class="product-foot">
          <span class="price">${p.prix ? echapper(p.prix) : 'Prix sur WhatsApp'}</span>
          <button class="btn btn-wa btn-sm" type="button" data-ajouter="${i}">${ICONE('i-panier')}Ajouter au panier</button>
          <div class="v-qte" data-qte="${i}" hidden>
            <button type="button" data-moins="${i}" aria-label="Retirer un ${echapper(p.nom)}">−</button>
            <span aria-live="polite"><b data-n>0</b> au panier</span>
            <button type="button" data-plus="${i}" aria-label="Ajouter un ${echapper(p.nom)}">+</button>
          </div>
        </div>
      </div>
    </article>`).join('');

  const dlg = document.getElementById('panier');
  const ul = dlg.querySelector('[data-liste]');
  const envoyer = dlg.querySelector('[data-envoyer]');
  const ville = document.getElementById('panier-ville');

  function message() {
    const lignes = Object.entries(panier).map(([i, q]) => {
      const p = PRODUITS[i], n = prixNombre(p);
      return `- ${q} × ${p.nom} (${p.format})${n ? ` : ${formatF(n * q)}` : ''}`;
    });
    const total = totalConnu();
    const lieu = ville.value.trim();
    return [
      "Bonjour Élixir du Terroir, je souhaite commander :",
      ...lignes,
      ...(total ? [`Total produits : ${formatF(total)}`] : []),
      ...(lieu ? [`Livraison : ${lieu}`] : []),
      '',
      "Pouvez-vous me confirmer le prix, la livraison et les précautions ? Je paierai par Yas, Flooz ou en espèces.",
    ].join('\n');
  }

  /* Total seulement si chaque produit du panier a un prix écrit dans data.js */
  function totalConnu() {
    const e = Object.entries(panier);
    if (!e.length || e.some(([i]) => !prixNombre(PRODUITS[i]))) return null;
    return e.reduce((t, [i, q]) => t + prixNombre(PRODUITS[i]) * q, 0);
  }

  function afficher() {
    const n = nbArticles();
    document.querySelectorAll('[data-compte]').forEach((el) => { el.textContent = n; });
    document.querySelectorAll('.v-ouvrir-panier').forEach((b) => b.classList.toggle('plein', n > 0));
    document.querySelector('[data-barre-wa]').hidden = n > 0;
    document.querySelector('[data-barre-panier]').hidden = n === 0;

    PRODUITS.forEach((p, i) => {
      const q = panier[i] || 0;
      liste.querySelector(`[data-ajouter="${i}"]`).hidden = q > 0;
      const bloc = liste.querySelector(`[data-qte="${i}"]`);
      bloc.hidden = q === 0;
      bloc.querySelector('[data-n]').textContent = q;
    });

    ul.innerHTML = Object.entries(panier).map(([i, q]) => {
      const p = PRODUITS[i], prix = prixNombre(p);
      return `<li>
        ${p.image ? `<img src="${p.image}" alt="" width="56" height="56">` : '<span class="v-sans-img"></span>'}
        <div class="v-panier-info"><strong>${echapper(p.nom)}</strong><small>${echapper(p.format)} · ${prix ? formatF(prix * q) : 'prix sur WhatsApp'}</small></div>
        <div class="v-qte">
          <button type="button" data-moins="${i}" aria-label="Retirer un ${echapper(p.nom)}">−</button>
          <b>${q}</b>
          <button type="button" data-plus="${i}" aria-label="Ajouter un ${echapper(p.nom)}">+</button>
        </div>
      </li>`;
    }).join('');
    dlg.querySelector('[data-vide]').hidden = n > 0;
    dlg.querySelector('[data-vider]').hidden = n === 0;
    const total = totalConnu(), boite = dlg.querySelector('[data-total]');
    boite.hidden = !n;
    boite.innerHTML = total ? `<span>Total produits</span><strong>${formatF(total)}</strong>` : `<span>${n} article(s)</span><strong>Prix confirmé sur WhatsApp</strong>`;
    envoyer.setAttribute('aria-disabled', String(n === 0));
    envoyer.href = n ? waLien(message()) : '#';
  }

  /* ── Actions ── */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ajouter], [data-plus], [data-moins], .v-ouvrir-panier, [data-fermer], [data-vider]');
    if (!b) return;
    if (b.dataset.ajouter !== undefined) {
      changer(b.dataset.ajouter, 1);
      const nouveau = liste.querySelector(`[data-qte="${b.dataset.ajouter}"] [data-plus]`);
      if (nouveau) nouveau.focus();
      document.querySelectorAll('.v-ouvrir-panier').forEach((x) => { x.classList.remove('rebond'); void x.offsetWidth; x.classList.add('rebond'); });
    } else if (b.dataset.plus !== undefined) changer(b.dataset.plus, 1);
    else if (b.dataset.moins !== undefined) changer(b.dataset.moins, -1);
    else if (b.classList.contains('v-ouvrir-panier')) { if (dlg.showModal) dlg.showModal(); }
    else if (b.dataset.fermer !== undefined) dlg.close();
    else if (b.dataset.vider !== undefined) { panier = {}; sauver(); afficher(); }
  });
  envoyer.addEventListener('click', (e) => { if (!nbArticles()) e.preventDefault(); });
  ville.addEventListener('input', () => { if (nbArticles()) envoyer.href = waLien(message()); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  /* ── Liens WhatsApp simples avec message prérempli ── */
  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLien(a.dataset.wa); });
  afficher();
  /* Arrivée depuis l'icône du panier de l'accueil (vente.html#panier) : le panier s'ouvre */
  if (location.hash === '#panier' && dlg.showModal) dlg.showModal();

  /* ── Barre du bas (téléphone) : cachée tant que le bouton du haut est visible ── */
  const barre = document.querySelector('.v-barre');
  const boutonHaut = document.querySelector('.v-hero .btn-wa');
  if (boutonHaut && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => barre.classList.toggle('visible', !e.isIntersecting)).observe(boutonHaut);
  } else {
    barre.classList.add('visible');
  }

  /* ── Menu (téléphone) et ombre de la barre flottante, comme sur index.html ── */
  const nav = document.getElementById('nav');
  const toggle = document.querySelector('.nav-toggle');
  const reglerMenu = (ouvert) => {
    nav.classList.toggle('open', ouvert);
    toggle.setAttribute('aria-expanded', String(ouvert));
    toggle.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  toggle.addEventListener('click', () => reglerMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) reglerMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { reglerMenu(false); toggle.focus(); } });
  document.addEventListener('pointerdown', (e) => { if (nav.classList.contains('open') && !e.target.closest('#nav, .nav-toggle')) reglerMenu(false); });
  const entete = document.querySelector('.site-header');
  const marquer = () => entete.classList.toggle('scrolled', scrollY > 4);
  addEventListener('scroll', marquer, { passive: true });
  marquer();

  document.getElementById('annee').textContent = new Date().getFullYear();

  /* ── Annonce de la foire : retirée le 14 décembre 2026, comme sur index.html ── */
  if (new Date() >= new Date('2026-12-14T00:00:00')) {
    document.querySelectorAll('.annonce-foire').forEach((e) => e.remove());
  }
})();
