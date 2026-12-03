# Rapport d’audit

Projet : `tanine-maquette` · 03/12/2026 16:52:14 · 15 min · 6 page(s) · audit standard

## Résumé

- Statut : **52 échec(s)**
- Passe : `20261203-153723-standard` · version ?v=1
- Échecs : **52**
- À regarder : **24**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (3), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (2), souris immobile (1), vitesse (5), captures (1)

## Échecs

### image de partage (5)

- **image de partage** — `carte-cadeau.html` — fichier introuvable : /assets/partage/carte-cadeau-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `particuliers.html` — fichier introuvable : /assets/partage/particuliers-fr.jpg
- **image de partage** — `professionnels.html` — fichier introuvable : /assets/partage/professionnels-fr.jpg

### texte coupé (10)

- **texte coupé** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(1) > span.hero-ligne « Le vin devient » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(1) « Le vin devient » _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **texte coupé** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne « une expérience » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) « une expérience » _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **texte coupé** — `/carte-cadeau` — div.po-carte-texte:nth-of-type(1) > h1 > span.ligne-masque:nth-of-type(1) > span.po-ligne « Offrir un moment » — coupé par div.conteneur.po-carte-grille > div.po-carte-texte:nth-of-type(1) > h1 > span.ligne-masque:nth-of-type(1) « Offrir un moment » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/carte-cadeau` — div.po-carte-texte:nth-of-type(1) > h1 > span.ligne-masque:nth-of-type(2) > span.po-ligne « autour du vin » — coupé par div.conteneur.po-carte-grille > div.po-carte-texte:nth-of-type(1) > h1 > span.ligne-masque:nth-of-type(2) « autour du vin » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/contact` — div.po-contact-texte > h1 > span.ligne-masque:nth-of-type(1) > span.po-ligne « Racontez-moi » — coupé par div.conteneur.po-contact-grille > div.po-contact-texte > h1 > span.ligne-masque:nth-of-type(1) « Racontez-moi » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/contact` — div.po-contact-texte > h1 > span.ligne-masque:nth-of-type(2) > span.po-ligne « votre événement » — coupé par div.conteneur.po-contact-grille > div.po-contact-texte > h1 > span.ligne-masque:nth-of-type(2) « votre événement » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/particuliers` — div.conteneur.po-tete:nth-of-type(1) > h1 > span.ligne-masque:nth-of-type(1) > span.po-ligne « Chez vous, » — coupé par section#debut > div.conteneur.po-tete:nth-of-type(1) > h1 > span.ligne-masque:nth-of-type(1) « Chez vous, » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/particuliers` — div.conteneur.po-tete:nth-of-type(1) > h1 > span.ligne-masque:nth-of-type(2) > span.po-ligne « le vin fait la fête » — coupé par section#debut > div.conteneur.po-tete:nth-of-type(1) > h1 > span.ligne-masque:nth-of-type(2) « le vin fait la fête » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/professionnels` — div.conteneur.po-plein-texte > h1 > span.ligne-masque:nth-of-type(1) > span.po-ligne « Un vrai moment » — coupé par section#debut > div.conteneur.po-plein-texte > h1 > span.ligne-masque:nth-of-type(1) « Un vrai moment » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte coupé** — `/professionnels` — div.conteneur.po-plein-texte > h1 > span.ligne-masque:nth-of-type(2) > span.po-ligne « de partage pour vos équipes » — coupé par section#debut > div.conteneur.po-plein-texte > h1 > span.ligne-masque:nth-of-type(2) « de partage pour vos équipes » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### contraste insuffisant (18)

