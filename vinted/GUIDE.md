# Atelier Vinted Coud'Pouce : guide

L'outil prépare tout ce qui peut l'être avant Vinted : photos homogènes, annonce rédigée, prix conseillé, référence, étiquette, suivi du stock et des ventes. **La mise en ligne sur Vinted reste manuelle** : Vinted ne propose pas d'API publique et interdit les robots, qui exposent le compte à une suspension. Elle prend environ 2 minutes par article grâce aux boutons « Copier ».

## Le circuit d'un article

1. **Tri** : l'article est retenu pour Vinted (bon état, marque ou pièce recherchée).
2. **Studio photo** : 4 à 8 photos sur le poste dédié (voir ci-dessous).
3. **Nouvel article** : glisser les photos, remplir la fiche, enregistrer. L'outil :
   - recadre toutes les photos au même format (1200 × 1600 par défaut) et égalise la lumière ;
   - détoure si besoin et pose l'article sur le fond Coud'Pouce, avec une ombre légère ;
   - propose le prix à partir de la grille ;
   - rédige le titre et la description ;
   - attribue une référence (CP-2026-0001…) et télécharge les photos dans un dossier `CP-2026-0001.zip`.
4. **Étiquette** : onglet Stock, « Imprimer les étiquettes » (planche de 3 × 7 étiquettes, format 63,5 × 38,1 mm). L'étiquette part avec l'article dans son bac de réserve.
5. **Publier** : onglet Publier, choisir l'article, ouvrir « Vendre » sur Vinted et copier chaque champ dans l'ordre. Cliquer « C'est publié ».
6. **Vente** : passer l'article en « Vendu » (le prix réel est demandé), puis « Envoyé » une fois le colis déposé.

Le tableau de bord du Stock affiche les articles prêts, en ligne et vendus, le chiffre d'affaires, le délai moyen de vente, et signale les articles en ligne depuis plus de 30 jours (à baisser ou à republier).

## Le studio photo : la clé d'un rendu homogène

Le logiciel égalise et recadre, mais il ne rattrape pas une photo prise n'importe où. Un coin « studio » fixe suffit :

- **Fond** : un mur ou un grand carton blanc cassé, toujours le même. Avec un fond propre, inutile de détourer (plus rapide).
- **Lumière** : près d'une fenêtre sans soleil direct, ou deux lampes LED « lumière du jour » (5 000 K) de chaque côté. Jamais le flash.
- **Support** : toujours le même cintre en bois (ou un mannequin) pour le porté ; à plat sur le fond pour le reste.
- **Cadrage** : téléphone ou appareil sur trépied, à la même distance. L'article remplit le cadre.
- **Ordre des photos** : face, dos, étiquette de marque, étiquette de taille et composition, gros plan matière, chaque défaut.

Option **Détourer** : à cocher quand le fond n'est pas propre. Le détourage se fait dans le navigateur, sur le poste (aucune photo n'est envoyée ailleurs). Le module (~40 Mo) se télécharge à la première utilisation, puis il est gardé en mémoire.

## Vinted Pro

Une association qui vend régulièrement doit utiliser un **compte Vinted Pro** (ouvert aux associations loi 1901 enregistrées en France), distinct de tout compte personnel et avec sa propre adresse e-mail. Inscription : <https://www.vinted.fr/pro>. À vérifier avec Vinted au moment de l'inscription : frais, facturation et obligations (mentions vendeur professionnel, droit de rétractation).

À éviter, car contraire aux règles de Vinted : robots de publication ou de « remontée » d'annonces, messages en masse aux acheteurs, outils qui se connectent au compte à votre place.

## Installation

### Mode local (immédiat)

Ouvrir la page de l'outil sur le poste dédié : tout fonctionne, le stock est gardé dans le navigateur de ce poste. Exporter régulièrement le stock en CSV (onglet Stock).

### Stock partagé (recommandé, ~10 minutes)

1. Créer une feuille Google « Stock Vinted Coud'Pouce ».
2. **Extensions → Apps Script**, coller le contenu de `vinted.gs` à la place du code existant.
3. **Paramètres du projet → Propriétés du script → Ajouter** : `ATELIER_PASSWORD` = le mot de passe choisi pour l'atelier.
4. **Déployer → Nouveau déploiement → Application Web** ; « Exécuter en tant que : moi » ; « Accès : tout le monde ». Autoriser, puis copier l'adresse qui se termine par `/exec`.
5. Dans l'outil, onglet **Réglages** : coller l'adresse, saisir le mot de passe, « Se connecter ». Les articles déjà saisis en mode local peuvent être envoyés dans la feuille.

La session dure 6 heures, puis l'outil redemande le mot de passe. La feuille reste lisible et modifiable directement dans Google Sheets.

## Réglages utiles

- **Format et fond** des photos, marge autour de l'article, ombre.
- **Grille de prix** par catégorie (prix de base pour un article en très bon état) ; coefficients : neuf avec étiquette × 1,6, neuf sans étiquette × 1,35, bon état × 0,75, satisfaisant × 0,5 ; marques premium × 2, recherchées × 1,4. À ajuster avec les premiers mois de ventes.
- **Paragraphe de fin** des annonces et préfixe des références.

## Pistes pour la suite

- Imprimante d'étiquettes thermique et code-barres sur l'étiquette, pour retrouver un article en un scan.
- Statistiques par catégorie et par marque, pour affiner la grille de prix.
- Rédaction assistée par IA à partir des photos, si vous changez d'avis (quelques centimes par article).
