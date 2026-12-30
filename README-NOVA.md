# Planet Geek — mise à niveau « Nova »
## Nouveautés
- Thème néon sur les pages de la plateforme, barre de navigation, cartes animées, particules.
- `espace.html` : recherche par catégorie, favoris, jeux récents, temps passé, réglages, export/import.
- Bouton plein écran sur les jeux (si le navigateur le permet), annonce de montée de niveau.
- Correction : l’export inclut maintenant les clés `pg_*`, `pg*` et `neondino`.

## Sauvegardes
Aucune clé existante n’a été renommée ni effacée. `localStorage` est propre à un navigateur et à une adresse : rien n’est synchronisé. Avant de publier, exporte tes données.
L’historique et le temps de jeu commencent à partir de cette version.

## Publier sur GitHub Pages
1. Exporte ta sauvegarde depuis le site actuel.
2. Décompresse le ZIP.
3. Dans ton dépôt, Add file > Upload files, dépose le contenu du dossier (pas le ZIP), puis Commit.
4. Settings > Pages : branche `main`, dossier `/ (root)`.
5. Attends quelques minutes puis recharge avec Ctrl+F5. Garde la même adresse pour retrouver tes sauvegardes.

## Mise à jour dinosaures
- Nouveaux jeux : Dino Odyssée et Dino Survie (sauvegardes `pg_dino_odyssee_v1`, `pg_dino_survie_v1`).
- Le coffre n’est plus présenté comme secret : `coffre.html` devient la Bibliothèque (même adresse, mêmes données).

## Version suivante
- Coffre et pages secrètes supprimés. La bibliothèque est dans `bibliotheque.html`. Les données enregistrées restent dans le navigateur.
- Nouveaux jeux : Dino Fouilles, Dino Météores, Casse-Œufs, Puissance Dino.
- Sur GitHub, supprime aussi les anciens fichiers secrets : un envoi de fichiers ne les efface pas.

## Coffres retirés
- Coffre quotidien retiré de toutes les pages, fichiers secrets et ancienne archive supprimés. L’XP déjà gagnée est conservée.

## Parc et héros
- Parc à Dinos (`pg_parc_dinos_v1`), avatar, badges et records sur le profil (`pg_hero_v1`), confettis.
