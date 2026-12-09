# DESTINY FA — site vitrine

La page **Règlement illégal** est accessible depuis la navigation du site et reprend le texte transmis par le propriétaire du serveur. Pour la consulter, ouvre `reglement.html` après le déploiement.

Le document est conservé tel qu'envoyé (y compris les formulations d'origine) et affiché en lecture seule. La page est compatible mobile.

## Publication

Les fichiers `reglement.html` et `reglement.css` doivent être déployés avec le reste du site sur GitHub Pages.

## Modification du statut d'un groupe

Il n'y a pas encore de compte staff ni de panneau sécurisé. Pour mettre à jour un statut provisoirement : dans GitHub, ouvre `app.js`, clique sur le crayon, puis dans `defaultData` change `taken:false` en `taken:true` (pris) ou l'inverse (disponible) pour le groupe voulu. Enregistre avec **Commit changes**. Après le redéploiement GitHub Pages, la modification sera visible par tous.

Pour donner à certains membres un accès de modification sans accès au dépôt, il faudra ajouter une connexion staff et une base de données avec autorisations côté serveur. Ne partage pas les identifiants GitHub pour permettre à quelqu'un de modifier un statut.
