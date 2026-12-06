# Site vitrine de la Compagnie d'archers de Pontoise

Site public de la compagnie, futur `arcpontoise.fr` : présentation, pratiques,
actualités, encadrants, questions fréquentes, galeries photo. Il remplace le
site WordPress.

Le site est généré par `scripts/build.py` (Python, Jinja2, Markdown) puis
publié sur GitHub Pages par la CI. Il ne contient aucun code exécuté côté
serveur.

## Ce qui vient d'ailleurs

| Élément | Source | Mise à jour |
| --- | --- | --- |
| Couleurs, polices, en-tête, menu commun | [charte](https://github.com/arcpontoise/charte), chargée depuis `https://charte.arcpontoise.fr` | En direct, sans rebuild |
| Galeries photo | Administration de drop, lues depuis `https://photos.arcpontoise.fr` | En direct, sans rebuild |
| Formulaire de contact | drop, `https://contact.arcpontoise.fr` | Lien dans le menu |
| Planning, tarifs, plaquette | [infos](https://github.com/arcpontoise/infos) | Lien dans le menu |
| Palmarès | [palmares](https://github.com/arcpontoise/palmares) | Lien dans le menu |

## Arborescence

| Chemin | Rôle |
| --- | --- |
| `contenu/pages/*.md` | Pages fixes (accueil, histoire, pratiques...) |
| `contenu/articles/AAAA-MM-JJ-slug/` | Un article : `index.md` et ses fichiers (images, PDF) |
| `donnees/equipe.yaml` | Encadrants (page `/team/`) |
| `donnees/faq.yaml` | Questions fréquentes |
| `donnees/redirections.yaml` | Anciennes adresses WordPress vers les nouvelles |
| `gabarits/` | Gabarits Jinja2 des pages |
| `static/` | Feuille de style, composant des galeries, illustrations |
| `scripts/build.py` | Génération et validation du site |

## Rédiger un article

1. Créer une branche : `git switch main && git pull && git switch -c article/titre-court`.
2. Créer le dossier `contenu/articles/AAAA-MM-JJ-titre-court/` (date de
   publication, puis l'adresse de l'article en minuscules et tirets) et son
   fichier `index.md` :

   ```markdown
   ---
   titre: Championnat départemental salle
   date: 2026-05-14
   resume: Trois podiums pour la compagnie à Osny.
   galerie: 2026-championnat-departemental
   ---

   Texte de l'article en Markdown...

   ## Un intertitre

   Un [lien](https://contact.arcpontoise.fr/), une liste :

   - premier point ;
   - second point.
   ```

3. Vérifier en local (voir plus bas), puis pousser la branche et ouvrir une
   pull request. Une fois le contrôle `lint` au vert, la fusion publie
   l'article.

L'article est publié à l'adresse `/articles/titre-court/`, apparaît sur la
page d'accueil, dans la liste des actualités et dans le flux
`/articles/flux.xml`.

### Champs de l'en-tête

| Champ | Obligatoire | Rôle |
| --- | --- | --- |
| `titre` | oui | Titre de l'article |
| `date` | oui | Date de publication, identique à celle du nom du dossier |
| `resume` | non | Résumé des listes et du flux ; à défaut, début du premier paragraphe |
| `galerie` | non | Adresse d'une galerie publiée dans drop, affichée sous l'article |
| `image` | non | Illustration en tête d'article, fichier du dossier de l'article ; sert aussi de vignette sur la page d'accueil, à la place de la couverture de la galerie |
| `brouillon` | non | `true` : l'article n'est pas publié |

Le HTML brut n'est pas interprété : tout s'écrit en Markdown (gras, liens,
listes, tableaux, notes de bas de page `[^1]`).

### Photos et images

- **Photos de personnes** (concours, événements, jeunes) : jamais dans ce
  dépôt. Elles sont publiées en galerie depuis l'administration de drop, puis
  affichées sous l'article avec le champ `galerie`. Un dépôt Git public garde
  tout fichier dans son historique : une photo ne pourrait plus en être
  retirée à la demande d'une personne photographiée.
- **Seule exception** : des archers vus de dos, de loin, sans visage
  reconnaissable (photos d'ambiance de `static/images/`).
- **Illustrations sans personne** (plan, affiche, schéma, logo) : dans le
  dossier de l'article, en JPEG, PNG ou WebP de taille raisonnable (moins
  de 300 Ko), sans métadonnées. Les insérer avec `![description](fichier.jpg)`.
- Les documents (mandat de concours en PDF...) se placent aussi dans le
  dossier de l'article et se lient par leur nom : `[mandat](mandat.pdf)`.

## Pages, encadrants, questions fréquentes

- Une page de `contenu/pages/` déclare son adresse (`url`), l'entrée du menu
  commun mise en évidence (`menu` : `accueil`, `compagnie`, `pratiquer`...)
  et, si besoin, un `gabarit` particulier :

  | Gabarit | Rôle |
  | --- | --- |
  | `rubrique` | Le texte, puis une carte par sous-page (adresse directement en dessous) |
  | `frise` | Les `##` (périodes) et `###` (étapes datées) dessinés en frise |
  | `acces` | Lieux avec une carte OpenStreetMap, décrits dans le champ `cartes` |
  | `roys`, `equipe`, `faq` | Pages lues dans `donnees/` |
  | `accueil`, `articles`, `galeries` | Pages propres à ces rubriques |

- Champs facultatifs d'une sous-page de rubrique : `ordre` (position de sa
  carte, nombre entier) et son illustration, soit `image` (fichier de
  `static/images/`, par exemple `/images/jeu-arc-allee-tir.webp`), soit
  `galerie` (adresse d'une galerie de drop dont la couverture illustre la
  carte). `image` l'emporte si les deux sont donnés.
- Encadrants (`donnees/equipe.yaml`) : `nom`, `presentation` (une ligne par
  point) et, facultatif, `licence` (numéro FFTA) pour le lien « Son
  palmarès » vers sa page du palmarès, à ne renseigner que si elle existe.
- Les encadrants, les Roy et le bureau (`roys.yaml`, une entrée par année ou
  par événement) et les questions fréquentes se modifient dans `donnees/`.
- Portraits des encadrants : galerie `encadrants` de drop, publiée sans être
  listée, où la description de chaque photo est le nom exact de la personne
  dans `donnees/equipe.yaml`. Sans portrait, la page affiche les initiales.
- Supprimer ou renommer une page impose d'ajouter son ancienne adresse dans
  `donnees/redirections.yaml`.

## Recherche

La génération écrit `dist/recherche.json`, l'index des pages du site
(pages, actualités, une entrée par encadrant) : titre, adresse, rubrique,
résumé et texte. Le composant de recherche de la charte le lit avec ceux
d'infos et du palmarès.

## Plan du site

La page `/plan-du-site/` (gabarit `plan`, lien en pied de page) liste toutes
les pages. Celles de ce site sont écrites à la génération, rangées par entrée
du menu et selon leur adresse, avec toutes les actualités publiées. Celles
d'infos et du palmarès sont lues en direct dans leur `recherche.json` par
`static/js/plan.js` ; sans JavaScript, un lien vers leur accueil les remplace.
Le plan n'est pas repris dans l'index de recherche.

## Signaler une faille : security.txt

La génération écrit aussi `dist/.well-known/security.txt` (RFC 9116), qui
indique où signaler une faille de sécurité : le formulaire de contact, sujet
« site » (webmestre). Sa date d'expiration, obligatoire, est repoussée d'un an
à chaque génération : un site redéployé au moins une fois par an reste
valide. Le dossier `.well-known` étant caché, le workflow de déploiement le
publie avec `include-hidden-files: true`.

## Vérifier en local

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
python scripts/build.py --check       # validate the content only
python scripts/build.py               # generate dist/
(cd dist && python3 -m http.server 8000)
```

Le site est alors visible sur <http://localhost:8000/>. La validation refuse
notamment un en-tête incomplet, une date différente de celle du dossier, un
fichier lié introuvable ou une redirection vers une page inexistante.

Par défaut, les pages générées chargent la charte (styles, polices et menu
commun) depuis `https://charte.arcpontoise.fr`, et les liens du menu mènent à
`https://arcpontoise.fr`. `scripts/build.py` lit ces adresses dans des
variables d'environnement, à fixer au moment de la génération :

| Variable | Valeur par défaut | Rôle |
| --- | --- | --- |
| `SITE_URL` | `https://arcpontoise.fr` | Liens canoniques, flux, plan, attribut `site` du menu |
| `CHARTE_URL` | `https://charte.arcpontoise.fr` | Charte : CSS, polices, logo, `js/menu.js` |
| `GALERIES_URL` | `https://photos.arcpontoise.fr` | Hôte des galeries photo |
| `STATS_URL` | `https://stats.arcpontoise.fr` | Mesure d'audience (Matomo) |
| `PALMARES_URL` | `$SITE_URL/palmares` | Liens des encadrants vers leur palmarès |

Pour un essai en local, seule la vitrine est à lancer : la charte publiée
reste utilisée, et le menu qu'elle fournit pointe vers la copie locale
grâce à l'attribut `site` (qui accepte `http://localhost`) :

```bash
SITE_URL=http://localhost:8000 PALMARES_URL=https://arcpontoise.fr/palmares \
  python scripts/build.py
(cd dist && python3 -m http.server 8000)
```

Le menu ramène vers la copie locale tous les liens sous `https://arcpontoise.fr`,
y compris ceux du palmarès (`/palmares/...`), qui ne sont pas servis en local
et y donnent une erreur 404 ; les liens vers infos, drop et contact restent
ceux des sites publiés. `PALMARES_URL` garde les liens des encadrants vers le
palmarès publié.

Pour tester aussi une modification de la charte (menu, styles), servez en
plus votre copie du dépôt [charte](https://github.com/arcpontoise/charte),
après y avoir lancé `python scripts/build_menu.py`, et ajoutez
`CHARTE_URL=http://localhost:8001` à la génération :

```bash
(cd ../arcpontoise_charte && python3 -m http.server 8001)   # local clone of the charte
```

Ces adresses sont reprises dans la politique de sécurité du contenu de
chaque page : une adresse locale y est donc autorisée sans autre réglage.

Contrôles lancés par la CI (job `lint`, obligatoire avant fusion) :

```bash
yamllint .
ruff check scripts && ruff format --check scripts
python scripts/build.py --check
npm ci && npm run lint:css && npm run lint:js && npm run lint:md
```

## Sécurité

- **Aucun code serveur** ; le contenu est du Markdown sans HTML brut.
- **Politique de sécurité du contenu** (balise `meta` de chaque page) : seuls
  ce site, la charte et l'hôte des galeries sont autorisés ; aucun script ni
  style en ligne. La recherche du bandeau (charte) peut lire les fichiers
  `recherche.json` de `arcpontoise.fr` et `infos.arcpontoise.fr`.
- **Composant des galeries** (`static/js/arc-galerie.js`) : construit la
  page avec les fonctions du navigateur, sans jamais interpréter de HTML venu
  des listes JSON.
- **Mesure d'audience** : Matomo hébergé par la compagnie
  ([stats](https://github.com/arcpontoise/stats)), réglé pour l'exemption de
  consentement de la CNIL ; `static/js/stats.js` est une copie de
  `suivi/stats.js` de ce dépôt. Aucune publicité, aucun autre traceur : voir
  la page des mentions légales.

## Domaine `arcpontoise.fr`

Le site est publié par GitHub Pages sous le domaine `arcpontoise.fr`,
déclaré dans les réglages Pages du dépôt (et vérifié dans les réglages de
l'organisation) :

- DNS : apex en A et AAAA vers GitHub Pages, `www` en CNAME vers
  `arcpontoise.github.io` ;
- `arcpontoise.github.io` et `www.arcpontoise.fr` redirigent vers
  `https://arcpontoise.fr/` ;
- le palmarès (dépôt `palmares`) est servi sous `arcpontoise.fr/palmares/` ;
- `SITE_URL` (`.github/workflows/deploy.yml`) vaut `https://arcpontoise.fr` :
  liens canoniques et flux des actualités.

L'attribut `site` du menu commun (voir le README de la charte) reste
disponible pour un aperçu publié sous une autre adresse.
