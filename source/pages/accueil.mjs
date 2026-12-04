/* Accueil de Tanine. Plan : ouverture (titre et Michel ouvert) · le vin est un prétexte · MICHEL S'OUVRE (le moment,
   à la place du bloc des formules) · particuliers ou entreprises · Clémence · avis et entreprises · où croiser Michel ·
   carte cadeau · appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { michel, collines } from '../gabarits/michel.mjs';
import { carteCadeau } from '../gabarits/carte.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'michel-comptoir-1280.webp' };

const icones = {
  bouteille: brut('<svg viewBox="0 0 48 48" aria-hidden="true" data-effet="pictos"><path class="pv-vin" d="M15 28h18v13a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z"/><path pathLength="1" d="M20 4h8v9c0 3 6 5 6 12v17a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V25c0-7 6-9 6-12z"/><path pathLength="1" d="M14 27h20M14 36h20"/></svg>'),
  verre: brut('<svg viewBox="0 0 48 48" aria-hidden="true"><path class="pv-vin" d="M15 12h18c0 5-3 9-9 10-6-1-9-5-9-10z"/><path pathLength="1" d="M14 4h20c1 10-2 17-10 18C16 21 13 14 14 4z"/><path pathLength="1" d="M24 22v18M16 44h16"/></svg>'),
  camion: brut('<svg viewBox="0 0 48 48" aria-hidden="true"><path class="pv-vin" d="M9 18h16v6H9z"/><path pathLength="1" d="M4 34V14a3 3 0 0 1 3-3h24l6 9 6 3v11z"/><circle pathLength="1" cx="13" cy="36" r="4"/><circle pathLength="1" cx="35" cy="36" r="4"/><path pathLength="1" d="M8 17h18v8H8z"/></svg>'),
};

export default (c) => {
  const f = c.donnees.formules;
  const v = (cle) => c.t(`accueil.${cle}`);
  return html`
<section class="hero" id="debut">
  <div class="hero-texte">
    <p class="surtitre" data-anime="gsap">${v('hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${v('hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne">${v('hero.titre2')}</span></span></h1>
    <p class="hero-intro masque-ecran-bas" data-anime="gsap">${v('hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: v('hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="#formules" data-sans-transition>${v('hero.action2')}</a>
    </div>
    <p class="hero-info" data-info-cle data-anime="gsap">${v('hero.info')}</p>
  </div>
  <div class="hero-image">
    ${brut('<svg class="guirlande-hero" viewBox="0 0 1000 120" aria-hidden="true" focusable="false" data-effet="guirlande" data-superpose><path d="M10 8Q250 92 500 22Q750 92 990 8" fill="none" stroke="#3A3430" stroke-width="2"/><g class="gh-ampoule" style="--i:0"><circle class="gh-halo" r="26" cx="90.3" cy="40.7"/><path d="M90.3 31.7v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="90.3" cy="42.7" r="11"/></g><g class="gh-ampoule" style="--i:1"><circle class="gh-halo" r="26" cx="171.1" cy="55.9"/><path d="M171.1 46.9v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="171.1" cy="57.9" r="11"/></g><g class="gh-ampoule" style="--i:2"><circle class="gh-halo" r="26" cx="252.5" cy="62.5"/><path d="M252.5 53.5v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="252.5" cy="64.5" r="11"/></g><g class="gh-ampoule" style="--i:3"><circle class="gh-halo" r="26" cx="334.4" cy="60.6"/><path d="M334.4 51.6v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="334.4" cy="62.6" r="11"/></g><g class="gh-ampoule" style="--i:4"><circle class="gh-halo" r="26" cx="416.9" cy="50.1"/><path d="M416.9 41.1v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="416.9" cy="52.1" r="11"/></g><g class="gh-ampoule" style="--i:5"><circle class="gh-halo" r="26" cx="583.1" cy="50.1"/><path d="M583.1 41.1v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="583.1" cy="52.1" r="11"/></g><g class="gh-ampoule" style="--i:6"><circle class="gh-halo" r="26" cx="665.6" cy="60.6"/><path d="M665.6 51.6v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="665.6" cy="62.6" r="11"/></g><g class="gh-ampoule" style="--i:7"><circle class="gh-halo" r="26" cx="747.5" cy="62.5"/><path d="M747.5 53.5v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="747.5" cy="64.5" r="11"/></g><g class="gh-ampoule" style="--i:8"><circle class="gh-halo" r="26" cx="828.9" cy="55.9"/><path d="M828.9 46.9v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="828.9" cy="57.9" r="11"/></g><g class="gh-ampoule" style="--i:9"><circle class="gh-halo" r="26" cx="909.7" cy="40.7"/><path d="M909.7 31.7v4" stroke="#3A3430" stroke-width="2"/><circle class="gh-bulbe" cx="909.7" cy="42.7" r="11"/></g></svg>')}
    ${c.media({ nom: 'michel-comptoir', alt: c.s('accueil.michel.alt'), cadrage: '45% 40%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 100vw, 48vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="pretexte" id="pretexte">
  <div class="conteneur pretexte-grille">
    <div class="pretexte-texte">
      <h2 data-anime="lignes">${v('manifeste.titre')}</h2>
      <p class="pretexte-intro" data-anime="mots">${v('manifeste.texte')}</p>
      <ul class="promesses" data-pictos>
        <li><span class="promesse-icone picto">${icones.bouteille}</span><h3>${v('manifeste.p1t')}</h3><p>${v('manifeste.p1')}</p></li>
        <li><span class="promesse-icone picto">${icones.verre}</span><h3>${v('manifeste.p2t')}</h3><p>${v('manifeste.p2')}</p></li>
        <li><span class="promesse-icone picto">${icones.camion}</span><h3>${v('manifeste.p3t')}</h3><p>${v('manifeste.p3')}</p></li>
      </ul>
    </div>
    ${c.media({ nom: 'verre-roses', alt: c.s('accueil.manifeste.p1t') + ' : ' + 'un verre de vin blanc et des roses sur le comptoir de Michel', classe: 'pretexte-media', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="michel" id="formules" data-moment data-scene data-entete-cache data-masque-barre aria-labelledby="michel-titre">
  <div class="michel-collant" data-collant>
    <div class="michel-ciel" aria-hidden="true"><span class="ciel-or"></span><span class="michel-soleil"></span></div>
    ${collines()}
    <div class="michel-route" aria-hidden="true"><span></span></div>
    <div class="michel-titre">
      <h2 id="michel-titre">${v('michel.titre')}</h2>
      <p class="masque-ecran-bas">${v('michel.texte')}</p>
    </div>
    <div class="michel-camion" data-effet="michel" role="img" aria-label="${c.s('accueil.michel.alt')}">${michel()}</div>
    <div class="ardoise" id="ardoise">
      <h3 class="ardoise-titre">${v('michel.ardoise')}</h3>
      <ul class="ardoise-liste">
        ${f.map((x) => html`<li class="ardoise-formule">
          <a href="${c.url('contact', 'devis', 'formule=' + x.id)}" data-libelle="${c.s('pages.contact.nav')}">
            <span class="af-nom">${x.nom}</span>
            <span class="af-prix" data-prix><small>${x.avant}</small> ${x.prix} <small>${x.unite}</small></span>
            <span class="af-details">${x.invites} · ${x.vins} · ${x.duree}</span>
            <span class="af-phrase masque-ecran-bas">${x.phrase}</span>
            <span class="af-lien">${v('michel.demander')}<span aria-hidden="true"> →</span></span>
          </a>
        </li>`)}
      </ul>
      <p class="ardoise-note">${v('michel.note')}</p>
    </div>
  </div>
</section>

<section class="pourqui" id="pour-qui">
  <div class="conteneur">
    <h2 data-anime="lignes">${v('pourqui.titre')}</h2>
    <div class="pourqui-grille">
      <article class="pq-carte" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: 'soiree-rires', alt: c.s('accueil.pourqui.partT'), cadrage: '53% 20%', classe: 'pq-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="zoom"' })}
        <div class="pq-texte">
          <h3>${v('pourqui.partT')}</h3>
          <p>${v('pourqui.part')}</p>
          ${c.lien('particuliers', { classe: 'lien-fleche', texte: v('pourqui.partLien') })}
        </div>
      </article>
      <article class="pq-carte" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: 'table-dessus', alt: c.s('accueil.pourqui.proT'), cadrage: '54% 40%', classe: 'pq-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="zoom"' })}
        <div class="pq-texte">
          <h3>${v('pourqui.proT')}</h3>
          <p>${v('pourqui.pro')}</p>
          ${c.lien('professionnels', { classe: 'lien-fleche', texte: v('pourqui.proLien') })}
        </div>
      </article>
    </div>
  </div>
</section>

<section class="clemence" id="clemence">
  <div class="conteneur clemence-grille">
    ${c.media({ nom: 'clemence', alt: 'Clémence Pinna, sommelière, souriante derrière le comptoir de Michel', cadrage: '70% 35%', classe: 'clemence-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${v('clemence.titre')}</h2>
      <p data-anime="mots">${v('clemence.texte')}</p>
      <div class="parcours">
        <svg class="parcours-trait" viewBox="0 0 4 100" preserveAspectRatio="none" data-fx="trace" aria-hidden="true"><path d="M2 0V100" data-fx-trait/></svg>
        <span class="bouchon" aria-hidden="true" data-effet="bouchon" data-superpose><svg viewBox="0 0 22 30"><rect x="2" y="2" width="18" height="26" rx="5" fill="#C99A62"/><rect x="2" y="2" width="18" height="26" rx="5" fill="none" stroke="#8A6A45" stroke-width="2"/><path d="M6 9h10M6 15h10M6 21h10" stroke="#A87A48" stroke-width="2" stroke-linecap="round"/><circle cx="11" cy="2.5" r="1" fill="#8A0A14"/></svg></span>
        <ol>
          ${[1, 2, 3, 4, 5].map((i) => html`<li><strong>${v(`clemence.e${i}t`)}</strong><span>${v(`clemence.e${i}`)}</span></li>`)}
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="avis" id="avis">
  <div class="conteneur">
    <h2 data-anime="lignes">${v('avis.titre')}</h2>
    <ul class="avis-liste">
      ${[1, 2, 3].map((i) => html`<li><figure class="etiquette"${i === 1 ? brut(' data-effet="etiquettes"') : ''}><blockquote><p>«&nbsp;${v(`avis.a${i}`)}&nbsp;»</p></blockquote><figcaption><strong>${v(`avis.a${i}n`)}</strong>, ${v(`avis.a${i}v`)}</figcaption></figure></li>`)}
    </ul>
    <div class="partenaires">
      <h3>${v('avis.partenaires')}</h3>
      <ul data-anime="cascade">
        ${['logo-esa', 'logo-atelier-lunettes', 'logo-honeywell', 'logo-banque-postale'].map((n) => {
          const img = c.donnees.images[n];
          return html`<li><img src="/assets/images/${n}-640.webp" alt="${img ? img.alt : ''}" loading="lazy" width="320" height="200"></li>`;
        })}
      </ul>
    </div>
  </div>
</section>

<section class="route" id="route">
  ${c.media({ nom: 'grok/pays-de-caux', alt: c.s('accueil.route.titre') + ' : campagne du pays de Caux au soleil couchant (illustration)', classe: 'route-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur route-carte">
    <div class="route-texte">
      <h2 data-anime="lignes">${v('route.titre')}</h2>
      <p>${v('route.texte')}</p>
      <div class="route-colonnes">
        <div>
          <h3>${v('route.marchesT')}</h3>
          <ul class="marches">
            <li><span>${v('route.m1j')}</span><strong>${v('route.m1l')}</strong></li>
            <li><span>${v('route.m2j')}</span><strong>${v('route.m2l')}</strong></li>
          </ul>
          <p class="note"><a href="https://www.instagram.com/tanine_clemencepinna/" target="_blank" rel="noopener">${v('route.marchesNote')}</a></p>
        </div>
        <div>
          <h3>${v('route.passeT')}</h3>
          <ul class="dates">
            <li><span class="date-etat">${v('route.passe')}</span><span class="date-jour">${v('route.d1d')}</span><span>${v('route.d1')}</span></li>
            <li><span class="date-etat">${v('route.passe')}</span><span class="date-jour">${v('route.d2d')}</span><span>${v('route.d2')}</span></li>
          </ul>
        </div>
      </div>
      <div class="tournee">
        <p class="tournee-titre">${v('route.tourneeT')}</p>
        <div class="tournee-piste" aria-hidden="true"><span class="tournee-michel" data-effet="tournee" data-superpose>${brut('<svg viewBox="0 0 64 34"><path d="M2 28V8a4 4 0 0 1 4-4h38l8 10 10 4v10z" fill="#F4F0E7" stroke="#1D1A17" stroke-width="2"/><path d="M10 9h28v8H10z" fill="#262B28"/><circle cx="15" cy="29" r="5" fill="#1D1A17"/><circle cx="50" cy="29" r="5" fill="#1D1A17"/></svg>')}</span></div>
        <ol class="tournee-etapes">${['Auffay', 'Dieppe', 'Tôtes', 'Yvetot', 'Rouen'].map((n) => html`<li>${n}</li>`)}</ol>
      </div>
    </div>
  </div>
</section>

<section class="cadeau" id="carte-cadeau">
  <div class="conteneur cadeau-grille">
    <div class="cadeau-visuel" data-visuel data-survol="incline">${carteCadeau(c, { montant: '60 €', pour: '', de: '' })}</div>
    <div>
      <h2 data-anime="lignes">${v('cadeau.titre')}</h2>
      <p data-anime>${v('cadeau.texte')}</p>
      <p data-anime>${c.lien('carte-cadeau', { classe: 'bouton', texte: v('cadeau.lien') })}</p>
    </div>
  </div>
</section>

<section class="fin" id="fin">
  <div class="conteneur fin-grille">
    <div class="fin-verre" aria-hidden="true">
      <div class="logo-verre logo-verre--clair" data-remplir>
        <img class="logo-verre-trait" src="/assets/images/logo-tanine-clair.png" alt="" width="640" height="312" loading="lazy">
        <span class="logo-verre-vin" data-effet="verre"></span><span class="logo-verre-coeur"></span>
      </div>
    </div>
    <div class="fin-texte">
      <h2 data-anime="lignes">${v('fin.titre')}</h2>
      <p data-anime>${v('fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'devis', classe: 'bouton bouton--clair', texte: v('fin.action') })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
      </p>
    </div>
  </div>
</section>
`;
};
