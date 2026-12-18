# Blog Personnel — Frontend (React + Vite + Tailwind CSS)

## Lancer en local
Il faut Node.js 22 et l'API (`blog-backend`) démarrée.
```bash
npm install
cp .env.example .env     # Windows : copy .env.example .env
npm run dev              # http://localhost:5173
```

## Mise en ligne sur GitHub Pages
1. Mettre l'API en ligne (voir le README de `blog-backend`).
2. Pousser ce projet sur un dépôt `blog-frontend`, branche `main`.
3. **Settings > Pages > Source** : *GitHub Actions*.
4. **Settings > Secrets and variables > Actions > Variables** : créer `VITE_API_URL`
   avec `https://VOTRE_COMPTE.pythonanywhere.com/api`.
5. Onglet **Actions** : relancer « Déploiement GitHub Pages » (*Run workflow*).

Site : `https://VOTRE_PSEUDO.github.io/blog-frontend/`

## Organisation
```
src/
  api/          appels HTTP vers l'API
  context/      session de l'utilisateur
  hooks/        chargement des données
  components/   éléments réutilisables
  pages/        une page par route
  utils/        mise en forme
```
