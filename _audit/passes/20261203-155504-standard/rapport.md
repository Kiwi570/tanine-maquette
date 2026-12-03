# Rapport d’audit

Projet : `tanine-maquette` · 03/12/2026 17:10:04 · 15 min · 6 page(s) · audit standard

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261203-155504-standard` · version ?v=1
- Échecs : **2**
- À regarder : **13**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (3), parcours du projet (1), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (3), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-153723-standard | standard | toutes | toutes | 52 | 24 | 1 | échecs |
| **20261203-155504-standard** (celle-ci) | standard | toutes | toutes | 2 | 13 | 1 | échecs |

## Échecs

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/particuliers` — section#debut > div.po-bande:nth-of-type(2) > p.po-prix > small:nth-of-type(1) « Bar à vins » — avec section#debut > div.po-bande:nth-of-type(2) > p.po-prix > span « dès 15 € » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/particuliers` — section#debut > div.po-bande:nth-of-type(2) > p.po-prix > span « dès 15 € » — avec section#debut > div.po-bande:nth-of-type(2) > p.po-prix > small:nth-of-type(2) « par personne » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `carte-cadeau.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/carte-cadeau` — section#composer « Composez votre carte Montant 40 € 60 € 100 € 150 € » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#devis « Votre demande de devis Trois étapes, deux minutes. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#occasions « Pour quelles occasions ? Anniversaire EVJF et EVG  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#compris « Ce qui est compris Le déplacement Chez vous, parto » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#avis « Après la soirée « Excellente soirée animée par une » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/particuliers` — section#appel « Une date, un lieu, un nombre d'invités ? C'est tou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/professionnels` — section#occasions « Pour quelle occasion ? Un afterwork En fin de sema » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/professionnels` — section#appel « Parlons de votre événement Le nombre de participan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/particuliers` — à 85 ms (différence 29 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/particuliers` — écran différent à la même position après rechargement (8.5 %), voir comparaisons/rechargement-particuliers-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 7 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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
- Ouverture / (1366×768) : 2723 ms depuis le premier octet
- Ouverture /carte-cadeau (1366×768) : 2628 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2660 ms depuis le premier octet
- Ouverture /particuliers (1366×768) : 2633 ms depuis le premier octet
- Ouverture / (390×844) : 2719 ms depuis le premier octet
- Ouverture /carte-cadeau (390×844) : 2620 ms depuis le premier octet
- Ouverture /contact (390×844) : 2716 ms depuis le premier octet
- Ouverture /particuliers (390×844) : 2613 ms depuis le premier octet
- Bords de l’écran : 386 images d’intro, 25 de voile et 105 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /carte-cadeau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /particuliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Fluidité /carte-cadeau 1366×768 (molette) : 0 % d'images lentes sur 187, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 143, tâche la plus longue 0 ms
- Fluidité /particuliers 1366×768 (molette) : 1 % d'images lentes sur 277, tâche la plus longue 68 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1353, tâche la plus longue 0 ms
- Fluidité /carte-cadeau 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- Fluidité /particuliers 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /particuliers 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /carte-cadeau 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 3 bougent au défilement
- mouvement /particuliers 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 1.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /carte-cadeau : 0.60 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.64 s de calcul au chargement (téléphone ralenti).
- Vitesse /particuliers : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /professionnels : 0.50 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/particuliers --seulement=fichiers,mesures
```
