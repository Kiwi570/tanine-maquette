/* Particuliers : grand titre puis bandeau panoramique (verger) avec le prix d'appel en très grand ; occasions ;
   les trois formules en fiches ; ce qui est compris ; mariages ; avis ; bande d'appel courte. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'particuliers', fichier: 'particuliers', imagePartage: 'grok/particuliers-ouverture-1280.webp' };

/* v3 : pictogrammes dessinés au trait à l'arrivée (pathLength), avec une touche rose qui se remplit. */
const ic = (d, effet = '') => brut(`<svg viewBox="0 0 48 48" aria-hidden="true"${effet ? ` data-effet="${effet}"` : ''}>${d}</svg>`);
const icones = [
  ic('<path class="pv-vin" d="M9 18h16v6H9z"/><path pathLength="1" d="M4 34V14a3 3 0 0 1 3-3h24l6 9 6 3v11z"/><circle pathLength="1" cx="13" cy="36" r="4"/><circle pathLength="1" cx="35" cy="36" r="4"/><path pathLength="1" d="M8 17h18v8H8z"/>', 'compris'),
  ic('<path class="pv-vin" d="M15 12h18c0 5-3 9-9 10-6-1-9-5-9-10z"/><path pathLength="1" d="M14 4h20c1 10-2 17-10 18C16 21 13 14 14 4z"/><path pathLength="1" d="M24 22v18M16 44h16"/>'),
  ic('<path class="pv-vin" d="M10 22h28v5H10z"/><path pathLength="1" d="M6 40h36"/><path pathLength="1" d="M10 40V22h28v18"/><path pathLength="1" d="M16 22V12h16v10"/>'),
  ic('<path class="pv-vin" d="M12.5 28h23L34 40H14z"/><path pathLength="1" d="M10 8h28l-4 32H14z"/><path pathLength="1" d="M12 20h24"/>'),
  ic('<circle class="pv-vin" cx="26" cy="24" r="3"/><rect pathLength="1" x="6" y="18" width="36" height="16" rx="8"/><circle pathLength="1" cx="16" cy="26" r="2"/><circle pathLength="1" cx="33" cy="28" r="2"/>'),
];

/* v3 : deux verres qui trinquent dans la bande d'appel (une fois à l'arrivée, puis au survol). */
const verreTq = (x) => `<path class="tq-vin" d="M${x - 11.5} 22h23c0 10-4 17-11.5 19-7.5-2-11.5-9-11.5-19z"/><path class="tq-trait" d="M${x - 13} 10h26c2 18-3 30-13 32-10-2-15-14-13-32zM${x} 42v32M${x - 10} 76h20"/>`;
const TRINQUER = brut(`<svg class="trinquer" viewBox="0 0 120 84" aria-hidden="true" data-effet="trinquer"><g class="tq-g">${verreTq(33)}</g><g class="tq-d">${verreTq(87)}</g><g class="tq-eclat"><path d="M60 6V-2M51 8l-5-6M69 8l5-6"/></g></svg>`);

