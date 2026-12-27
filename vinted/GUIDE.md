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
- **Cadrage** : appareil branché au PC, sur trépied, à la même distance. L'article remplit le cadre.
- **Ordre des photos** : face, dos, étiquette de marque, étiquette de taille et composition, gros plan matière, chaque défaut.

Option **Détourer** : à cocher quand le fond n'est pas propre. Le détourage se fait dans le navigateur, sur le poste (aucune photo n'est envoyée ailleurs). Le module (~40 Mo) se télécharge à la première utilisation, puis il est gardé en mémoire.

## Photos en direct avec l'appareil branché au PC

Dans « Nouvel article », le bouton **📷 Photographier avec l'appareil branché** affiche l'image de la caméra en direct. Chaque photo prise passe automatiquement au format de l'annonce (recadrage, lumière, fond).

- **Quel appareil ?** Toute caméra que Windows voit comme une webcam :
  - une webcam ou une caméra document en USB ;
  - un appareil photo reflex ou hybride, avec le logiciel « webcam » gratuit de sa marque (Canon EOS Webcam Utility, Nikon Webcam Utility, Sony Imaging Edge Webcam, Fujifilm X Webcam) ou une carte de capture HDMI.
- **Déclencher** : le gros bouton jaune, la barre **Espace**, ou une télécommande de présentation (touche « page suivante »). Le retardateur évite le flou quand on appuie sur l'appareil.
- **Rotation** : si l'appareil est tourné à la verticale sur le trépied (conseillé pour les vêtements), choisissez la rotation : l'image garde toute sa définition.
- **Cadre jaune** : la zone gardée dans l'annonce. L'article doit tenir dedans.
- **Guidage** : l'encadré jaune indique la photo suivante (face, dos, étiquette de marque…).
- La première fois, le navigateur demande l'autorisation d'utiliser la caméra : cliquez sur « Autoriser ».
- Si la caméra ne s'affiche pas, fermez les logiciels qui l'utilisent déjà (Teams, Zoom, logiciel de l'appareil).

## Étiquettes et code-barres

Chaque article a une étiquette avec sa référence, son prix et un **code-barres** (Code 128).

- **Imprimer** : cochez « Imprimer l'étiquette après l'enregistrement » dans « Nouvel article », ou utilisez « Étiquettes » dans Stock (articles cochés) ou dans Scanner.
- **Formats** (Réglages) : planche A4 de 21 étiquettes 63,5 × 38,1 mm, planche A4 de 24 étiquettes 70 × 37 mm, ou rouleau pour imprimante d'étiquettes (57 × 32 mm ou 50 × 25 mm).
- **Planche entamée** : indiquez la première case libre au moment d'imprimer.
- Dans la fenêtre d'impression : marges « Aucune » et échelle 100 %. Testez d'abord sur une feuille ordinaire posée sur une planche.

## Scanner (douchette)

N'importe quelle douchette USB, 2,4 GHz ou Bluetooth qui fonctionne « comme un clavier » convient (par exemple Inateck BCST-21 en version 1D, environ 30 €). Aucun logiciel à installer : branchez le dongle, c'est tout.

- **Page Scanner**, mode « Liste et changement de statut » : scannez les étiquettes, les articles s'ajoutent à la liste (un bip par article, un double bip grave si la référence est inconnue). Puis un clic :
  - « Prêt à publier », « En ligne », « Vendu » (le prix réel de chaque article est demandé) ou « Expédié » ;
  - ou « Changer l'emplacement » pour ranger tout le lot dans un bac.
  - Un bouton **Annuler** permet de revenir en arrière après une erreur.
- **Exemple, l'expédition** : scannez chaque colis prêt à partir, puis cliquez « Passer en Expédié ». La date d'expédition est enregistrée.
- **Mode « Consulter un article »** : un scan affiche la fiche de l'article (statut, prix, emplacement) avec les boutons Publier, Modifier et Réimprimer l'étiquette.
- **Scan depuis n'importe quel onglet** : un scan hors d'un champ de saisie ouvre directement la page Scanner.
- **Étiquette abîmée** : tapez la référence complète ou seulement son numéro (par exemple 12) puis Entrée.
- **Clavier** : l'atelier corrige tout seul une douchette réglée en clavier anglais (QWERTY) sur un PC français. Si des caractères restent faux, réglez la douchette en « French / AZERTY » avec le code de son manuel.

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

**Mise à jour du script** : à chaque nouvelle version de `vinted.gs`, recollez le code puis **Déployer → Gérer les déploiements → Modifier (crayon) → Version : Nouvelle version → Déployer**. L'adresse ne change pas. La colonne « envoyele » (date d'expédition) s'ajoute toute seule à la feuille.

## Réglages utiles

- **Format et fond** des photos, marge autour de l'article, ombre.
- **Grille de prix** par catégorie (prix de base pour un article en très bon état) ; coefficients : neuf avec étiquette × 1,6, neuf sans étiquette × 1,35, bon état × 0,75, satisfaisant × 0,5 ; marques premium × 2, recherchées × 1,4. À ajuster avec les premiers mois de ventes.
- **Paragraphe de fin** des annonces et préfixe des références.

## Pistes pour la suite

- Imprimante d'étiquettes thermique, pour imprimer chaque étiquette dès l'enregistrement sans planche.
- Statistiques par catégorie et par marque, pour affiner la grille de prix.
- Rédaction assistée par IA à partir des photos, si vous changez d'avis (quelques centimes par article).
