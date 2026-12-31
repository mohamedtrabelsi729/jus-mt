# JUS MT

Site de jus pétillants pour une marque tunisienne fictive, basée à Tunis. Huit saveurs : grenade, citron vert, mangue, mûre, fraise, myrtille, kiwi et framboise. Les saveurs, les prix et l'histoire de la marque sont des exemples modifiables. Toutes les images, les polices et le code sont locaux.

Le site existe en trois langues : arabe (dialecte tunisien), français et anglais. Les prix sont en dinar tunisien (DT), stockés en millimes.

## Lancer le site

Ouvre `index.html` directement après décompression, ou lance cette commande depuis le dossier du site, puis ouvre [l'aperçu local](http://127.0.0.1:4198/).

```sh
python -m http.server 4198 --bind 127.0.0.1
```

L'adresse locale permet au navigateur de garder le panier et la langue choisie. Si le navigateur bloque le stockage, le panier reste dans la page en cours. Le bouton de copie affiche le texte à sélectionner si le presse-papiers est refusé. La commande est une démo : pas de paiement, pas d'envoi à une boutique, aucune collecte de données.

## Langues

- Le sélecteur `العربية / FR / EN` est dans l'en-tête sur ordinateur et dans le menu sur mobile.
- L'arabe s'affiche de droite à gauche, le français et l'anglais de gauche à droite. La page change de sens et de police d'affichage.
- Le choix de langue est gardé sous la clé `jus-mt-lang`.

## Utilisation

- Sur ordinateur, fais défiler pour changer de saveur, ou utilise les flèches ou les fruits. Le bouton « Voir le menu » mène directement à tous les jus.
- Sur mobile, fais glisser le verre horizontalement ou touche un fruit. Le défilement vertical mène au menu.
- Depuis « Prépare ton verre », choisis la taille, la glace, le sucre et la quantité, puis ajoute au panier. Les verres avec les mêmes options se regroupent. Tu peux changer la quantité, supprimer et copier le résumé.
- Le son est optionnel. Le réglage « réduire les animations » du système coupe les effets et les transitions et permet le choix direct.

## Modifier

- `app.js` contient les noms, descriptions, ingrédients et couleurs des boissons dans `flavours`, avec les traductions `ar`, `fr` et `en`. Les textes de l'interface sont dans `TEXT`. Les prix sont en millimes (1 DT = 1000 millimes). Le supplément grande taille est dans `largeExtra`. Le compteur `08` et les étapes de défilement suivent le nombre de saveurs automatiquement.
- Pour ajouter une saveur : ajoute une entrée dans `flavours` avec son image `assets/<id>.webp` (900 × 1350, fond transparent), sa vignette `assets/<id>-sm.webp` (184 × 276) et six images d'accompagnement dans `art`. La grille des pastilles se met en page seule (4 par rangée).
- Les verres de fraise, myrtille, kiwi et framboise sont des photos réalistes détourées avec `tools/key.py` (fond chromatique bleu retiré, reflet bleu neutralisé, ombre au sol effacée). Les fruits d'accompagnement (fraise, myrtille, tranche de kiwi, framboise) sont aussi des photos détourées.
- `liquid.js` dessine le versement et la vague. `style.css` gère l'interface, `menu.css` le menu et les fenêtres, `responsive.css` les tailles et la réduction de mouvement.
- `index.html` contient le texte de l'histoire, les boutons d'options et les icônes. `assets/` contient les images WebP et les polices Lalezar et Alexandria avec leurs licences.
