# Guide du portfolio

## Lien du site
- Portfolio en ligne (GitHub Pages) : https://barry-koumy.github.io/portfolio/
- Dépôt GitHub : https://github.com/Barry-Koumy/portfolio

## Structure du projet
- `index.html` — page principale du portfolio
- `css/style.css` — feuille de style
- `js/main.js` — scripts (interactions, animations, etc.)
- `assets/img/` — images utilisées sur le site
- `cv/` — versions du CV (PDF et Word, FR et EN)
  - `CV_Barry_Koumy_Data_Analyst.pdf` — CV Data Analyst en français (copié dans `assets/CV-Mohamadou-Cire-Barry.pdf` pour le site)
  - `CV_Barry_Koumy_Data_Analyst_EN.pdf` — CV Data Analyst en anglais
  - `CV_Barry_Koumy_Developpeur.pdf` / `CV_Barry_Koumy_EN.pdf` — anciennes versions développeur
  - fichiers `.docx` correspondants (modifiables)

## Déploiement
- Le site est publié via **GitHub Pages** depuis la branche `main`.
- Chaque `git push` sur `main` met à jour automatiquement le site en ligne (délai de quelques minutes).

## Mettre à jour le site
1. Modifier les fichiers localement (`index.html`, `css/`, `js/`, etc.)
2. Vérifier les changements : `git status` puis `git diff`
3. Commit : `git add <fichiers>` puis `git commit -m "message"`
4. Push : `git push origin main`

## Notes
- Pas de nom de domaine personnalisé configuré (pas de fichier `CNAME`) — l'URL reste celle de GitHub Pages.
