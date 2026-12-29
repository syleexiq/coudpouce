/**
 * Atelier Vinted Coud'Pouce : stock partagé dans une feuille Google.
 *
 * Projet Apps Script DISTINCT du panneau des box (même principe).
 * Réglages : Paramètres du projet > Propriétés du script
 *   ATELIER_PASSWORD   mot de passe de l'atelier (à choisir, jamais dans le code)
 * Déploiement : Déployer > Nouveau déploiement > Application Web,
 *   Exécuter en tant que : moi ; Accès : tout le monde.
 */

var FEUILLE = 'Stock';
var COLS = ['sku', 'statut', 'cat', 'type', 'marque', 'taille', 'etat', 'couleur', 'matiere', 'detail',
            'long', 'aiss', 'autre', 'colis', 'defauts', 'prix', 'prixVendu', 'place', 'photos',
            'titre', 'description', 'cree', 'maj', 'enLigne', 'vendule', 'thumb', 'envoyele', 'vcat'];
var SESSION_HEURES = 12;

function doPost(e) {
  var out;
  try {
    var req = JSON.parse(e.postData.contents || '{}');
    if (req.action === 'login') out = login_(req.password);
    else {
      verifier_(req.token);
      if (req.action === 'list') out = { ok: true, items: lire_() };
      else if (req.action === 'save') out = { ok: true, item: enregistrer_(req.item) };
      else if (req.action === 'saveMany') {
        // changement de statut groupé (page Scanner) : chaque article est traité à part, une erreur n'arrête pas les autres
        if ((req.items || []).length > 300) throw new Error('300 articles au maximum par envoi');
        out = { ok: true, results: (req.items || []).map(function (it) {
          try { return { ok: true, item: enregistrer_(it) }; } catch (er) { return { ok: false, error: String(er && er.message || er) }; }
        }) };
      }
      else if (req.action === 'delete') { supprimer_(req.sku); out = { ok: true }; }
      else throw new Error('Action inconnue');
    }
  } catch (err) {
    var msg = String(err && err.message || err);
    out = { ok: false, error: msg, code: /^Session/.test(msg) ? 'session' : '' };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('Atelier Vinted : service actif.');
}

/* ---------- connexion ---------- */
function login_(password) {
  var attendu = PropertiesService.getScriptProperties().getProperty('ATELIER_PASSWORD');
  if (!attendu) throw new Error('ATELIER_PASSWORD non défini dans les propriétés du script');
  var cache = CacheService.getScriptCache(), echecs = +(cache.get('echecs') || 0);
  if (echecs >= 10) throw new Error('Trop d\'essais : réessayez dans 15 minutes');
  Utilities.sleep(400); // ralentit les essais en série
  if (String(password || '') !== attendu) { cache.put('echecs', String(echecs + 1), 900); throw new Error('Mot de passe incorrect'); }
  cache.remove('echecs');
  var token = Utilities.getUuid();
  CacheService.getScriptCache().put('t_' + token, '1', SESSION_HEURES * 3600 > 21600 ? 21600 : SESSION_HEURES * 3600);
  return { ok: true, token: token };
}
function verifier_(token) {
  if (!token || !CacheService.getScriptCache().get('t_' + token)) throw new Error('Session expirée : reconnectez-vous dans Réglages');
}

/* ---------- feuille ---------- */
function feuille_() {
  var ss = SpreadsheetApp.getActive() || SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  var sh = ss.getSheetByName(FEUILLE);
  if (!sh) {
    sh = ss.insertSheet(FEUILLE);
    sh.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  // colonnes ajoutées par une nouvelle version (ex. « envoyele ») : on complète la feuille existante
  if (sh.getMaxColumns() < COLS.length) sh.insertColumnsAfter(sh.getMaxColumns(), COLS.length - sh.getMaxColumns());
  var tete = sh.getRange(1, 1, 1, COLS.length).getValues()[0];
  if (tete.some(function (v, i) { return v !== COLS[i]; })) sh.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold');
  return sh;
}
function lire_() {
  var sh = feuille_(), n = sh.getLastRow();
  if (n < 2) return [];
  var v = sh.getRange(2, 1, n - 1, COLS.length).getValues();
  return v.filter(function (r) { return r[0]; }).map(function (r) {
    var o = {}; COLS.forEach(function (c, i) { o[c] = r[i] instanceof Date ? r[i].toISOString() : r[i]; }); return o;
  });
}
function enregistrer_(item) {
  if (!item || !item.sku) throw new Error('Référence manquante');
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = feuille_(), n = sh.getLastRow();
    var skus = n > 1 ? sh.getRange(2, 1, n - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];
    var row = COLS.map(function (c) {
      var v = item[c] == null ? '' : item[c];
      if (c === 'thumb' && String(v).length > 45000) v = ''; // limite d'une cellule
      return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; // évite l'injection de formules
    });
    var i = skus.indexOf(String(item.sku));
    // nouvel article : la référence est attribuée ici, sous verrou, pour que deux postes n'obtiennent jamais la même
    if (item.nouveau) {
      var m = String(item.sku).match(/^(.*-)\d+$/), pre = m ? m[1] : 'CP-' + new Date().getFullYear() + '-', max = 0;
      skus.forEach(function (k) { if (k.indexOf(pre) === 0) max = Math.max(max, +k.slice(pre.length) || 0); });
      item.sku = pre + ('000' + (max + 1)).slice(-4);
      row[0] = item.sku; i = -1;
    } else if (i >= 0 && item.base) {
      // modification : refusée si quelqu'un d'autre a modifié l'article entre-temps
      var actuel = sh.getRange(i + 2, COLS.indexOf('maj') + 1).getValue();
      actuel = actuel instanceof Date ? actuel.toISOString() : String(actuel);
      if (actuel && actuel !== String(item.base)) throw new Error('Cet article a été modifié sur un autre poste entre-temps : rechargez la page puis refaites la modification');
    }
    delete item.nouveau; delete item.base;
    // format texte : Sheets ne convertit pas les dates ni les prix, la comparaison des modifications reste exacte
    var r = sh.getRange(i >= 0 ? i + 2 : n + 1, 1, 1, COLS.length);
    r.setNumberFormat('@').setValues([row.map(function (v) { return v === '' ? '' : String(v); })]);
  } finally { lock.releaseLock(); }
  return item;
}
function supprimer_(sku) {
  var sh = feuille_(), n = sh.getLastRow();
  if (n < 2) return;
  var skus = sh.getRange(2, 1, n - 1, 1).getValues().map(function (r) { return String(r[0]); });
  var i = skus.indexOf(String(sku));
  if (i >= 0) sh.deleteRow(i + 2);
}
