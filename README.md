# الموقع الأكاديمي للأستاذ الدكتور عبد الخالق حماني
# Site académique — Pr. Abdelkhalq Hamani

Version statique du site public existant, compatible avec GitHub Pages. Export du 24/12/2026 à partir de la version publiée 29. Le contenu publié du CMS ne comportait ni nouveaux éléments ni modifications à la date de l’export. Les pages, les trois langues, les images, le PDF disponible et les liens publics sont conservés.

## Mise en ligne sans programmation

1. Décompressez l’archive ZIP sur votre ordinateur.
2. Connectez-vous à https://github.com/new et créez un dépôt public nommé `site-academique` (ou `VOTRE-NOM.github.io` pour un site personnel à la racine).
3. Dans le dépôt, choisissez **Add file → Upload files**, puis téléversez les fichiers extraits et le sous-dossier `resources`. Le fichier `index.html` doit se trouver à la racine du dépôt, pas dans un sous-dossier supplémentaire. N’envoyez pas le ZIP lui-même.
4. Si le fichier caché `.nojekyll` est absent après le téléversement, créez-le à la racine par **Add file → Create new file** et validez le commit.
5. Ouvrez **Settings → Pages → Build and deployment → Source: Deploy from a branch** ; sélectionnez **main** puis **/ (root)**, cliquez **Save**.
6. Ouvrez l’adresse indiquée par GitHub après le déploiement (par exemple https://VOTRE-NOM.github.io/site-academique/).
7. Vérifiez toutes les rubriques et les liens ainsi que la version mobile et les trois langues avant de relier le domaine existant.

Documentation : https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Modifier le contenu

- `index.html` : structure, rubriques, liens et contenu de base.
- `translations.js` : les textes arabe, français, anglais. Pour un texte multilingue, modifier les valeurs correspondant à sa clé `data-i18n` dans chacun des dictionnaires.
- `styles.css` : mise en page, couleurs et styles.
- `app.js` : navigation et sélecteur de langue.
- `resources/` et les images : fichiers publics et supports.

Pour une petite modification, ouvrez le fichier voulu sur GitHub, cliquez sur l’icône de crayon, puis enregistrez avec **Commit changes**. Pour des modifications plus importantes, sauvegardez une copie locale et testez-la avant de publier.

## Important — domaine et administration

Cette version est statique et autonome. GitHub Pages n’héberge pas la logique serveur, la base de données, le stockage des téléversements ni la connexion sécurisée de l’ancienne page `/admin`. Aucun mot de passe, secret, donnée de session ou fichier de configuration d’hébergement n’est inclus. Pour retrouver une administration visuelle sur GitHub, une solution CMS reliée à GitHub et une authentification sûre devront être configurées séparément.

Ne modifiez pas le DNS d’OVHcloud avant d’avoir testé la publication sur le lien GitHub. Le site d’origine reste intact. Le domaine `hamaniabdelkhalq.com` est actuellement relié à ChatGPT Sites ; le présent export ne le transfère pas automatiquement. Pour le relier ensuite, utilisez les instructions **Custom domain** de GitHub Pages et vérifiez les deux adresses HTTPS. Ne retirez pas l'ancienne configuration avant d'avoir préparé le retour arrière.

## دليل سريع بالعربية
فك ضغط الملف، أنشئ مستودعًا عامًا على GitHub، وارفع جميع محتويات المجلد المستخرج بحيث يكون index.html في الجذر. من الإعدادات اختر Pages ثم main و/(root) واحفظ. اختبر رابط GitHub أولًا قبل تحويل نطاق OVHcloud. النسخة مخصصة للعرض العام ولا تنقل لوحة الإدارة أو الرمز السري؛ يمكن تعديل النصوص والترجمات والملفات مباشرة في مستودع GitHub.
