/* Carte cadeau (page de catégorie : boutique) : la carte vert d'eau en très grand, composée en direct ;
   ce qu'elle permet ; les vins d'artisans sur commande. */
import { html } from '../../outils/gabarit.mjs';
import { carteCadeau } from '../gabarits/carte.mjs';

export const page = { cle: 'carte-cadeau', fichier: 'carte-cadeau', imagePartage: 'verre-comptoir-1168.webp' };

export default (c) => {
  const t = (k) => c.t(`cadeau.${k}`);
  return html`
<section class="page-ouv po-carte" id="debut">
  <div class="conteneur po-carte-grille">
    <div class="po-carte-texte">
      <p class="surtitre" data-anime="gsap">${t('surtitre')}</p>
      <h1 data-anime="gsap"><span class="ligne-masque"><span class="po-ligne">${t('titre1')}</span></span><span class="ligne-masque"><span class="po-ligne">${t('titre2')}</span></span></h1>
      <p class="po-intro masque-ecran-bas" data-anime="gsap">${t('intro')}</p>
      <div class="po-actions" data-anime="gsap">
        <a class="bouton" href="#composer" data-sans-transition data-action-principale>${t('action')}</a>
        <p class="po-info" data-info-cle>${t('info')}</p>
      </div>
    </div>
    <div class="po-carte-visuel" data-visuel>
      ${carteCadeau(c, { montant: '60 €', pour: '', de: '', attrs: 'data-carte-live data-iris-centre data-effet="carte"' })}
    </div>
  </div>
</section>

<section class="composer" id="composer">
  <div class="conteneur composer-grille">
    <form class="composeur" data-composeur data-formulaire action="#" novalidate>
      <h2 data-anime="lignes">${t('composerT')}</h2>
      <fieldset class="montants">
        <legend>${t('montantL')}</legend>
        ${['40', '60', '100', '150'].map((m) => html`<label class="puce"><input type="radio" name="montant" value="${m}"${m === '60' ? ' checked' : ''}><span>${m} €</span></label>`)}
        <label class="puce"><input type="radio" name="montant" value="libre"><span>${t('autre')}</span></label>
      </fieldset>
      <div class="champ cc-libre" hidden><label for="cc-libre">${t('libreL')}</label><input id="cc-libre" name="libre" type="number" min="1" inputmode="numeric"></div>
      <div class="champ"><label for="cc-pour">${t('pourL')}</label><input id="cc-pour" name="pour" autocomplete="off" maxlength="40"></div>
      <div class="champ"><label for="cc-de">${t('deL')}</label><input id="cc-de" name="de" autocomplete="given-name" maxlength="40"></div>
      <div class="champ"><label for="cc-message">${t('messageL')}</label><textarea id="cc-message" name="message" rows="3" maxlength="300"></textarea></div>
      <div class="champ"><label for="cc-email">${t('emailL')}</label><input id="cc-email" name="email" type="email" autocomplete="email" required></div>
      <p class="mention-donnees">${t('donnees')} ${t('mineurs')}</p>
      <p class="cc-recap" aria-live="polite" data-cc-recap></p>
      <button type="submit" class="bouton">${t('commander')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
    <div class="composer-apercu" aria-hidden="true">
      <p class="composer-apercu-titre">${t('apercu')}</p>
      ${carteCadeau(c, { montant: '60 €', pour: '', de: '', attrs: 'data-carte-live' })}
    </div>
  </div>
</section>

<section class="offre" id="offre">
  <div class="conteneur">
    <h2 data-anime="lignes">${t('offreT')}</h2>
    <ul data-anime="cascade">${[1, 2, 3].map((i) => html`<li><h3>${t(`of${i}t`)}</h3><p>${t('of' + i)}</p></li>`)}</ul>
  </div>
</section>

<section class="cave" id="vins">
  <div class="conteneur cave-grille">
    <div class="cave-photos">
      ${c.media({ nom: 'verre-comptoir', alt: c.donnees.images['verre-comptoir'].alt, cadrage: '40% 72%', classe: 'cave-media', sizes: '(max-width: 760px) 60vw, 26vw', attrs: 'data-fx="parallaxe"' })}
      ${c.media({ nom: 'bouteilles-guirlande', alt: c.donnees.images['bouteilles-guirlande'].alt, classe: 'cave-media cave-media--petite', sizes: '(max-width: 760px) 40vw, 16vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div>
      <h2 data-anime="lignes">${t('vinsT')}</h2>
      <p data-anime>${t('vins')}</p>
      <p class="bande-actions" data-anime><a class="bouton" href="mailto:${c.site.contact.email}?subject=Commande%20de%20vins">${t('ecrire')}</a><a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p class="note-adresse">${c.site.contact.email}</p>
    </div>
  </div>
</section>
`;
};
