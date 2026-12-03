# Tanine : maquette v1

Maquette du site de Tanine (Clémence Pinna, sommellerie nomade, Michel le wine truck), direction « Michel arrive » :
blanc du camion, vert d'eau des tables, rouge tanin du logo ; titres Young Serif, texte Figtree, craie Caveat.

Adresse prévue : https://tanine-maquette.vercel.app

## Pages

- Accueil : ouverture (titre et photo de Michel ouvert), « le vin est un prétexte », **Michel s'ouvre** (le moment : le camion arrive au défilement, lève son volet, la guirlande s'allume et l'ardoise des trois formules vient en plein écran ; chaque formule mène au devis prérempli), particuliers ou entreprises, Clémence, avis, où croiser Michel, carte cadeau, appel final.
- Particuliers : bandeau du verger et prix d'appel, occasions, les trois formules en fiches, ce qui est compris, mariages, avis.
- Professionnels : réception au crépuscule, six occasions, formules sur devis, le Grand banquet, avec ou sans alcool, références.
- Carte cadeau : la carte vert d'eau composée en direct (montant, destinataire, message), commande simulée ; vins d'artisans sur commande.
- Contact : numéro en très grand, demande de devis en quatre étapes (module formulaire-par-etapes de la bibliothèque), zone d'intervention.
- 404 : « Ce verre est vide ».

## Fiche récapitulative : ce que le client doit fournir

À compléter avant la mise en ligne définitive :

- Mentions légales : raison sociale, forme juridique, SIRET, adresse du siège, responsable de la publication (la page actuelle tanine.fr/Mentionslegales renvoie une erreur).
- Politique de confidentialité (formulaire de devis, carte cadeau).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse donnée par la politique de confidentialité de Vercel). Des registres récents indiquent aussi 340 S Lemon Ave #4133, Walnut, CA 91789 : vérifier sur vercel.com/legal au moment de la mise en ligne.
- Assurance responsabilité civile professionnelle, si elle doit être citée.
- Crédits : photos de Marion Berdah (à garder) ; illustrations générées par IA (mention « Illustration générée » à garder sur le site final).
- Licence de vente d'alcool (petite licence à emporter ou licence restaurant/débit de boissons selon l'activité) : à vérifier et, si besoin, à citer.

Retiré ou remplacé faute d'information :

- Tarifs des formules pour les entreprises : affichés « sur devis » (le site actuel n'en donne pas).
- Les jauges et durées diffèrent entre les pages Particuliers et Pro du site actuel ; la maquette reprend partout celles de la page Particuliers (choix validé). Exemple : Bar à vins « 6 à 60 invités » (et non « dès 8 »), Dégustation « 4 à 6 vins, 2 h ».
- Horaires des marchés de La Bouille (vendredi après-midi) et de Sotteville-lès-Rouen (dimanche) : non donnés, renvoi vers Instagram.
- Catalogue des vins : aucun vin listé sur le site actuel ; la page Carte cadeau propose de commander par message ou téléphone.
- Page Actualités : vide sur le site actuel, retirée du menu.
- Prochaines dates : seules deux dates passées sont connues (La Sainte Trinité au Bar Bickett le 26 novembre, inauguration au Château de Roumare le 18 septembre), affichées comme passées.
- Montants proposés pour la carte cadeau (40, 60, 100, 150 €) : simples exemples d'interface, à confirmer.

## Points relevés sur le site actuel

- La page Contact n'affiche ni téléphone ni e-mail.
- Le bouton « Découvrir les expériences » renvoie à l'accueil.
- Textes alternatifs des images vides.

## Images

- Photos du client : Marion Berdah (site actuel). Trois photos de 1 230 à 1 253 px de large ont été agrandies à 1 320 px (originaux dans recu/originaux/).
- Illustrations générées (Grok) : ouvertures Particuliers et Professionnels, campagne du pays de Caux, vin d'honneur, Grand banquet, 404. Mention « Illustration générée » sur chacune, à garder sur le site final.
- Michel, les collines et la carte cadeau sont dessinés en code.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), formulaires et commande simulés (devis, carte cadeau), mention « Maquette de démonstration » du pied de page, mentions « à compléter » du pied de page une fois les pages légales écrites.
- Garder : la mention « Illustration générée », la mention Loi Évin « L'abus d'alcool est dangereux pour la santé, à consommer avec modération » sur chaque page.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json`, formules : `donnees/formules.json`, réglages : `donnees/site.json`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les .html à la main).
- Audit : `node _audit/audit.mjs` (voir `_audit/README.md`).
