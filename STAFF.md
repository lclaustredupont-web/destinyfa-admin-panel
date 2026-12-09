# DESTINY FA

Le nouveau logo officiel est stocké dans `assets/destiny-logo.svg` et utilisé dans l'en-tête, l'accueil et le pied de page.

## Actualités

La zone « Dernières actualités » affiche les éléments présents dans `app.js`, dans `defaultData.reports`.
Pour ajouter une actualité provisoirement : ajouter un objet à `reports`, avec `title`, `category`, `content` et `date`, puis publier via GitHub.

## Gestion des groupes

Les statuts des groupes sont dans `defaultData.groups`. Chaque groupe possède `taken:true` lorsqu'il est pris et `taken:false` lorsqu'il est disponible.

## Gestion du staff

Le site public actuel ne contient aucun compte staff ni modification réelle partagée. Ne crée pas de mot de passe dans JavaScript : il serait visible par tous.

Pour permettre à certains membres staff de publier des actualités et changer les statuts en toute sécurité, il faudra utiliser une vraie authentification, une base de données et des règles d'autorisation côté serveur.
