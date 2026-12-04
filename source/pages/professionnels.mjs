/* Professionnels : ouverture plein cadre (réception au crépuscule), titre à gauche sur fond sombre ; six occasions ;
   formules sur devis en tableau ; le Grand banquet raconté ; avec ou sans alcool ; références ; carte d'appel. */
import { html, brut } from '../../outils/gabarit.mjs';

const VERRES = ["<svg class=\"bv\" viewBox=\"0 0 60 110\" aria-hidden=\"true\"><clipPath id=\"bv1\"><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54z\"/></clipPath><rect class=\"bv-vin\" x=\"0\" y=\"20\" width=\"60\" height=\"44\" clip-path=\"url(#bv1)\"/><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54zM30 60v40M18 104h24\" fill=\"none\" stroke=\"#1D1A17\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "<svg class=\"bv\" viewBox=\"0 0 60 110\" aria-hidden=\"true\"><clipPath id=\"bv2\"><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54z\"/></clipPath><rect class=\"bv-vin\" x=\"0\" y=\"20\" width=\"60\" height=\"44\" clip-path=\"url(#bv2)\"/><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54zM30 60v40M18 104h24\" fill=\"none\" stroke=\"#1D1A17\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "<svg class=\"bv\" viewBox=\"0 0 60 110\" aria-hidden=\"true\"><clipPath id=\"bv3\"><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54z\"/></clipPath><rect class=\"bv-vin\" x=\"0\" y=\"20\" width=\"60\" height=\"44\" clip-path=\"url(#bv3)\"/><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54zM30 60v40M18 104h24\" fill=\"none\" stroke=\"#1D1A17\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "<svg class=\"bv\" viewBox=\"0 0 60 110\" aria-hidden=\"true\"><clipPath id=\"bv4\"><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54z\"/></clipPath><rect class=\"bv-vin\" x=\"0\" y=\"20\" width=\"60\" height=\"44\" clip-path=\"url(#bv4)\"/><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54zM30 60v40M18 104h24\" fill=\"none\" stroke=\"#1D1A17\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>"];

export const page = { cle: 'professionnels', fichier: 'professionnels', imagePartage: 'grok/pro-ouverture-1280.webp' };

/* v3 : un pictogramme dessiné au trait par occasion (même geste que les promesses de l'accueil). */
const pic = (d, effet = '') => brut(`<svg viewBox="0 0 48 48" aria-hidden="true"${effet ? ` data-effet="${effet}"` : ''}>${d}</svg>`);
const PICTOS = [
  pic('<path class="pv-vin" d="M9 11h10c0 4-2 7-5 8-3-1-5-4-5-8z"/><path class="pv-vin" d="M29 11h10c0 4-2 7-5 8-3-1-5-4-5-8z"/><path pathLength="1" d="M8 6h12c1 8-2 13-6 14-4-1-7-6-6-14z"/><path pathLength="1" d="M14 20v14M9 38h10"/><path pathLength="1" d="M28 6h12c1 8-2 13-6 14-4-1-7-6-6-14z"/><path pathLength="1" d="M34 20v14M29 38h10"/><path pathLength="1" d="M24 6V2M20 7l-2-3M28 7l2-3"/>', 'pro-pictos'),
  pic('<path class="pv-vin" d="M15 30h18v11a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z"/><path pathLength="1" d="M20 4h8v9c0 3 6 5 6 12v17a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V25c0-7 6-9 6-12z"/><path pathLength="1" d="M24 26l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z"/>'),
  pic('<path class="pv-vin" d="M9 18h16v6H9z"/><path pathLength="1" d="M4 34V14a3 3 0 0 1 3-3h24l6 9 6 3v11z"/><circle pathLength="1" cx="13" cy="36" r="4"/><circle pathLength="1" cx="35" cy="36" r="4"/><path pathLength="1" d="M8 17h18v8H8z"/>'),
  pic('<path class="pv-vin" d="M15 10h18v4a9 9 0 0 1-18 0z"/><path pathLength="1" d="M14 6h20v8a10 10 0 0 1-20 0z"/><path pathLength="1" d="M14 9H8a6 6 0 0 0 6 8M34 9h6a6 6 0 0 1-6 8"/><path pathLength="1" d="M24 24v8M18 32h12v8H18zM15 40h18"/>'),
  pic('<path class="pv-vin" d="M11 26h26c-1 7-7 13-13 12-6 1-12-5-13-12z"/><path pathLength="1" d="M24 14c-4-4-14-3-14 9 0 9 7 17 14 15 7 2 14-6 14-15 0-12-10-13-14-9z"/><path pathLength="1" d="M24 14c0-4 2-7 5-8"/><path pathLength="1" d="M25 10c3-3 8-2 9 0-3 3-7 2-9 0z"/>'),
  pic('<path class="pv-vin" d="M22 20h4v20h-4z"/><path pathLength="1" d="M8 20h32v20H8z"/><path pathLength="1" d="M6 14h36v6H6z"/><path pathLength="1" d="M24 14c-4-6-10-6-10-2s6 2 10 2c4 0 10 2 10-2s-6-4-10 2z"/>'),
];

