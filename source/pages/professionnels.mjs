/* Professionnels : ouverture plein cadre (réception au crépuscule), titre à gauche sur fond sombre ; six occasions ;
   formules sur devis en tableau ; le Grand banquet raconté ; avec ou sans alcool ; références ; carte d'appel. */
import { html, brut } from '../../outils/gabarit.mjs';

const VERRES = ["<svg class=\"bv\" viewBox=\"0 0 60 110\" aria-hidden=\"true\"><clipPath id=\"bv1\"><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54z\"/></clipPath><rect class=\"bv-vin\" x=\"0\" y=\"20\" width=\"60\" height=\"44\" clip-path=\"url(#bv1)\"/><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54zM30 60v40M18 104h24\" fill=\"none\" stroke=\"#1D1A17\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "<svg class=\"bv\" viewBox=\"0 0 60 110\" aria-hidden=\"true\"><clipPath id=\"bv2\"><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54z\"/></clipPath><rect class=\"bv-vin\" x=\"0\" y=\"20\" width=\"60\" height=\"44\" clip-path=\"url(#bv2)\"/><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54zM30 60v40M18 104h24\" fill=\"none\" stroke=\"#1D1A17\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "<svg class=\"bv\" viewBox=\"0 0 60 110\" aria-hidden=\"true\"><clipPath id=\"bv3\"><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54z\"/></clipPath><rect class=\"bv-vin\" x=\"0\" y=\"20\" width=\"60\" height=\"44\" clip-path=\"url(#bv3)\"/><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54zM30 60v40M18 104h24\" fill=\"none\" stroke=\"#1D1A17\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "<svg class=\"bv\" viewBox=\"0 0 60 110\" aria-hidden=\"true\"><clipPath id=\"bv4\"><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54z\"/></clipPath><rect class=\"bv-vin\" x=\"0\" y=\"20\" width=\"60\" height=\"44\" clip-path=\"url(#bv4)\"/><path d=\"M12 6C9 32 12 52 26 60h8c14-8 17-28 14-54zM30 60v40M18 104h24\" fill=\"none\" stroke=\"#1D1A17\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>"];

export const page = { cle: 'professionnels', fichier: 'professionnels', imagePartage: 'grok/pro-ouverture-1280.webp' };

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
  <ul data-anime="cascade">
    ${[1, 2, 3, 4, 5, 6].map((i) => html`<li><h3>${t(`o${i}t`)}</h3><p>${t('o' + i)}</p></li>`)}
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
    <h2 data-anime="lignes">${t('finT')}</h2>
    <p>${t('finTexte')}</p>
    <p class="bande-actions">${c.lien('contact', { ancre: 'devis', params: 'occasion=entreprise', classe: 'bouton bouton--clair', texte: t('finAction') })}<a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
};