- **contraste insuffisant** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p.pied-evin:nth-of-type(1) « L'abus d'alcool est dangereux pour la santé, à con » — 1.77:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **contraste insuffisant** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales et politique de confidentialité : » — 1.77:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **contraste insuffisant** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(3) « © 2026 Tanine » — 1.77:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **contraste insuffisant** — `/404` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p.pied-evin:nth-of-type(1) « L'abus d'alcool est dangereux pour la santé, à con » — 1.77:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/404` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales et politique de confidentialité : » — 1.77:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/404` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(3) « © 2026 Tanine » — 1.77:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/carte-cadeau` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p.pied-evin:nth-of-type(1) « L'abus d'alcool est dangereux pour la santé, à con » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/carte-cadeau` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales et politique de confidentialité : » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/carte-cadeau` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(3) « © 2026 Tanine » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/contact` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p.pied-evin:nth-of-type(1) « L'abus d'alcool est dangereux pour la santé, à con » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/contact` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales et politique de confidentialité : » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/contact` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(3) « © 2026 Tanine » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/particuliers` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p.pied-evin:nth-of-type(1) « L'abus d'alcool est dangereux pour la santé, à con » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/particuliers` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales et politique de confidentialité : » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/particuliers` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(3) « © 2026 Tanine » — 1.77:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/professionnels` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p.pied-evin:nth-of-type(1) « L'abus d'alcool est dangereux pour la santé, à con » — 1.77:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/professionnels` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales et politique de confidentialité : » — 1.77:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/professionnels` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(3) « © 2026 Tanine » — 1.77:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### accessibilité (axe) : color-contrast (6)

- **accessibilité (axe) : color-contrast** — `/` — .pied-evin ; .pied-bas > p:nth-child(2) ; .pied-bas > p:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/404` — .pied-evin ; .pied-bas > p:nth-child(2) ; .pied-bas > p:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/carte-cadeau` — .pied-evin ; .pied-bas > p:nth-child(2) ; .pied-bas > p:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/contact` — .pied-evin ; .pied-bas > p:nth-child(2) ; .pied-bas > p:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/particuliers` — .pied-evin ; .pied-bas > p:nth-child(2) ; .pied-bas > p:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/professionnels` — .pied-evin ; .pied-bas > p:nth-child(2) ; .pied-bas > p:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — h2#michel-titre « Michel arrive, la soirée commence. » — avec div.michel-camion:nth-of-type(4) > svg.camion-svg > g.interieur:nth-of-type(4) > text.interieur-texte _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/contact` — div.conteneur.po-contact-grille > div.po-contact-texte > p.grand-tel:nth-of-type(3) > span « Téléphone » — avec div.conteneur.po-contact-grille > div.po-contact-texte > p.grand-tel:nth-of-type(3) > a « 07 45 24 66 24 » _(390×844 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +2)_
- **textes qui se chevauchent** — `/particuliers` — section#debut > div.po-bande:nth-of-type(2) > p.po-prix > small:nth-of-type(1) « Bar à vins » — avec section#debut > div.po-bande:nth-of-type(2) > p.po-prix > span « dès 15 € » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/particuliers` — section#debut > div.po-bande:nth-of-type(2) > p.po-prix > span « dès 15 € » — avec section#debut > div.po-bande:nth-of-type(2) > p.po-prix > small:nth-of-type(2) « par personne » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/contact` — div.conteneur.po-contact-grille > div.po-contact-texte > div.po-actions > p.po-info « Réponse sous 24 à 48 h » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/professionnels` — section#debut > div.conteneur.po-plein-texte > div.po-actions > p.po-info « Sur devis, réponse sous 24 à 48 h · Normandie et Î » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 1366×768 sansJs, 320×568 sansJs)_

### zone tactile sous 44 px (2)

