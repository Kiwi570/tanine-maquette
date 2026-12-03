/* La carte cadeau Tanine, dessinée en code (vert d'eau, comme la vraie carte), avec son montant et ses noms. */
import { html, brut } from '../../outils/gabarit.mjs';

export const carteCadeau = (c, { montant = '', pour = '', de = '', attrs = '' } = {}) => html`<div class="carte-cadeau"${brut(attrs ? ' ' + attrs : '')}>
  <svg class="cc-trace" viewBox="0 0 400 252" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 190C80 120 150 230 230 160S360 70 420 110" fill="none" stroke="#FAF6EF" stroke-width="3"/></svg>
  <span class="cc-haut">${c.t('carte.offerte')}</span>
  <span class="cc-montant" data-cc-montant>${montant}</span>
  <span class="cc-noms"><span data-cc-pour>${pour}</span><span data-cc-de>${de}</span></span>
  <img class="cc-logo" src="/assets/images/logo-tanine.png" alt="Tanine" width="640" height="312" loading="lazy">
</div>`;
