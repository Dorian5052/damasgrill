# Mise en ligne de damasgrill.ch : guide pas à pas

Coût : le nom de domaine seulement (Infomaniak, environ 10 à 15 CHF par an). L'hébergement GitHub Pages est gratuit.
Durée : environ 30 minutes, plus jusqu'à 24 h d'attente pour le domaine.

Rien n'est publié tant que l'étape 3 n'est pas faite.

---

## Étape 1 : acheter le domaine chez Infomaniak (sans hébergement)

1. Sur infomaniak.com, chercher **damasgrill.ch** et l'ajouter au panier.
2. Prendre **uniquement le nom de domaine**. Refuser l'hébergement web, WordPress et l'adresse e-mail.
3. Mettre le restaurant (ou ton ami) comme **titulaire** du domaine, avec ses vraies coordonnées. C'est ce qui évite les problèmes connus avec l'ancien site.
4. Activer l'authentification à deux facteurs sur le compte Infomaniak.

## Étape 2 : créer le dépôt GitHub

1. Se connecter sur github.com (compte gratuit).
2. **New repository**, nom : `damasgrill`, visibilité **Public**.
   GitHub Pages n'est gratuit que pour un dépôt public. Le code du site sera visible, mais il ne contient aucun mot de passe ni donnée privée.
3. Envoyer tous les fichiers du dossier `damasgrill-site` dans le dépôt (bouton **Add file › Upload files**, puis glisser le contenu du dossier, pas le dossier lui-même). Valider avec **Commit changes**.
   Si le dépôt est relié au projet Claude, je peux faire cet envoi à ta place.

## Étape 3 : activer GitHub Pages

1. Dans le dépôt : **Settings › Pages**.
2. **Source** : *Deploy from a branch*. **Branch** : `main`, dossier `/ (root)`. **Save**.
3. Après une ou deux minutes, le site est visible sur `https://<ton-identifiant>.github.io/damasgrill/` (la mise en page peut être incomplète à cette adresse provisoire, c'est normal ; elle sera correcte sur damasgrill.ch).
4. Toujours dans **Settings › Pages**, champ **Custom domain** : `damasgrill.ch`, puis **Save**.

## Étape 4 : protéger le domaine (recommandé)

Dans GitHub, **photo de profil › Settings › Pages › Add a domain** : ajouter `damasgrill.ch`.
GitHub affiche un enregistrement **TXT** à créer chez Infomaniak (même écran que l'étape 5). Une fois créé, cliquer sur **Verify**. Personne d'autre ne pourra alors utiliser ce domaine sur GitHub.

## Étape 5 : relier le domaine chez Infomaniak (zone DNS)

Dans le Manager Infomaniak : **Domaines › damasgrill.ch › Zone DNS**.

1. Supprimer les éventuels enregistrements **A**, **AAAA** et **CNAME** existants pour `damasgrill.ch` et `www` (pas les autres).
2. Ajouter ces enregistrements :

| Type | Source / nom | Valeur |
|---|---|---|
| A | (vide ou @) | 185.199.108.153 |
| A | (vide ou @) | 185.199.109.153 |
| A | (vide ou @) | 185.199.110.153 |
| A | (vide ou @) | 185.199.111.153 |
| AAAA | (vide ou @) | 2606:50c0:8000::153 |
| AAAA | (vide ou @) | 2606:50c0:8001::153 |
| AAAA | (vide ou @) | 2606:50c0:8002::153 |
| AAAA | (vide ou @) | 2606:50c0:8003::153 |
| CNAME | www | `<ton-identifiant>.github.io.` |

3. Attendre de quelques minutes à 24 h.

## Étape 6 : activer le HTTPS

Dans **Settings › Pages** du dépôt, quand la vérification DNS est verte, cocher **Enforce HTTPS**.
(Si la case est grisée, attendre encore un peu : le certificat se crée automatiquement.)

## Étape 7 : Google

1. **Google Business Profile** (business.google.com) : vérifier que la fiche du restaurant indique `https://damasgrill.ch`, le bon téléphone et les bons horaires.
2. **Google Search Console** (facultatif) : ajouter `damasgrill.ch`, puis envoyer le plan du site `https://damasgrill.ch/sitemap.xml`.

---

## Et ensuite ? Modifier un prix ou un horaire

Le plus simple : demande-moi le changement dans le projet. Je modifie le fichier, je te montre le résultat, et je ne publie qu'après ton accord.

Pour le faire soi-même : sur github.com, ouvrir `_data/carte.yml` ou `_data/restaurant.yml`, cliquer sur le crayon, modifier, puis **Commit changes**. Le site est à jour en une ou deux minutes.
