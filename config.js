/* Coud’pouce – réglages communs à toutes les pages.
   À envoyer une seule fois sur GitHub, puis à ne modifier que si l’adresse du serveur change.
   Aucun secret ici : l’adresse du serveur peut être publique, la sécurité est gérée par le serveur. */
window.COUDPOUCE = {
  api: "",       // adresse de l’application web Google Apps Script (…/exec). Vide = mode démonstration
  email: "",     // facultatif : adresse proposée pour envoyer aussi le compte rendu par e-mail
  cartoKey: ""   // facultatif : clé CARTO pour un autre fond de carte
};
