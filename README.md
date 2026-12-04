# Portfolio — Ramatoulaye Sow

Site portfolio statique d'une seule page (HTML, CSS et JavaScript vanilla), conçu à partir du CV et du portfolio PDF de Ramatoulaye Sow dans la même palette de couleurs (`#FAF8F1`, `#FAC9C9`, `#F2ADC0`, `#DB5C5C`, `#6B3E3E`).

## Aperçu local

- **Directement** : double-cliquez sur `index.html` pour l'ouvrir dans le navigateur.
- **Avec un serveur local** :
  ```bash
  python3 -m http.server 8000
  ```
  puis ouvrez `http://localhost:8000`.

## Structure

```
portfolio_rama/
├── index.html                   # Contenu complet de la page
├── css/styles.css               # Palette, mise en page responsive et animations
├── js/script.js                 # Menu mobile, compteurs, filtres et lightbox
├── assets/
│   ├── CV_Ramatoulaye_Sow.pdf   # CV téléchargeable
│   └── img/                     # Images WebP optimisées
├── scripts/extract_assets.py    # Script d'extraction des images depuis le PDF
└── tests/                       # Tests automatisés (`node --test "tests/*.test.mjs"`)
```

## Modifier le site

- **Textes, chiffres, expériences ou coordonnées** : éditez directement `index.html`.
- **Ajouter une réalisation dans la galerie** :
  1. Placez l'image optimisée dans `assets/img/`.
  2. Dupliquez un bloc `<li class="work" data-cat="...">` dans la section `#realisations` de `index.html`.
     - Catégories disponibles : `instagram`, `tiktok`, `snapchat`, `canva`.
     - Ajoutez la classe `work--phone` pour afficher l'image dans un cadre de téléphone.
- **Mettre à jour le CV** : remplacez `assets/CV_Ramatoulaye_Sow.pdf`.

## Vérification

```bash
node --test "tests/*.test.mjs"
```

## Déploiement

- **GitHub Pages** : poussez le dépôt sur GitHub, puis activez *Settings → Pages → Deploy from a branch* (`main`, dossier `/ (root)`).
- **Netlify** : glissez-déposez simplement le dossier du projet sur [app.netlify.com/drop](https://app.netlify.com/drop).
