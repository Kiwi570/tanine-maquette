/* Tanine : effets propres au client. Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les mesures et la bibliothèque d'effets posés par attributs dans les pages.
   - intro : le verre du logo se remplit de rouge, puis glisse jusqu'à l'objet d'ouverture de la page (versObjet) ;
   - michel (le moment, accueil) : Michel arrive au défilement, se gare, lève son volet ; la guirlande s'allume
     et l'ardoise des formules vient en plein écran ;
   - verre (appel final) : le verre du logo se remplit quand on arrive en bas de l'accueil ;
   - carte (page Carte cadeau) : la carte se compose en direct avec le formulaire. */
import { demarrer, versObjet, aller, boucle, quand } from './socle/index.js?v=3';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const racine = document.documentElement;
const retour = () => racine.dataset.arrivee === 'retour' || racine.classList.contains('secours');

/* ——— v2 : petites mises en scène, une par section quand le contenu s'y prête ——— */
/* Guirlande au-dessus de Michel : les ampoules s'allument une à une à la fin de l'intro, puis scintillent (boucle à l'écran seulement). */
function guirlande() {
  const g = document.querySelector('.guirlande-hero');
  if (!g) return;
  const amp = [...g.querySelectorAll('.gh-ampoule')];
  const allumer = (direct) => amp.forEach((a, i) => (direct ? a.classList.add('allumee') : setTimeout(() => a.classList.add('allumee'), 110 * i)));
  if (retour()) allumer(true); else quand('pret', () => setTimeout(() => allumer(false), 250));
  boucle(g, (dt, t) => amp.forEach((a, i) => a.style.setProperty('--eclat', (0.34 + 0.16 * Math.sin(t * 2.1 + i * 1.7)).toFixed(3))));
}

