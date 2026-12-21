PLANET GEEK — COFFRE COLORsoft

Ajouts :
- 2048 Couleurs : sauvegarde de la grille, du score, du record et du coup précédent.
- Mémoire Couleurs : sauvegarde des cartes, des paires et du nombre de coups.
- Mini Sudoku : sauvegarde de la grille en cours.
- Palette Mystère : sauvegarde du score et de la manche.

SAUVEGARDES :
- Les nouveaux jeux utilisent la clé localStorage indépendante "planetGeekKindleArcadeV1".
- Aucun ancien identifiant de sauvegarde Planet Geek n'est supprimé ou réinitialisé.
- Les données restent dans le stockage local du navigateur et de l'appareil utilisé.
- Les données du Kindle ne se synchronisent pas automatiquement avec celles du PC ou du téléphone.
- Ne pas effacer les données/historique du navigateur Kindle si l'on souhaite conserver ses sauvegardes locales.
- Le stockage local doit être autorisé et conservé par le navigateur. Le comportement réel peut varier selon la version logicielle du Kindle.

COMPATIBILITÉ :
- Interface HTML/CSS/JavaScript sans canvas, sans audio et sans animation continue.
- Boutons tactiles larges et couleurs douces.
- Le fonctionnement dans le navigateur expérimental du Kindle Colorsoft doit être essayé sur l'appareil : il n'a pas été possible de tester physiquement une liseuse ici.

INSTALLATION :
Publier le contenu complet du dossier planet-geek2.0-main sur le même emplacement GitHub Pages qu'avant, sans changer l'adresse du site. Garder une copie de sauvegarde du dossier précédent.


BIBLIOTHEQUE KINDLE :
- Nouvelle section "Bibliothèque Kindle" dans coffre.html.
- 10 histoires originales téléchargeables individuellement au format TXT UTF-8.
- Livres rangés par collections : Minecraft, Humour, Aventure, Fantastique, etc.
- Recherche par titre et collection.
- Filtres : Tous, Déjà installés, À télécharger, Déjà lus.
- Cases "Déjà installé" et "Déjà lu" sauvegardées dans localStorage avec la clé indépendante
  "planetGeekKindleLibraryV1".
- Cette progression est indépendante des sauvegardes des mini-jeux et des autres données Planet Geek.
- Le téléchargement du fichier ne coche pas automatiquement "Déjà installé" : il faut cocher la case
  après avoir transféré le livre sur la liseuse.


COUVERTURES JEUNESSE :
- 10 couvertures illustrées originales ajoutées dans assets/covers/.
- Chaque fiche de livre affiche sa couverture, son titre, sa collection et sa description.
- Les titres et collections correspondent aux fichiers TXT existants.
- Les histoires présentes dans cette édition restent des premières versions courtes : elles ne font pas encore 150 pages.
- Le nombre de pages dépend aussi de la taille de police et de la mise en page de la liseuse.
