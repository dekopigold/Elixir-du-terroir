/* Page de vente (vente.html) : cartes produits construites depuis PRODUITS de js/data.js, panier,
   message WhatsApp avec la liste des produits, vidéos TikTok les plus vues (PLANTES), visuels des réseaux (RESEAUX)
   et année du pied de page. */

(function () {
  const waLien = (message) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  const echapper = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ICONE = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const formatVues = (n) => new Intl.NumberFormat('fr-FR', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

  /* ── Articles : un par produit, ou un par format (« options »). Clé stable tirée du nom, pas de la position dans la liste. ── */
  const ARTICLES = {};
  PRODUITS.forEach((p) => {
    (p.options || [null]).forEach((o) => {
      ARTICLES[cleProduit(p, o)] = {
        p, nom: p.nom, detail: [p.format, o && o.nom].filter(Boolean).join(', '), prix: (o ? o.prix : p.prix) || null, aPartir: !!p.aPartir,
      };
    });
  });
  const montant = (a, q) => (a.prix ? `${a.aPartir ? 'à partir de ' : ''}${formatPrix(a.prix * q)}` : 'prix sur WhatsApp');

  /* ── Panier : { clé d'article: quantité }, gardé dans le navigateur s'il le permet ── */
  const CLE = CLE_PANIER;
  let panier = {};
  try { panier = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { panier = {}; }
  Object.keys(panier).forEach((k) => { if (!Object.hasOwn(ARTICLES, k) || !(panier[k] > 0)) delete panier[k]; });
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) { /* navigation privée : le panier vit le temps de la page */ } };
  const nbArticles = () => Object.values(panier).reduce((a, b) => a + b, 0);

  function changer(k, delta) {
    const q = Math.max(0, Math.min(20, (panier[k] || 0) + delta));
    if (q) panier[k] = q; else delete panier[k];
    sauver();
    afficher();
  }

  /* ── Prix et boutons du panier : les mêmes sur les cartes et dans les listes ── */
  const commande = (p) => `
    <span class="price" data-prix></span>
    <button class="btn btn-wa btn-sm" type="button" data-ajouter>${ICONE('i-panier')}<span>Ajouter<span class="v-long"> au panier</span></span></button>
    <div class="v-qte" data-qte hidden>
      <button type="button" data-moins aria-label="Retirer un ${echapper(p.nom)}">−</button>
      <span aria-live="polite"><b data-n>0</b> au panier</span>
      <button type="button" data-plus aria-label="Ajouter un ${echapper(p.nom)}">+</button>
    </div>`;

  /* ── Préparations décrites (« texte ») : grandes cartes, best-seller en premier ── */
  document.getElementById('vente-produits').innerHTML = PRODUITS_TRIES.filter(({ p }) => p.texte).map(({ p, i }) => `
    <article class="product" id="vente-produit-${i + 1}" data-produit="${i}">
      ${p.image ? `<div class="product-visual photo" style="--img:url('${new URL(p.image, document.baseURI).href}')">
        <img src="${p.image}" alt="${echapper(p.nom)}" loading="lazy" decoding="async"></div>` : photoProduit({ ...p, meilleur: false })}
      <div class="product-body">
        <span class="chip" data-cat="${echapper(p.categorie)}">${echapper(p.categorie)}</span>
        <h3>${echapper(p.nom)}</h3>
        ${p.format ? `<p class="format">${echapper(p.format)}</p>` : ''}
        <p>${echapper(p.texte)}</p>
        ${choixFormat(p, i)}
        <div class="product-foot">${commande(p)}</div>
      </div>
    </article>`).join('');

  /* ── Autres produits, atikédi, puis traitements et kits : listes compactes ── */
  const ligne = ({ p, i }) => `
    <li class="v-ligne" id="vente-produit-${i + 1}" data-produit="${i}">
      ${photoProduit(p)}
      <div class="v-ligne-nom"><h4>${echapper(p.nom)}</h4>${p.note ? `<p>${echapper(p.note)}</p>` : ''}${choixFormat(p, i)}</div>
      <div class="v-ligne-pied">${commande(p)}</div>
    </li>`;
  document.getElementById('vente-autres').innerHTML = PRODUITS_TRIES.filter(({ p }) => !p.texte && !p.kit && !p.atikedi).map(ligne).join('');
  document.getElementById('vente-atikedi').innerHTML = PRODUITS_TRIES.filter(({ p }) => p.atikedi).map(ligne).join('');
  document.getElementById('vente-kits').innerHTML = PRODUITS_TRIES.filter(({ p }) => p.kit).map(ligne).join('');
  const blocs = [...document.querySelectorAll('[data-produit]')];
  const cleDuBloc = (bloc) => {
    const choisi = bloc.querySelector('.v-formats input:checked');
    return choisi ? choisi.value : cleProduit(PRODUITS[bloc.dataset.produit]);
  };
  document.addEventListener('change', (e) => { if (e.target.closest('.v-formats')) afficher(); });

  /* ── Vu sur TikTok : les 4 vidéos les plus vues ── */
  const blocVideos = document.getElementById('vente-videos');
  if (blocVideos && typeof PLANTES !== 'undefined') {
    blocVideos.innerHTML = [...PLANTES].sort((a, b) => b.vues - a.vues).slice(0, 4).map((v) => `
      <article class="v-video">
        <button class="thumb" type="button" data-video="${v.id}" data-titre="${echapper(v.titre)}" aria-label="Voir la vidéo : ${echapper(v.titre)}">
          <img src="img/videos/${v.id}.jpg" alt="" loading="lazy" decoding="async">
          <span class="thumb-play">${ICONE('i-play')}</span>
          <span class="thumb-vues">${ICONE('i-play')}${formatVues(v.vues)} vues</span>
        </button>
        <h3>${echapper(v.titre)}</h3>
      </article>`).join('');
  }

  /* ── Visuels publiés sur Facebook et Instagram ── */
  const blocReseaux = document.getElementById('vente-reseaux');
  if (blocReseaux && typeof RESEAUX !== 'undefined') {
    blocReseaux.innerHTML = RESEAUX.map((r) => `
      <a class="post" href="${r.lien}" target="_blank" rel="noopener" aria-label="Voir la publication sur ${r.reseau}">
        <img src="${r.image}" alt="${echapper(r.alt)}" loading="lazy" decoding="async">
        <span class="post-reseau">${ICONE(r.reseau === 'Instagram' ? 'i-ig' : 'i-fb')}${r.reseau}</span>
      </a>`).join('');
  }

  /* ── Fenêtre vidéo (lecteur officiel TikTok, chargé seulement au clic), comme sur index.html ── */
  const modale = document.getElementById('video-modal');
  const lecteur = document.getElementById('video-player');
  function ouvrirVideo(id, titre) {
    document.getElementById('video-titre').textContent = titre;
    document.getElementById('video-lien').href = `${SITE.tiktok}/video/${id}`;
    document.getElementById('video-wa').href = waLien(`Bonjour, j'ai vu votre vidéo « ${titre} » sur votre page de commande. J'aimerais un conseil.`);
    lecteur.innerHTML = `<iframe src="https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0&description=1&music_info=0" title="${echapper(titre)}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    if (typeof modale.showModal === 'function') modale.showModal();
    else window.open(`${SITE.tiktok}/video/${id}`, '_blank', 'noopener');
  }
  if (modale) {
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-video]');
      if (b) ouvrirVideo(b.dataset.video, b.dataset.titre);
    });
    modale.querySelector('.modal-close').addEventListener('click', () => modale.close());
    modale.addEventListener('click', (e) => { if (e.target === modale) modale.close(); });
    modale.addEventListener('close', () => { lecteur.innerHTML = ''; });
  }

  /* ── Message bref « ajouté au panier », avec un lien vers le panier ── */
  const toast = document.querySelector('.v-toast');
  let minuterie;
  function annoncer(nom) {
    if (!toast) return;
    toast.querySelector('[data-toast-texte]').textContent = `${nom} ajouté au panier`;
    toast.classList.add('visible');
    clearTimeout(minuterie);
    minuterie = setTimeout(() => toast.classList.remove('visible'), 3500);
  }

  const dlg = document.getElementById('panier');
  const ul = dlg.querySelector('[data-liste]');
  const envoyer = dlg.querySelector('[data-envoyer]');
  const ville = document.getElementById('panier-ville');

  /* ── Position du client (facultative) : demandée seulement quand il touche le bouton, avec l'accord du navigateur.
     Gardée le temps de la page, jamais enregistrée ; elle part uniquement dans le message WhatsApp. ── */
  let position = null;
  const boutonPos = dlg.querySelector('[data-position]');
  const textePos = dlg.querySelector('[data-position-texte]');
  const etatPos = dlg.querySelector('[data-position-etat]');
  const dire = (txt, cls) => { etatPos.textContent = txt; etatPos.className = `v-position-etat${cls ? ` ${cls}` : ''}`; };
  if (!('geolocation' in navigator) || !window.isSecureContext) {
    boutonPos.hidden = true;
    etatPos.hidden = true;
  } else {
    boutonPos.addEventListener('click', () => {
      if (position) { /* deuxième appui : on retire la position */
        position = null;
        boutonPos.classList.remove('ok');
        textePos.textContent = 'Partager ma position pour la livraison';
        dire("Position retirée du message.");
        if (nbArticles()) envoyer.href = waLien(message());
        return;
      }
      boutonPos.disabled = true;
      textePos.textContent = 'Recherche de votre position…';
      navigator.geolocation.getCurrentPosition((p) => {
        position = { lat: p.coords.latitude.toFixed(6), lng: p.coords.longitude.toFixed(6), precision: Math.max(1, Math.round(p.coords.accuracy)) };
        boutonPos.disabled = false;
        boutonPos.classList.add('ok');
        textePos.textContent = 'Position ajoutée · retirer';
        dire(`Position ajoutée au message (à ${position.precision} m près). Touchez « Commander sur WhatsApp » pour l'envoyer.`, 'ok');
        if (nbArticles()) envoyer.href = waLien(message());
      }, (err) => {
        boutonPos.disabled = false;
        textePos.textContent = 'Partager ma position pour la livraison';
        dire(err.code === 1
          ? "Position refusée. Ce n'est pas grave : indiquez votre quartier ci-dessus, ou envoyez votre position directement dans WhatsApp."
          : "Position introuvable pour l'instant. Indiquez votre quartier ci-dessus, ou envoyez votre position dans WhatsApp.", 'erreur');
      }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
    });
  }

  function message() {
    const lignes = Object.entries(panier).map(([k, q]) => {
      const a = ARTICLES[k];
      return `- ${q} × ${a.nom}${a.detail ? ` (${a.detail})` : ''}${a.prix ? ` : ${montant(a, q)}` : ' : prix à confirmer'}`;
    });
    const total = totalConnu();
    const lieu = ville.value.trim();
    return [
      "Bonjour Élixir du Terroir, je souhaite commander :",
      ...lignes,
      ...(total ? [`Total produits : ${total}${resteAConfirmer() ? ', sans les articles au prix à confirmer' : ''}`] : []),
      ...(lieu ? [`Livraison : ${lieu}`] : []),
      ...(position ? [`Ma position : https://maps.google.com/?q=${position.lat},${position.lng} (à ${position.precision} m près)`] : []),
      '',
      "Pouvez-vous me confirmer la commande, la livraison et les précautions ? Je paierai par Yas, Flooz ou en espèces.",
    ].join('\n');
  }

  /* Total en texte des articles qui ont un prix (null si aucun n'en a) ; « à partir de » si l'un d'eux est un minimum */
  function totalConnu() {
    const e = Object.entries(panier).map(([k, q]) => [ARTICLES[k], q]).filter(([a]) => a.prix);
    if (!e.length) return null;
    return `${e.some(([a]) => a.aPartir) ? 'à partir de ' : ''}${formatPrix(e.reduce((t, [a, q]) => t + a.prix * q, 0))}`;
  }

  /* Vrai si un article du panier n'a pas encore de prix : il n'est pas compté dans le total */
  const resteAConfirmer = () => Object.keys(panier).some((k) => !ARTICLES[k].prix);

  function afficher() {
    const n = nbArticles();
    document.querySelectorAll('[data-compte]').forEach((el) => { el.textContent = n; });
    document.querySelectorAll('.v-ouvrir-panier').forEach((b) => b.classList.toggle('plein', n > 0));
    document.querySelector('[data-barre-wa]').hidden = n > 0;
    document.querySelector('[data-barre-panier]').hidden = n === 0;

    blocs.forEach((bloc) => {
      const k = cleDuBloc(bloc), q = panier[k] || 0, prix = montant(ARTICLES[k], 1);
      bloc.querySelector('[data-prix]').textContent = prix[0].toUpperCase() + prix.slice(1);
      ['ajouter', 'moins', 'plus'].forEach((a) => { bloc.querySelector(`[data-${a}]`).dataset[a] = k; });
      bloc.querySelector('[data-ajouter]').hidden = q > 0;
      bloc.querySelector('[data-qte]').hidden = q === 0;
      bloc.querySelector('[data-n]').textContent = q;
    });

    ul.innerHTML = Object.entries(panier).map(([k, q]) => {
      const a = ARTICLES[k], nom = echapper(a.nom + (a.detail ? `, ${a.detail}` : ''));
      return `<li>
        ${a.p.image ? `<img src="${a.p.image}" alt="" width="56" height="56">` : `<span class="v-sans-img">${ICONE('i-leaf2')}</span>`}
        <div class="v-panier-info"><strong>${echapper(a.nom)}</strong><small>${a.detail ? `${echapper(a.detail)} · ` : ''}${montant(a, q)}</small></div>
        <div class="v-qte">
          <button type="button" data-moins="${k}" aria-label="Retirer un ${nom}">−</button>
          <b>${q}</b>
          <button type="button" data-plus="${k}" aria-label="Ajouter un ${nom}">+</button>
        </div>
      </li>`;
    }).join('');
    dlg.querySelector('[data-vide]').hidden = n > 0;
    dlg.querySelector('[data-vider]').hidden = n === 0;
    const total = totalConnu(), boite = dlg.querySelector('[data-total]');
    boite.hidden = !n;
    boite.innerHTML = total ? `<span>Total produits</span><strong>${total}</strong>${resteAConfirmer() ? '<small>Sans les articles dont le prix est donné sur WhatsApp.</small>' : ''}` : `<span>${n} article(s)</span><strong>Prix confirmé sur WhatsApp</strong>`;
    envoyer.setAttribute('aria-disabled', String(n === 0));
    envoyer.href = n ? waLien(message()) : '#';
  }

  /* ── Actions ── */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ajouter], [data-plus], [data-moins], .v-ouvrir-panier, [data-fermer], [data-vider]');
    if (!b) return;
    if (b.dataset.ajouter !== undefined) {
      const k = b.dataset.ajouter, bloc = b.closest('[data-produit]');
      changer(k, 1);
      annoncer(ARTICLES[k].nom);
      bloc.querySelector('[data-plus]').focus();
      document.querySelectorAll('.v-ouvrir-panier').forEach((x) => { x.classList.remove('rebond'); void x.offsetWidth; x.classList.add('rebond'); });
    } else if (b.dataset.plus !== undefined) changer(b.dataset.plus, 1);
    else if (b.dataset.moins !== undefined) changer(b.dataset.moins, -1);
    else if (b.classList.contains('v-ouvrir-panier')) { if (toast) toast.classList.remove('visible'); if (dlg.showModal) dlg.showModal(); }
    else if (b.dataset.fermer !== undefined) dlg.close();
    else if (b.dataset.vider !== undefined) { panier = {}; sauver(); afficher(); }
  });
  envoyer.addEventListener('click', (e) => { if (!nbArticles()) e.preventDefault(); });
  ville.addEventListener('input', () => { if (nbArticles()) envoyer.href = waLien(message()); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  /* ── Liens WhatsApp simples avec message prérempli ── */
  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLien(a.dataset.wa); });
  afficher();
  /* Arrivée depuis un bouton « Commander » de l'accueil (vente.html?ajouter=miel) : l'article est ajouté et le panier s'ouvre.
     L'adresse est nettoyée pour ne pas l'ajouter une deuxième fois si la page est rechargée. */
  const demande = new URLSearchParams(location.search).get('ajouter');
  if (demande !== null) {
    history.replaceState(null, '', location.pathname);
    if (Object.hasOwn(ARTICLES, demande)) {
      changer(demande, 1);
      if (dlg.showModal) dlg.showModal();
    }
  }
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
})();
