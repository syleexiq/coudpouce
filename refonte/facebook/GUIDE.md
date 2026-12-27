# Actualités du site reprises automatiquement depuis Facebook

Le site affiche les **3 dernières publications** de la page Facebook Coud'Pouce, en texte seul, avec un lien « Lire sur Facebook ». Une nouvelle publication apparaît sur le site **en 10 minutes au plus**, sans rien toucher.

Comment ça marche :

```
Page Facebook  →  script Google (panneau des box)  →  site
                  lit les 3 dernières publications   met en page les cases
                  avec un jeton d'accès de la page
```

Tant que le jeton n'est pas installé, le site affiche les 3 publications de secours écrites à la main.

Compter environ 20 minutes. Il faut être **administrateur de la page Facebook** Coud'Pouce.

---

## 1. Créer l'application Facebook (une seule fois)

1. Aller sur <https://developers.facebook.com/> et se connecter avec le compte administrateur de la page.
2. Accepter de devenir développeur si Facebook le demande.
3. **Mes apps → Créer une app**.
4. Cas d'usage : choisir **« Autre »**, puis le type **« Entreprise »**.
5. Nom : `Coud'Pouce site`. Valider.

L'application peut rester en **mode développement** : comme vous êtes administrateur de la page, vous n'avez pas besoin de la faire valider par Meta.

## 2. Obtenir le jeton de la page

1. Ouvrir l'**Explorateur de l'API Graph** : <https://developers.facebook.com/tools/explorer/>.
2. En haut à droite, choisir l'application `Coud'Pouce site`.
3. Dans **Autorisations**, ajouter `pages_show_list` et `pages_read_engagement`.
4. Cliquer sur **Generate Access Token** et autoriser la page Coud'Pouce.
5. Dans **Utilisateur ou page**, choisir la page **Coud'pouce**. Le champ du jeton contient maintenant un **jeton de page**.
6. Cliquer sur l'icône ⓘ à gauche du jeton, puis **Ouvrir dans l'outil de débogage du jeton d'accès**.
7. En bas, cliquer sur **Prolonger le jeton d'accès**. Recopier le nouveau jeton : il n'expire pas tant que votre mot de passe et vos droits sur la page ne changent pas.
8. Noter aussi l'**identifiant de la page** (affiché dans l'explorateur, ex. `264386020330451`).

Le jeton est un mot de passe : ne le collez jamais dans le code, dans un e-mail ou sur GitHub.

## 3. Installer le code dans le script Google

1. Ouvrir le projet Apps Script du panneau des box (celui qui sert déjà les bornes).
2. **Fichiers → +  → Script**, nommer le fichier `facebook`, et y coller le contenu de `facebook.gs` **sans la fonction `doGet`** (supprimer les 3 lignes `function doGet(e) { … }`).
3. Ouvrir le fichier qui contient votre `doGet` existant et ajouter **tout au début** de la fonction :

   ```js
   if (e && e.parameter && e.parameter.action === 'fb') return fbReponse_();
   ```

4. **Paramètres du projet (roue dentée) → Propriétés du script → Ajouter** :
   - `FB_PAGE_ID` : l'identifiant de la page ;
   - `FB_PAGE_TOKEN` : le jeton prolongé.
5. Dans l'éditeur, choisir la fonction `testerFacebook` et cliquer sur **Exécuter**. Le journal doit afficher les 3 dernières publications.
6. **Déployer → Gérer les déploiements → modifier (crayon) → Version : Nouvelle version → Déployer.** L'adresse du script ne change pas.

## 4. Vérifier

Ouvrir dans le navigateur :

```
https://script.google.com/macros/s/AKfycbz72Vm1enhZaPk6MkDDegcho7bVd5tCBbUf1W9TBpPgZaPsJuJdWt7Bk9i6_80IPM6JGw/exec?action=fb
```

La réponse doit commencer par `{"ok":true,"posts":[`. Recharger ensuite la page Actus du site : les cases affichent vos dernières publications.

---

## Bon à savoir

- **Ce qui est affiché** : la date, la première phrase comme titre (si elle est courte), puis un extrait du texte. Les emojis sont retirés des titres, les `@followers` et les mots-dièse de fin sont supprimés. Les publications sans texte (photo seule) sont ignorées.
- **Si Facebook est en panne**, le script renvoie la dernière liste valide qu'il a gardée en mémoire.
- **Si le jeton cesse de fonctionner** (changement de mot de passe, perte des droits d'administrateur), refaire l'étape 2 et remplacer `FB_PAGE_TOKEN`.
- **Version de l'API** : le script utilise `v23.0`. Meta retire les anciennes versions au bout de 2 ans environ ; il suffira alors de changer `FB_VERSION` en haut du fichier.
- **Autre option** : le code peut aussi tourner dans un projet Apps Script séparé (garder `doGet`, déployer en « Application Web », accès « Tout le monde »), puis remplacer l'adresse `FB_API` dans la page du site.
