# Rapport d’audit

Projet : `tanine-maquette` · 04/12/2026 16:06:20 · 21 min · 6 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261204-144542-complet` · version ?v=3
- Échecs : **0**
- À regarder : **9**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (4), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (2), vitesse (5), captures (1)

## Échecs

Aucun.

## À regarder

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 3 de donnees/site.json

### section sans visuel (7)

- **section sans visuel** — `/carte-cadeau` — section#composer « Composez votre carte Montant 40 € 60 € 100 € 150 € » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 320×568 sansJs, +9)_
- **section sans visuel** — `/carte-cadeau` — section#offre « Ce que la carte permet Un cours de dégustation En  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/particuliers` — section#occasions « Pour quelles occasions ? Anniversaire EVJF et EVG  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/particuliers` — section#compris « Ce qui est compris Le déplacement Chez vous, parto » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/particuliers` — section#avis « Après la soirée « Excellente soirée animée par une » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/particuliers` — section#appel « Une date, un lieu, un nombre d'invités ? C'est tou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 844×390 sansJs, 768×1024 sansJs, +6)_
- **section sans visuel** — `/professionnels` — section#occasions « Pour quelle occasion ? Un afterwork En fin de sema » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/particuliers` — écran différent à la même position après rechargement (7.2 %), voir comparaisons/rechargement-particuliers-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=3
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2709 ms depuis le premier octet
- Ouverture /carte-cadeau (1366×768) : 2594 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2607 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /particuliers (1366×768) : 2581 ms depuis le premier octet
- Ouverture /professionnels (1366×768) : 2690 ms depuis le premier octet
- Ouverture / (390×844) : 2636 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /carte-cadeau (390×844) : 2546 ms depuis le premier octet
- Ouverture /contact (390×844) : 2625 ms depuis le premier octet
- Ouverture /particuliers (390×844) : 2583 ms depuis le premier octet
- Ouverture /professionnels (390×844) : 2569 ms depuis le premier octet
- bords de l’écran /professionnels 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 496 images d’intro, 29 de voile et 135 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /carte-cadeau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /particuliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 487, tâche la plus longue 60 ms
- Fluidité /carte-cadeau 1366×768 (molette) : 0 % d'images lentes sur 180, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 175, tâche la plus longue 0 ms
- Fluidité /particuliers 1366×768 (molette) : 0 % d'images lentes sur 295, tâche la plus longue 0 ms
- Fluidité /professionnels 1366×768 (molette) : 0 % d'images lentes sur 286, tâche la plus longue 71 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1414, tâche la plus longue 0 ms
- Fluidité /carte-cadeau 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /particuliers 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /professionnels 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /particuliers 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /professionnels 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 3 bougent au défilement
- mouvement /particuliers 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /professionnels 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.88 s de calcul au chargement (téléphone ralenti).
- Vitesse /carte-cadeau : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /particuliers : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /professionnels : 0.51 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