/* Pictos des promesses : déclencheur sur la section, gardé (drapeau), jamais sur les éléments eux-mêmes. */
function pictos() {
  /* v3 : même dessin au trait pour toutes les listes à pictogrammes ([data-pictos]) : promesses, ce qui est compris, occasions pro. */
  document.querySelectorAll('[data-pictos]').forEach((ul) => {
    if (retour() || !ST || !gsap) { ul.classList.add('trace'); return; }
    let fait = false;
    ST.create({ trigger: ul, start: 'top 80%', onEnter: () => {
      if (fait) return;
      fait = true;
      [...ul.querySelectorAll('.picto svg')].forEach((svg, i) => {
        const d = i * 0.16;
        gsap.fromTo(svg, { scale: 0.7, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.7, delay: d, ease: 'back.out(2)' });
        gsap.fromTo(svg.querySelectorAll('[pathLength]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, delay: d, ease: 'power2.inOut' });
        gsap.fromTo(svg.querySelectorAll('.pv-vin'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.8, delay: d + 0.8, ease: 'power3.out' });
      });
      ul.classList.add('trace');
    } });
  });
}

/* Parcours de Clémence : le bouchon descend le trait au défilement et allume les étapes passées. */
function bouchon() {
  const p = document.querySelector('.parcours');
  const b = p && p.querySelector('.bouchon');
  if (!b || !gsap || !ST) return;
  const lis = [...p.querySelectorAll('li')];
  let haut = 0, pos = [];
  const mesurer = () => { haut = Math.max(0, p.querySelector('ol').offsetHeight - 22); pos = lis.map((li) => li.offsetTop); };
  const maj = (pr) => { const y = pr * haut; gsap.set(b, { y }); lis.forEach((li, i) => li.classList.toggle('atteint', y + 14 >= pos[i])); };
  mesurer();
  ST.create({ trigger: p, start: 'top 75%', end: 'bottom 50%', scrub: 0.5, onUpdate: (st) => maj(st.progress), onRefresh: (st) => { mesurer(); maj(st.progress); } });
}

/* Avis : les étiquettes se posent en pivotant légèrement (2 degrés au plus, droites à l'arrivée). */
function etiquettes() {
  const sec = document.querySelector('section.avis');
  const ul = sec && sec.querySelector('.avis-liste');
  if (!ul || !gsap || !ST) return;
  if (retour()) { ul.classList.add('posees'); return; }
  let fait = false;
  ST.create({ trigger: sec, start: 'top 70%', onEnter: () => {
    if (fait) return; fait = true; ul.classList.add('posees');
    gsap.fromTo(ul.querySelectorAll('.etiquette'), { y: 50, rotation: (i) => [-2, 1.5, -1.5][i % 3] }, { y: 0, rotation: 0, duration: 0.9, stagger: 0.12, ease: 'back.out(1.6)' });
  } });
}

/* Sur la route de Michel : le petit camion roule au défilement et allume les villes passées. */
function tournee() {
  const t = document.querySelector('.tournee');
  if (!t || !gsap || !ST) return;
  const piste = t.querySelector('.tournee-piste'), m = t.querySelector('.tournee-michel');
  const etapes = [...t.querySelectorAll('.tournee-etapes li')];
  let L = 0, pos = [];
  const mesurer = () => {
    L = piste.clientWidth;
    const r0 = piste.getBoundingClientRect().left;
    pos = etapes.map((li) => { const r = li.getBoundingClientRect(); return r.left + r.width / 2 - r0; });
  };
  const maj = (pr) => { const x = pr * L; gsap.set(m, { x }); etapes.forEach((li, i) => li.classList.toggle('passee', x + 6 >= pos[i])); };
  ST.create({ trigger: t, start: 'top 90%', end: 'bottom 45%', scrub: 0.6, onUpdate: (st) => maj(st.progress), onRefresh: (st) => { mesurer(); maj(st.progress); } });
}

/* Particuliers : les pastilles d'occasion tombent et rebondissent, une fois. */
function occasions() {
  const ul = document.querySelector('.occasions-liste');
  if (!ul || !gsap || !ST) return;
  if (retour()) { ul.classList.add('posees'); return; }
  let fait = false;
  ST.create({ trigger: ul.closest('section'), start: 'top 70%', onEnter: () => {
    if (fait) return; fait = true; ul.classList.add('posees');
    const li = [...ul.children];
    gsap.fromTo(li, { y: -90, rotation: (i, el) => parseFloat(el.style.getPropertyValue('--r')) || 0 }, { y: 0, rotation: 0, duration: 1.1, ease: 'bounce.out', stagger: 0.07 });
    gsap.fromTo(li, { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.07 });
  } });
}

/* Professionnels : les quatre verres du Grand banquet se remplissent l'un après l'autre au défilement. */
function banquet() {
  const ol = document.querySelector('.banquet-verres');
  if (!ol || !ST) return;
  const lis = [...ol.children];
  const maj = (p) => lis.forEach((li, i) => li.style.setProperty('--plein', Math.max(0, Math.min(1, p * 4 - i)).toFixed(3)));
  ST.create({ trigger: ol, start: 'top 85%', end: 'bottom 40%', scrub: 0.5, onUpdate: (st) => maj(st.progress), onRefresh: (st) => maj(st.progress) });
}

/* v3 : Particuliers, bande d'appel : les deux verres trinquent quand la bande arrive, et de nouveau au survol. */
function trinquer() {
  const svg = document.querySelector('.trinquer');
  if (!svg || !gsap) return;
  const g = svg.querySelector('.tq-g');
  const d = svg.querySelector('.tq-d');
  const eclat = svg.querySelector('.tq-eclat');
  gsap.set(g, { svgOrigin: '33 76' });
  gsap.set(d, { svgOrigin: '87 76' });
  gsap.set(eclat, { svgOrigin: '60 6' });
  const pose = () => { gsap.set(g, { rotation: -4 }); gsap.set(d, { rotation: 4 }); gsap.set(eclat, { opacity: 0, scale: 0.4 }); };
  let enCours = false;
  const jouer = () => {
    if (enCours) return;
    enCours = true;
    gsap.timeline({ onComplete: () => { enCours = false; } })
      .to(g, { rotation: 11.5, duration: 0.45, ease: 'power2.in' }, 0)
      .to(d, { rotation: -11.5, duration: 0.45, ease: 'power2.in' }, 0)
      .fromTo(eclat, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.15, duration: 0.22, ease: 'power2.out' }, 0.42)
      .to(eclat, { opacity: 0, duration: 0.35 }, 0.75)
      .to(g, { rotation: -4, duration: 0.7, ease: 'back.out(3)' }, 0.47)
      .to(d, { rotation: 4, duration: 0.7, ease: 'back.out(3)' }, 0.47);
  };
  pose();
  if (retour() || !ST) return;
  gsap.set(g, { rotation: -16 });
  gsap.set(d, { rotation: 16 });
  ST.create({ trigger: svg, start: 'top 85%', once: true, onEnter: jouer });
  svg.addEventListener('pointerenter', jouer);
}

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
    .to({}, { duration: 6 }, 94);
  /* v3 : chaque formule part cachée dès le début (un fromTo en cascade ne posait l'état de départ que sur la première). */
  const formules = [...sec.querySelectorAll('.ardoise-formule')];
  tl.set(formules, { clipPath: 'inset(0% 100% 0% 0%)' }, 0);
  formules.forEach((f, i) => tl.fromTo(f, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 6, immediateRender: false }, 82 + i * 3));

  /* Au clavier : une formule qui reçoit le focus amène directement à la fin de la scène, ardoise ouverte. */
  ardoise.addEventListener('focusin', () => {
    const st = tl.scrollTrigger;
    if (st && st.progress < 0.99) aller(st.end, { instant: true });
  });
}