- **zone tactile sous 44 px** — `/contact` — div.conteneur.po-contact-grille > div.po-contact-texte > p.grand-tel:nth-of-type(3) > a « 07 45 24 66 24 » — 358 × 41 px _(390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — div.conteneur.po-contact-grille > div.po-contact-texte > p.grand-mail:nth-of-type(4) > a « contact@tanine.fr » — 358 × 36 px _(390×844 normal, 320×568 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/professionnels` — section#debut > div.conteneur.po-plein-texte > div.po-actions > a.bouton.bouton--clair « Organiser un événement » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/professionnels` — page large de 960 px — largeurs : 800 à 1080 px (8 largeurs) _(balayage 320–1920 normal)_

### retour avant : image isolée différente (flash) (1)

- **retour avant : image isolée différente (flash)** — `/particuliers` — à 76 ms (films/retour-avant-1366.png) _(1366×768 retour avant)_

### retour arrière : image isolée différente (flash) (1)

- **retour arrière : image isolée différente (flash)** — `/` — à 112 ms (films/retour-arrière-390.png) _(390×844 retour arrière)_

### effet du plan absent (1)

- **effet du plan absent** — « carte » : aucun élément data-effet="carte"

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `carte-cadeau.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/fpe.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### texte de contenu sous 13 px (ordinateur) (8)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#route > figure.media.route-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.page-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.fpe__carton:nth-of-type(2) > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 4 · VOTRE FORMULE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#zone > div.conteneur.zone-grille > figure.media.zone-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/particuliers` — section#debut > div.po-bande:nth-of-type(2) > figure.media.po-bande-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/particuliers` — section#mariage > figure.media.mariage-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/professionnels` — section#debut > figure.media.po-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/professionnels` — section#grand-banquet > div.conteneur.banquet-grille > figure.media.banquet-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### section sans visuel (8)

- **section sans visuel** — `/carte-cadeau` — section#composer « Composez votre carte Montant 40 € 60 € 100 € 150 € » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#devis « Votre demande de devis Trois étapes, deux minutes. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#occasions « Pour quelles occasions ? Anniversaire EVJF et EVG  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#compris « Ce qui est compris Le déplacement Chez vous, parto » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#avis « Après la soirée « Excellente soirée animée par une » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#appel « Une date, un lieu, un nombre d'invités ? C'est tou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/professionnels` — section#occasions « Pour quelle occasion ? Un afterwork En fin de sema » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/professionnels` — section#appel « Parlons de votre événement Le nombre de participan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### typographie française (3)

- **typographie française** — `/particuliers` — article#bar-a-vins > div.fiche-texte > p.fiche-options:nth-of-type(4) > strong « Options : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/particuliers` — article#degustation > div.fiche-texte > p.fiche-options:nth-of-type(4) > strong « Options : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/particuliers` — article#grand-banquet > div.fiche-texte > p.fiche-options:nth-of-type(4) > strong « Options : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/particuliers` — à 73 ms (différence 22 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/particuliers` — écran différent à la même position après rechargement (8.7 %), voir comparaisons/rechargement-particuliers-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 49 min de travail pour 95 min de budget, 9 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 15 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /carte-cadeau, /contact, /particuliers.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2737 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /carte-cadeau (1366×768) : 2653 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2711 ms depuis le premier octet
- Ouverture /particuliers (1366×768) : 2644 ms depuis le premier octet
- film de l'ouverture /particuliers 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2703 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /carte-cadeau (390×844) : 2621 ms depuis le premier octet
- film de l'ouverture /carte-cadeau 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2713 ms depuis le premier octet
- Ouverture /particuliers (390×844) : 2628 ms depuis le premier octet
- Bords de l’écran : 382 images d’intro, 31 de voile et 107 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /carte-cadeau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /particuliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 471, tâche la plus longue 95 ms
- Fluidité /carte-cadeau 1366×768 (molette) : 0 % d'images lentes sur 188, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 177, tâche la plus longue 0 ms
- Fluidité /particuliers 1366×768 (molette) : 0 % d'images lentes sur 299, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /carte-cadeau 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- Fluidité /particuliers 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /particuliers 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 3 bougent au défilement
- mouvement /particuliers 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.66 s de calcul au chargement (téléphone ralenti).
- Vitesse /carte-cadeau : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /particuliers : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /professionnels : 0.37 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,films,mouvement
```
