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
