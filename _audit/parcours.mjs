/* Parcours propres à Tanine :
   - carte cadeau : le montant choisi (ou saisi) et les noms se reportent sur la carte et dans le récapitulatif ;
   - devis : un lien de l'ardoise (?formule=degustation) coche la bonne formule, puis les étapes avancent jusqu'au récapitulatif
     et l'envoi simulé affiche le message de fin ;
   - ardoise : chaque formule de l'accueil mène au devis avec son paramètre. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Carte cadeau composée en direct. */
    await page.goto(BASE + '/carte-cadeau', { waitUntil: 'load' });
    await attendrePret(page);
    await page.locator('input[name="montant"][value="100"]').check({ force: true });
    await page.fill('#cc-pour', 'Léa');
    await page.fill('#cc-de', 'Paul');
    await attendre(300);
    let carte = await page.evaluate(() => ({
      montant: document.querySelector('[data-cc-montant]').textContent.replace(/\s/g, ' '),
      pour: document.querySelector('[data-cc-pour]').textContent,
      de: document.querySelector('[data-cc-de]').textContent,
      recap: document.querySelector('[data-cc-recap]').textContent,
    }));
    if (!/100 €/.test(carte.montant)) R.echec('carte cadeau', `montant affiché « ${carte.montant} » au lieu de 100 €`, { page: '/carte-cadeau', taille: '390×844' });
    if (!/Léa/.test(carte.pour) || !/Paul/.test(carte.de)) R.echec('carte cadeau', 'les noms ne se reportent pas sur la carte', { page: '/carte-cadeau', taille: '390×844' });
    if (!/100 €/.test(carte.recap.replace(/\s/g, ' '))) R.echec('carte cadeau', 'le récapitulatif ne reprend pas le montant', { page: '/carte-cadeau', taille: '390×844' });
    await page.locator('input[name="montant"][value="libre"]').check({ force: true });
    await page.fill('#cc-libre', '75');
    await attendre(300);
    carte = await page.evaluate(() => document.querySelector('[data-cc-montant]').textContent.replace(/\s/g, ' '));
    if (!/75 €/.test(carte)) R.echec('carte cadeau', `montant libre affiché « ${carte} » au lieu de 75 €`, { page: '/carte-cadeau', taille: '390×844' });

    /* Devis prérempli depuis l'ardoise, puis parcours des étapes. */
    await page.goto(BASE + '/contact?formule=degustation#devis', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(600);
    const coche = await page.evaluate(() => document.querySelector('input[name="formule"]:checked')?.value || '');
    if (coche !== 'degustation') R.echec('devis', `formule cochée « ${coche} » au lieu de « degustation » (?formule=degustation)`, { page: '/contact', taille: '390×844' });
    const suivant = page.locator('[data-suivant]');
    await suivant.click();
    await attendre(500);
    await page.selectOption('#d-occasion', 'anniversaire');
    await page.fill('#d-invites', '20');
    await page.fill('#d-lieu', 'Auffay');
    await suivant.click();
    await attendre(500);
    await page.fill('#d-nom', 'Essai Audit');
    await page.fill('#d-email', 'essai@exemple.fr');
    await page.locator('input[name="accord"]').check({ force: true });
    await suivant.click();
    await attendre(600);
    const recap = await page.evaluate(() => document.querySelector('.fpe__recap')?.textContent || '');
    if (!/Dégustation/.test(recap) || !/Auffay/.test(recap)) R.echec('devis', 'le récapitulatif ne reprend pas la formule ou la commune', { page: '/contact', taille: '390×844' });
    await page.locator('.fpe__nav button[type="submit"]').click();
    await attendre(900);
    const fin = await page.evaluate(() => { const f = document.querySelector('.fpe__fin'); return f && !f.hidden ? f.textContent : ''; });
    if (!/simulée/.test(fin)) R.echec('devis', 'le message de fin (envoi simulé) ne s’affiche pas', { page: '/contact', taille: '390×844' });

    /* Ardoise de l'accueil : trois liens vers le devis, chacun avec sa formule. */
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await attendrePret(page);
    const liens = await page.evaluate(() => [...document.querySelectorAll('.ardoise-formule a')].map((a) => a.getAttribute('href')));
    for (const id of ['bar-a-vins', 'degustation', 'grand-banquet']) {
      if (!liens.some((h) => h && h.includes('formule=' + id))) R.echec('ardoise', `aucun lien de l'ardoise vers le devis « ${id} »`, { page: '/', taille: '390×844' });
    }
  } finally { await ctx.close(); }
}