export default (c) => {
  const t = (k) => c.t(`particuliers.${k}`);
  const photos = { 'bar-a-vins': ['bouquet-michel', '47% 56%'], degustation: ['soiree-fiches', '62% 40%'], 'grand-banquet': ['bar-verres', '52% 30%'] };
  return html`
<section class="page-ouv po-bandeau" id="debut">
  <div class="conteneur po-tete">
    <p class="surtitre" data-anime="gsap">${t('surtitre')}</p>
    <h1 data-anime="gsap"><span class="ligne-masque"><span class="po-ligne">${t('titre1')}</span></span><span class="ligne-masque"><span class="po-ligne">${t('titre2')}</span></span></h1>
    <div class="po-colonne">
      <p class="po-intro masque-ecran-bas" data-anime="gsap">${t('intro')}</p>
      <div class="po-actions" data-anime="gsap">
        ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: t('action'), attrs: 'data-action-principale' })}
        <p class="po-info" data-info-cle>${t('info')}</p>
      </div>
    </div>
  </div>
  <div class="po-bande">
    ${c.media({ nom: 'grok/particuliers-ouverture', alt: 'Longue table de fête dressée dans un verger au coucher du soleil (illustration)', cadrage: '50% 60%', priorite: true, classe: 'po-bande-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
    <p class="po-prix" data-prix><small>${t('prixAvant')}</small><span>${t('prix')}</span><small>${t('prixApres')}</small></p>
  </div>
</section>

<section class="occasions conteneur" id="occasions">
  <h2 data-anime="lignes">${t('occasionsT')}</h2>
  <ul class="occasions-liste">
    ${[1, 2, 3, 4, 5, 6, 7].map((i) => html`<li${i === 1 ? brut(' data-effet="occasions"') : ''} style="--r:${[-6, 4, -3, 7, -5, 3, -4][i - 1]}">${t('o' + i)}</li>`)}
  </ul>
  <p class="occasions-texte" data-anime>${t('occasionsTexte')}</p>
</section>

<section class="fiches" id="formules">
  <div class="conteneur">
    <h2 data-anime="lignes">${t('formulesT')}</h2>
    ${c.donnees.formules.map((f, i) => html`<article class="fiche${i % 2 ? ' fiche--inverse' : ''}" id="${f.id}">
      ${c.media({ nom: photos[f.id][0], alt: c.donnees.images[photos[f.id][0]].alt, cadrage: photos[f.id][1], classe: 'fiche-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
      <div class="fiche-texte">
        <h3>${f.nom}</h3>
        <p class="fiche-prix" data-prix><small>${f.avant}</small> <span data-compteur="${parseInt(f.prix, 10)}">${parseInt(f.prix, 10)}</span>&nbsp;€ <small>${f.unite}</small></p>
        <p class="fiche-phrase">${f.phrase}</p>
        <dl class="fiche-faits">
          <div><dt>${t('invites')}</dt><dd>${f.invites}</dd></div>
          <div><dt>${t('vins')}</dt><dd>${f.vins}</dd></div>
          <div><dt>${t('duree')}</dt><dd>${f.duree}</dd></div>
        </dl>
        <p>${f.detail}</p>
        <p class="fiche-options"><strong>${t('options')}</strong> ${f.options}</p>
        ${c.lien('contact', { ancre: 'devis', params: 'formule=' + f.id, classe: 'lien-fleche', texte: t('demander') })}
      </div>
    </article>`)}
  </div>
</section>

<section class="compris" id="compris">
  <div class="conteneur">
    <h2 data-anime="lignes">${t('comprisT')}</h2>
    <ul class="compris-liste" data-anime="cascade" data-pictos>
      ${[1, 2, 3, 4, 5].map((i) => html`<li><span class="compris-icone picto">${icones[i - 1]}</span><h3>${t(`c${i}t`)}</h3><p>${t('c' + i)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="mariage conteneur" id="mariage">
  ${c.media({ nom: 'grok/vin-d-honneur', alt: "Vin d'honneur en plein air : coupes de champagne sur une table vert d'eau (illustration)", classe: 'mariage-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}
  <div>
    <h2 data-anime="lignes">${t('mariageT')}</h2>
    <p data-anime>${t('mariage')}</p>
    <p data-anime>${c.lien('contact', { ancre: 'devis', params: 'formule=bar-a-vins&occasion=mariage', classe: 'lien-fleche', texte: t('mariageLien') })}</p>
  </div>
</section>

<section class="avis-court" id="avis">
  <div class="conteneur">
    <h2 data-anime="lignes">${t('avisT')}</h2>
    <ul data-anime="cascade">
      ${[1, 2, 3].map((i) => html`<li><blockquote><p>«&nbsp;${t('a' + i)}&nbsp;»</p></blockquote><p class="avis-nom">${t(`a${i}n`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="bande-appel" id="appel">
  <div class="conteneur bande-grille">
    ${TRINQUER}
    <div><h2 data-anime="lignes">${t('finT')}</h2><p>${t('finTexte')}</p></div>
    <p class="bande-actions">${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: t('finAction') })}<a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
};
