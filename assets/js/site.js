/* Tanine : effets propres au client. Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les mesures et la bibliothèque d'effets posés par attributs dans les pages.
   - intro : le verre du logo se remplit de rouge, puis glisse jusqu'à l'objet d'ouverture de la page (versObjet) ;
   - michel (le moment, accueil) : Michel arrive au défilement, se gare, lève son volet ; la guirlande s'allume
     et l'ardoise des formules vient en plein écran ;
   - verre (appel final) : le verre du logo se remplit quand on arrive en bas de l'accueil ;
   - carte (page Carte cadeau) : la carte se compose en direct avec le formulaire. */
import { demarrer, versObjet, aller } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;

/* ——— Le moment : Michel s'ouvre ——— */
function sceneMichel() {
  const sec = document.querySelector('section.michel');
  if (!sec || !gsap || !ST) return;
  const collant = sec.querySelector('.michel-collant');
  const camion = sec.querySelector('.michel-camion');
  const ardoise = sec.querySelector('.ardoise');
  const titre = sec.querySelector('.michel-titre');
  const collines = sec.querySelector('.michel-collines');
  const ampoules = [...sec.querySelectorAll('.ampoule')];
  const roues = [...sec.querySelectorAll('.roue')];

  roues.forEach((r) => gsap.set(r, { transformOrigin: '50% 50%' }));

  /* Position verticale du volet levé dans le cadre collant : mesurée au chargement et au redimensionnement seulement. */
  const decalageY = () => collant.clientHeight / 2 - (camion.offsetTop + camion.offsetHeight * 0.13);

  let allumees = -1;
  const lumieres = (p) => {
    const n = Math.max(0, Math.min(ampoules.length, Math.floor((p - 0.5) / 0.012)));
    if (n === allumees) return;
    allumees = n;
    ampoules.forEach((a, i) => a.classList.toggle('allumee', i < n));
  };

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (st) => lumieres(st.progress), onRefresh: (st) => lumieres(st.progress),
    },
  });
  tl.fromTo(sec, { '--or': 0 }, { '--or': 1, duration: 60 }, 0)
    .fromTo(sec, { '--soleil': '0px' }, { '--soleil': '90px', duration: 60 }, 0)
    .fromTo(collines, { xPercent: -3 }, { xPercent: 3, duration: 66 }, 0)
    .fromTo(camion, { xPercent: -135 }, { xPercent: 0, duration: 34, ease: 'power2.out' }, 3)
    .fromTo(roues, { rotation: -1500 }, { rotation: 0, duration: 34, ease: 'power2.out' }, 3)
    .fromTo(camion, { y: 0 }, { y: 5, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 36)
    .fromTo(sec, { '--volet': 1 }, { '--volet': 0, duration: 7, ease: 'power2.in' }, 41)
    .fromTo(sec, { '--auvent': 0 }, { '--auvent': 1, duration: 9, ease: 'power2.out' }, 46)
    .fromTo(titre, { clipPath: 'inset(-10% -5% -10% -5%)', y: 0 }, { clipPath: 'inset(-10% -5% 110% -5%)', y: -30, duration: 6 }, 36)
    .set(titre, { visibility: 'hidden' }, 42.5)
    .fromTo(camion, { scale: 1, xPercent: 0, y: 0 }, { scale: () => (innerWidth < 761 ? 2.9 : 2.3), xPercent: 10.6, y: decalageY, duration: 16, ease: 'power2.inOut', immediateRender: false }, 64)
    .set(ardoise, { visibility: 'visible' }, 73.9)
    .fromTo(ardoise, { clipPath: 'inset(50% 50% 50% 50% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 10, ease: 'power2.out' }, 74)
    .fromTo('.ardoise-formule', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 6, stagger: 3 }, 82)
    .to({}, { duration: 6 }, 94);

  /* Au clavier : une formule qui reçoit le focus amène directement à la fin de la scène, ardoise ouverte. */
  ardoise.addEventListener('focusin', () => {
    const st = tl.scrollTrigger;
    if (st && st.progress < 0.99) aller(st.end, { instant: true });
  });
}

/* ——— Le verre de l'appel final ——— */
function verreFinal() {
  const sec = document.querySelector('section.fin');
  const verre = sec && sec.querySelector('.logo-verre');
  if (!verre || !gsap || !ST) return;
  gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 85%', end: 'center 55%', scrub: 0.5 } })
    .fromTo(verre, { '--coeur': 0 }, { '--coeur': 1, duration: 2, ease: 'none' }, 0)
    .fromTo(verre, { '--vide': '50.5%' }, { '--vide': '19%', duration: 8, ease: 'power1.out' }, 1);
}

/* ——— Carte cadeau : composée en direct ——— */
function carteCadeau() {
  const form = document.querySelector('[data-composeur]');
  const carte = document.querySelector('[data-carte-live]');
  if (!form || !carte) return;
  const montant = carte.querySelector('[data-cc-montant]');
  const pour = carte.querySelector('[data-cc-pour]');
  const de = carte.querySelector('[data-cc-de]');
  const recap = document.querySelector('[data-cc-recap]');
  const fmt = (n) => `${n} €`;
  const lire = () => {
    const choisi = form.querySelector('input[name="montant"]:checked');
    const libre = form.querySelector('input[name="libre"]');
    let v = choisi ? choisi.value : '60';
    if (v === 'libre') v = parseInt(libre.value, 10) > 0 ? String(parseInt(libre.value, 10)) : '';
    if (libre) libre.closest('.cc-libre').hidden = !(choisi && choisi.value === 'libre');
    const p = form.querySelector('[name="pour"]').value.trim();
    const d = form.querySelector('[name="de"]').value.trim();
    montant.textContent = fmt(v || '…');
    pour.textContent = p ? `Pour ${p}` : '';
    de.textContent = d ? `De la part de ${d}` : '';
    if (recap) recap.textContent = `Carte cadeau de ${fmt(v || '…')}${p ? `, pour ${p}` : ''}`;
    if (gsap) gsap.fromTo(carte, { rotateY: -6 }, { rotateY: 0, duration: 0.6, ease: 'power3.out', overwrite: true });
  };
  form.addEventListener('input', lire);
  form.addEventListener('change', lire);
  lire();
}

/* ——— Demande de devis en étapes (module formulaire-par-etapes de la bibliothèque) ———
   La formule et l'occasion viennent de l'adresse (?formule=degustation&occasion=entreprise). */
function devis() {
  const fpe = document.querySelector('.fpe');
  if (!fpe) return;
  new URLSearchParams(location.search).forEach((v, n) => {
    fpe.querySelectorAll(`[name="${CSS.escape(n)}"]`).forEach((ch) => {
      if (ch.type === 'radio' || ch.type === 'checkbox') ch.checked = ch.value === v; else ch.value = v;
    });
  });
  import('./fpe.js?v=1').then((m) => m.init(fpe, { mailto: 'contact@tanine.fr', sujet: 'Demande de devis Tanine' })).catch((e) => console.error(e));
  fpe.addEventListener('formulaire:envoye', () => {
    const fin = fpe.querySelector('.fpe__fin');
    if (fin) setTimeout(() => { aller(fin.getBoundingClientRect().top + scrollY - 120); fin.focus({ preventScroll: true }); }, 60);
  });
}

/* ——— Intro et arrivée des ouvertures ——— */
const titres = '.hero-ligne, .po-ligne';
const suite = '.hero [data-anime="gsap"]:not(.hero-titre), .page-ouv [data-anime="gsap"]:not(h1)';

demarrer({
  preparer() {
    sceneMichel();
    verreFinal();
    carteCadeau();
    devis();
  },
  /* Intro, moins de 3 s : le cœur du verre rougit, le vin monte, la ligne « Bar · Cave · Nomade » apparaît,
     puis le verre glisse jusqu'à l'objet d'ouverture de la page et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const verre = document.querySelector('.ouverture-panneau .logo-verre');
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    if (verre) {
      tl.fromTo(verre, { '--coeur': 0 }, { '--coeur': 1, duration: 0.35, ease: 'none' }, 0.15)
        .fromTo(verre, { '--vide': '50.5%' }, { '--vide': '19%', duration: 0.75, ease: 'power1.inOut' }, 0.35)
        .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.55)
        .to('.ouverture-ligne', { opacity: 0, duration: 0.2 }, 1.05);
    }
    versObjet(tl, { a: 1.15, duree: 0.5, ouverture: 0.7 });
    if (document.querySelector(titres)) {
      tl.set('.hero-titre, .page-ouv h1', { opacity: 1 }, 1.5)
        .fromTo(titres, { yPercent: 140, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 1.55)
        .fromTo(suite, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07 }, 1.7);
    }
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-titre, .page-ouv h1', { opacity: 1 });
    gsap.set(titres, { yPercent: 0, y: 0 });
    gsap.set(suite, { opacity: 1, y: 0 });
  },
  arrivee() {
    if (!gsap || !document.querySelector(titres)) return;
    gsap.set('.hero-titre, .page-ouv h1', { opacity: 1 });
    gsap.fromTo(titres, { yPercent: 140, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
    gsap.fromTo(suite, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, delay: 0.3 });
  },
});
