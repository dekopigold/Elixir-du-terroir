/* Chargé dans l'en-tête : marque la page « animée » avant le premier affichage, sauf si la personne
   a demandé moins de mouvement dans son système. Sans cette marque, aucune animation ne démarre. */
(function () {
  /* Menu déroulant : même marque et même largeur (data-bureau) que js/animations-pme.js, mais posée avant le premier
     affichage. Sinon les sous-liens s'affichent dans la barre puis disparaissent, et tout le menu se décale. */
  if (window.matchMedia && window.matchMedia('(min-width: 980px)').matches) document.documentElement.classList.add('ap-bureau');
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('anim');
})();
