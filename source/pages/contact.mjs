/* Contact : le numéro en très grand et le portrait de Clémence ; demande de devis en étapes (module
   formulaire-par-etapes de la bibliothèque), formule cochée d'après l'adresse (?formule=…) ; zone d'intervention. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'clemence-960.webp' };

export default (c) => {
  const t = (k) => c.t(`contact.${k}`);
  const f = c.donnees.formules;
  const radio = (id, titre, texte, requis) => html`<label class="fpe__carte"><input type="radio" name="formule" value="${id}"${requis ? ' required' : ''}><span class="fpe__icone" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M14 4h20c1 10-2 17-10 18C16 21 13 14 14 4z"/><path d="M24 22v18M16 44h16"/></svg></span><span class="fpe__carte-titre">${titre}</span><span class="fpe__carte-texte">${texte}</span></label>`;
  return html`
<section class="page-ouv po-contact" id="debut">
  <div class="conteneur po-contact-grille">
    <div class="po-contact-texte">
      <p class="surtitre" data-anime="gsap">${t('surtitre')}</p>
      <h1 data-anime="gsap"><span class="ligne-masque"><span class="po-ligne">${t('titre1')}</span></span><span class="ligne-masque"><span class="po-ligne">${t('titre2')}</span></span></h1>
      <p class="po-intro masque-ecran-bas" data-anime="gsap">${t('intro')}</p>
      <p class="grand-tel" data-anime="gsap"><span>${t('telL')}</span><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p class="grand-mail masque-ecran-bas" data-anime="gsap"><span>${t('emailL')}</span><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <div class="po-actions" data-anime="gsap">
        <a class="bouton" href="#devis" data-sans-transition data-action-principale>${t('action')}</a>
        <p class="po-info" data-info-cle>${t('info')}</p>
      </div>
    </div>
    ${c.media({ nom: 'clemence', alt: 'Clémence Pinna, sommelière, souriante derrière le comptoir de Michel', cadrage: '70% 35%', priorite: true, classe: 'po-contact-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-iris-centre' })}
  </div>
</section>

<section class="fpe devis" id="devis" data-module="formulaire-par-etapes">
  <div class="conteneur devis-grille">
    <div class="fpe__tete">
      <h2 class="fpe__h2" data-anime="lignes">${t('devisT')}</h2>
      <p class="fpe__intro">${t('devisTexte')}</p>
      <div class="vive-voix" data-anime>
        ${c.media({ nom: 'clemence', alt: 'Clémence Pinna', cadrage: '66% 31%', classe: 'vive-voix-photo', sizes: '80px' })}
        <p><strong>${t('viveT')}</strong><span>${t('vive')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></span></p>
      </div>
    </div>
    <div class="fpe__carton">
      <form class="fpe__form" novalidate action="#">
        <fieldset class="fpe__etape" data-etape="${c.s('contact.e1')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${t('e1q')}</h3></legend>
          <div class="fpe__groupe fpe__cartes" data-libelle="${c.s('contact.e1')}">
            ${f.map((x, i) => radio(x.id, x.nom, `${x.avant} ${x.prix} ${x.unite} · ${x.invites}`, i === 0))}
            ${radio('conseil', c.s('contact.inconnu'), c.s('contact.inconnuTexte'), false)}
          </div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('contact.e2')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${t('e2q')}</h3></legend>
          <div class="fpe__champ"><label for="d-occasion">${t('occasionL')}</label>
            <select id="d-occasion" name="occasion" required>
              <option value="">…</option>
              <option value="anniversaire">${t('occ1')}</option><option value="mariage">${t('occ2')}</option><option value="evjf">${t('occ3')}</option>
              <option value="fete">${t('occ4')}</option><option value="entreprise">${t('occ5')}</option><option value="autre">${t('occ6')}</option>
            </select></div>
          <div class="fpe__champ"><label for="d-invites">${t('invitesL')}</label><input id="d-invites" name="invites" type="number" min="1" inputmode="numeric" required></div>
          <div class="fpe__champ"><label for="d-date">${t('dateL')}</label><input id="d-date" name="date" type="date"></div>
          <div class="fpe__champ"><label for="d-lieu">${t('lieuL')}</label><input id="d-lieu" name="lieu" autocomplete="address-level2" required></div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('contact.e3')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${t('e3q')}</h3></legend>
          <div class="fpe__champ"><label for="d-nom">${t('nomL')}</label><input id="d-nom" name="nom" autocomplete="name" required></div>
          <div class="fpe__champ"><label for="d-email">${t('emailF')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
          <div class="fpe__champ"><label for="d-tel">${t('telF')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel"></div>
          <div class="fpe__champ"><label for="d-message">${t('messageL')}</label><textarea id="d-message" name="message" rows="4"></textarea></div>
          <label class="fpe__case"><input type="checkbox" name="accord" required data-hors-recap><span>${t('accord')}</span></label>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('contact.e4')}" data-recap>
          <legend class="fpe__legende"><h3 class="fpe__titre">${t('e4q')}</h3></legend>
          <div class="fpe__recap"></div>
        </fieldset>
        <div class="fpe__nav"><button type="button" class="bouton bouton--contour" data-precedent>${t('retour')}</button><button type="button" class="bouton" data-suivant>${t('continuer')}</button><button type="submit" class="bouton">${t('envoyer')}</button></div>
      </form>
      <div class="fpe__fin" hidden role="status" tabindex="-1"><h3>${t('finT')}</h3><p>${t('finTexte')}</p><p data-resume></p><button type="button" class="bouton bouton--contour" data-recommencer>${t('recommencer')}</button></div>
    </div>
  </div>
</section>

<section class="zone" id="zone">
  <div class="conteneur zone-grille">
    ${c.media({ nom: 'grok/pays-de-caux', alt: 'Campagne du pays de Caux au soleil couchant (illustration)', classe: 'zone-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${t('zoneT')}</h2>
      <p data-anime>${t('zone')}</p>
      <p data-anime>${t('marches')}</p>
      <p data-anime><a class="lien-fleche" href="https://www.instagram.com/tanine_clemencepinna/" target="_blank" rel="noopener">${t('suivre')}</a></p>
    </div>
  </div>
</section>
`;
};
