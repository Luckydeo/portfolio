# Portfolio de Deogratias NSENGIMANA (HTML / CSS / JavaScript)

## Contenu
- `index.html` : la page (toutes les sections)
- `style.css` : le design (thème sombre / clair)
- `script.js` : langues FR/EN, compétences, projets, parcours, formulaire
- `404.html` : page d'erreur personnalisée
- `assets/` : votre photo, images des projets, icône
- `cv/` : placez ici votre CV nommé `CV-Deogratias-Nsengimana.pdf`

## Tester en local
Double-cliquez sur `index.html` (ou utilisez l'extension « Live Server » de VS Code).

## Ce que vous modifiez (en haut de `script.js`)
- `CONFIG` : ajoutez vos liens LinkedIn, X, Facebook, Telegram, Instagram. Un lien vide reste caché.
- `SKILLS` : `s` = Étudié / Pratiqué, `l` = En cours, `e` = À explorer. Changez la lettre pour déplacer une compétence.
- `PROJECTS` : renseignez `github` et `demo` quand les liens existent. Ils apparaissent alors automatiquement.
- `JOURNEY` : l'état initial du parcours (cliquable aussi sur le site).

## Formulaire de contact
- Sans configuration : le bouton ouvre l'application email du visiteur avec le message prêt (mailto). C'est honnête : le message n'est envoyé que si le visiteur clique sur Envoyer.
- Envoi réel sans application email (gratuit) : 1) créez un compte sur https://formspree.io, 2) créez un formulaire avec votre email, 3) copiez son lien `https://formspree.io/f/xxxxxx`, 4) collez-le dans `CONFIG.formEndpoint`.
- Protection anti-spam incluse (champ piège + délai minimum).

## Publier sur internet (gratuit)
1. **Netlify Drop** (le plus simple) : allez sur https://app.netlify.com/drop et glissez-déposez le dossier du portfolio. Le site est en ligne en quelques secondes.
2. **GitHub Pages** : créez un dépôt `portfolio` sur GitHub, envoyez les fichiers, puis Settings > Pages > Branch `main` / racine. Adresse : `https://luckydeo.github.io/portfolio/`.
3. **Vercel** ou **Cloudflare Pages** : importez le dépôt GitHub, sans commande de build, dossier racine `/`.

Après publication, mettez à jour la photo de partage et le lien du site sur votre profil GitHub et LinkedIn.
