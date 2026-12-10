# Site Damas Grill (damasgrill.ch)

Site statique, sans base de données ni CMS, publié gratuitement par GitHub Pages.
GitHub reconstruit le site tout seul (Jekyll) à chaque modification.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| un prix, un plat, une rubrique de la carte | `_data/carte.yml` |
| les horaires, le téléphone, l'adresse, le menu du jour, les spécialités de l'accueil, le texte shisha | `_data/restaurant.yml` |
| les textes de l'accueil | `index.html` |
| les mentions légales | `mentions-legales.html` |
| les couleurs ou la mise en page | `assets/css/style.css` |

## Ajouter une photo de plat

1. Mettre la photo (format JPG ou WebP, environ 1200 px de large, moins de 300 Ko) dans `assets/img/plats/`, par exemple `mchakal.jpg`.
2. Dans `_data/restaurant.yml`, sous le plat concerné : `photo: "/assets/img/plats/mchakal.jpg"`.

Photo d'ambiance de l'accueil : déposer `assets/img/accueil.jpg`, puis réactiver la ligne indiquée en haut de `index.html`.

## Tester sur son ordinateur (facultatif)

```
gem install jekyll
jekyll serve
```
puis ouvrir http://localhost:4000
