# Rapport d’audit

Projet : `tanine-maquette` · 03/12/2026 17:17:48 · 6 min · 6 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261203-161146-complet-partiel` · version ?v=1
- Échecs : **6**
- À regarder : **10**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-153723-standard | standard | toutes | toutes | 52 | 24 | 1 | échecs |
| 20261203-155504-standard | standard | toutes | toutes | 2 | 13 | 1 | échecs |
| **20261203-161146-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 6 | 10 | 0 | échecs |

## Échecs

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — ul.ardoise-liste > li.ardoise-formule:nth-of-type(2) > a > span.af-prix:nth-of-type(2) « dès 350 € jusqu'à 12 personnes » — avec li.ardoise-formule:nth-of-type(3) > a > span.af-prix:nth-of-type(2) > small:nth-of-type(1) « dès » _(768×1024 sansJs)_
- **textes qui se chevauchent** — `/` — ul.ardoise-liste > li.ardoise-formule:nth-of-type(2) > a > span.af-prix:nth-of-type(2) « dès 350 € jusqu'à 12 personnes » — avec ul.ardoise-liste > li.ardoise-formule:nth-of-type(3) > a > span.af-prix:nth-of-type(2) « dès 30 € par personne » _(768×1024 sansJs)_
- **textes qui se chevauchent** — `/` — li.ardoise-formule:nth-of-type(2) > a > span.af-prix:nth-of-type(2) > small:nth-of-type(2) « jusqu'à 12 personnes » — avec li.ardoise-formule:nth-of-type(3) > a > span.af-prix:nth-of-type(2) > small:nth-of-type(1) « dès » _(768×1024 sansJs)_
- **textes qui se chevauchent** — `/` — li.ardoise-formule:nth-of-type(2) > a > span.af-prix:nth-of-type(2) > small:nth-of-type(2) « jusqu'à 12 personnes » — avec ul.ardoise-liste > li.ardoise-formule:nth-of-type(3) > a > span.af-prix:nth-of-type(2) « dès 30 € par personne » _(768×1024 sansJs)_

### texte coupé (2)

- **texte coupé** — `/contact` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(2) > span.fpe__nom:nth-of-type(2) « Votre événement » — le contenu dépasse de son cadre _(1024×768 normal, 1024×768 sansWebgl)_
- **texte coupé** — `/contact` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(3) > span.fpe__nom:nth-of-type(2) « Vos coordonnées » — le contenu dépasse de son cadre _(1024×768 normal, 1024×768 sansWebgl)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `carte-cadeau.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/carte-cadeau` — section#composer « Composez votre carte Montant 40 € 60 € 100 € 150 € » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#devis « Votre demande de devis Trois étapes, deux minutes. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/particuliers` — section#occasions « Pour quelles occasions ? Anniversaire EVJF et EVG  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/particuliers` — section#compris « Ce qui est compris Le déplacement Chez vous, parto » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/particuliers` — section#avis « Après la soirée « Excellente soirée animée par une » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/particuliers` — section#appel « Une date, un lieu, un nombre d'invités ? C'est tou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/professionnels` — section#occasions « Pour quelle occasion ? Un afterwork En fin de sema » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/professionnels` — section#appel « Parlons de votre événement Le nombre de participan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 49 min de travail pour 95 min de budget, 9 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 15 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /carte-cadeau : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /particuliers : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/contact --seulement=fichiers,mesures
```