/* ——— Le verre de l'appel final ——— */
function verreFinal() {
  /* v3 : tout verre du logo marqué [data-remplir] (fin de l'accueil, carte d'appel pro) se remplit au défilement. */
  if (!gsap || !ST) return;
  document.querySelectorAll('.logo-verre[data-remplir]').forEach((verre) => {
    const sec = verre.closest('section');
    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 85%', end: 'center 55%', scrub: 0.5 } })
      .fromTo(verre, { '--coeur': 0 }, { '--coeur': 1, duration: 2, ease: 'none' }, 0)
      .fromTo(verre, { '--vide': '50.5%' }, { '--vide': '19%', duration: 8, ease: 'power1.out' }, 1);
  });
}

/* ——— Carte cadeau : composée en direct ——— */
function carteCadeau() {
  const form = document.querySelector('[data-composeur]');
  const cartes = [...document.querySelectorAll('[data-carte-live]')];
  if (!form || !cartes.length) return;
  /* v3 : la carte de l'ouverture et l'aperçu collant à côté du formulaire suivent la saisie ensemble. */
  const tous = (sel) => cartes.map((k) => k.querySelector(sel));
  const montant = tous('[data-cc-montant]');
  const pour = tous('[data-cc-pour]');
  const de = tous('[data-cc-de]');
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
    montant.forEach((el) => { el.textContent = fmt(v || '…'); });
    pour.forEach((el) => { el.textContent = p ? `Pour ${p}` : ''; });
    de.forEach((el) => { el.textContent = d ? `De la part de ${d}` : ''; });
    if (recap) recap.textContent = `Carte cadeau de ${fmt(v || '…')}${p ? `, pour ${p}` : ''}`;
    if (gsap) gsap.fromTo(cartes, { rotateY: -6 }, { rotateY: 0, duration: 0.6, ease: 'power3.out', overwrite: true });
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
  import('./fpe.js?v=3').then((m) => m.init(fpe, { mailto: 'contact@tanine.fr', sujet: 'Demande de devis Tanine' })).catch((e) => console.error(e));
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
    guirlande();
    pictos();
    bouchon();
    etiquettes();
    tournee();
    occasions();
    banquet();
    trinquer();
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
