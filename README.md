# SEGI – Site web (React + Vite)

## Démarrer
```bash
npm install
npm run images   # télécharge les photos de l'ancien site segi.ma dans public/images/
npm run dev      # développement
npm run build    # production -> dossier dist/
```
`npm run images` lit `scripts/images.json` (nom attendu → URL d'origine) et ignore les fichiers déjà présents.
Une image qui échoue s'affiche comme cadre pointillé : déposez-la à la main dans `public/images/` avec le nom indiqué.

## Navigation
- **Menu** : Accueil · À propos · Nos secteurs (sous-menu des 6 secteurs) · Contact. Le menu reste actif sur les pages de secteur.
- **Accueil** : points de navigation à droite (suivi de la section visible) ; `SectionLink` pour pointer une section
  depuis n'importe quelle page (ex. pied de page). Les sections sont listées dans `homeSections` (`src/data.js`).
- **Fiche secteur** : barre collante pour changer de secteur, boutons précédent / suivant, devis pré-rempli (`/contact?secteur=...`).
- Le titre de l'onglet change à chaque page ; retour en haut automatique ; Échap ferme le menu mobile.

## Structure
```
src/
  data.js             tout le contenu (source : segi.ma)      main.jsx / App.jsx  routes
  styles.css          base      animations.css  animations, navigation, pages
  pages/              Home, About, Sectors, Sector, Contact, NotFound
  components/         Header, Footer, SectionLink, SectionNav, SectorNav, Social, CTA, PageHero, Img, Reveal, ...
  components/home/    Hero (diaporama), Stats, Pillars, AboutTeaser, ExpertiseShowcase, SectorsBand, Equipment, PartnersMarquee
scripts/              fetch-images.mjs + images.json
```

## À personnaliser
- Réseaux sociaux : `contact.social` dans `src/data.js` (seul LinkedIn est renseigné ; les icônes vides sont masquées).
- Formulaire : `formEndpoint` dans `src/data.js` (Formspree, EmailJS, API...). Vide = ouvre le client mail avec le message pré-rempli.
- Logo : `public/images/logo.png` (recadré, fond transparent) et `favicon.png`.
- Partenaire n°5 (`partenaire-5.png`, fichier `732171.png` sur l'ancien site) : indiquez son nom dans `partners`.