export default (c) => {
  const t = (k) => c.t(`pro.${k}`);
  const f = c.donnees.formules;
  return html`
<section class="page-ouv po-plein" id="debut">
  ${c.media({ nom: 'grok/pro-ouverture', alt: "Réception d'entreprise à la tombée du jour dans la cour d'un manoir (illustration)", cadrage: '60% 50%', priorite: true, classe: 'po-plein-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur po-plein-texte">
    <p class="surtitre" data-anime="gsap">${t('surtitre')}</p>
    <h1 data-anime="gsap"><span class="ligne-masque"><span class="po-ligne">${t('titre1')}</span></span><span class="ligne-masque"><span class="po-ligne">${t('titre2')}</span></span></h1>
    <p class="po-intro masque-ecran-bas" data-anime="gsap">${t('intro')}</p>
    <div class="po-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'devis', params: 'occasion=entreprise', classe: 'bouton bouton--clair', texte: t('action'), attrs: 'data-action-principale' })}
      <p class="po-info" data-info-cle>${t('info')}</p>
    </div>
  </div>
</section>

<section class="pro-occasions conteneur" id="occasions">
  <h2 data-anime="lignes">${t('occasionsT')}</h2>
  <ul data-anime="cascade" data-pictos>
    ${[1, 2, 3, 4, 5, 6].map((i) => html`<li><span class="pro-picto picto">${PICTOS[i - 1]}</span><h3>${t(`o${i}t`)}</h3><p>${t('o' + i)}</p></li>`)}
  </ul>
</section>

<section class="pro-formules" id="formules">
  <div class="conteneur pro-formules-grille">
    <div>
      <h2 data-anime="lignes">${t('formulesT')}</h2>
      <p data-anime>${t('formulesTexte')}</p>
      ${c.media({ nom: 'terrasse-pro', alt: c.donnees.images['terrasse-pro'].alt, classe: 'pro-formules-media', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <table class="tableau stack" data-anime>
      <thead><tr><th scope="col">${t('colFormule')}</th><th scope="col">${t('colInvites')}</th><th scope="col">${t('colVins')}</th><th scope="col">${t('colDuree')}</th></tr></thead>
      <tbody>${f.map((x) => html`<tr><th scope="row">${c.lien('contact', { ancre: 'devis', params: 'formule=' + x.id + '&occasion=entreprise', texte: x.nom })}</th><td data-l="${t('colInvites')}">${x.invites}</td><td data-l="${t('colVins')}">${x.vins}</td><td data-l="${t('colDuree')}">${x.duree}</td></tr>`)}</tbody>
    </table>
  </div>
</section>

<section class="banquet" id="grand-banquet">
  <div class="conteneur banquet-grille">
    ${c.media({ nom: 'grok/grand-banquet', alt: 'Quatre verres, fiches de score et crayons sur une nappe noire (illustration)', classe: 'banquet-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${t('banquetT')}</h2>
      <p data-anime>${t('banquet')}</p>
      <ol class="banquet-verres">${[1, 2, 3, 4].map((i) => html`<li${i === 1 ? brut(' data-effet="banquet"') : ''}>${brut(VERRES[i - 1])}<span>${t('b' + i)}</span></li>`)}</ol>
      <p data-anime>${c.lien('contact', { ancre: 'devis', params: 'formule=grand-banquet&occasion=entreprise', classe: 'lien-fleche', texte: t('banquetLien') })}</p>
    </div>
  </div>
</section>

<section class="sans conteneur" id="sans-alcool">
  <div class="sans-texte">
    <h2 data-anime="lignes">${t('sansT')}</h2>
    <p data-anime>${t('sans')}</p>
    <div class="sans-encart" data-anime><h3>${t('finAnneeT')}</h3><p>${t('finAnnee')}</p></div>
  </div>
  ${c.media({ nom: 'tente-pro', alt: c.donnees.images['tente-pro'].alt, classe: 'sans-media', sizes: '(max-width: 760px) 60vw, 22vw', attrs: 'data-fx="parallaxe"' })}
</section>

<section class="refs" id="references">
  <div class="conteneur">
    <h2 data-anime="lignes">${t('refsT')}</h2>
    <ul class="refs-liste" data-anime="cascade">${[1, 2, 3].map((i) => html`<li><h3>${t(`r${i}t`)}</h3><p>${t('r' + i)}</p></li>`)}</ul>
    <ul class="refs-logos" data-anime="cascade">
      ${['logo-esa', 'logo-atelier-lunettes', 'logo-honeywell', 'logo-banque-postale'].map((n) => html`<li><img src="/assets/images/${n}-640.webp" alt="${c.donnees.images[n].alt}" loading="lazy" width="320" height="200"></li>`)}
    </ul>
  </div>
</section>

<section class="carte-appel conteneur" id="appel">
  <div class="carte-appel-boite">
    <div class="carte-appel-texte">
      <h2 data-anime="lignes">${t('finT')}</h2>
      <p>${t('finTexte')}</p>
      <p class="bande-actions">${c.lien('contact', { ancre: 'devis', params: 'occasion=entreprise', classe: 'bouton bouton--clair', texte: t('finAction') })}<a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
    <div class="carte-appel-verre" aria-hidden="true">
      <div class="logo-verre logo-verre--clair" data-remplir>
        <img class="logo-verre-trait" src="/assets/images/logo-tanine-clair.png" alt="" width="640" height="312" loading="lazy">
        <span class="logo-verre-vin" data-effet="verre-pro"></span><span class="logo-verre-coeur"></span>
      </div>
    </div>
  </div>
</section>
`;
};
