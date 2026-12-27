/**
 * Coud'Pouce : les 3 dernières publications de la page Facebook, pour le site.
 *
 * Renvoie du JSON : { ok: true, posts: [ { date, texte, lien, image, video, type } ] }
 *
 * Réglages (Paramètres du projet > Propriétés du script) :
 *   FB_PAGE_ID     identifiant numérique de la page (ex. 264386020330451)
 *   FB_PAGE_TOKEN  jeton d'accès de la page (voir le guide), à ne jamais mettre dans le code
 *
 * Deux façons de l'utiliser :
 *   1. Projet Apps Script à part : gardez la fonction doGet ci-dessous et déployez
 *      en « Application Web », accès « Tout le monde ».
 *   2. Dans le script du panneau des box : collez tout sauf doGet, puis ajoutez
 *      au tout début de votre doGet existant :
 *        if (e && e.parameter && e.parameter.action === 'fb') return fbReponse_();
 */

var FB_VERSION = 'v23.0';     // version de l'API Graph ; à monter quand Meta la retire
var FB_NOMBRE = 3;            // nombre de publications affichées
var FB_CACHE_SECONDES = 600;  // 10 minutes : une nouvelle publication apparaît en 10 min au plus

function doGet(e) {
  return fbReponse_();
}

function fbReponse_() {
  var data;
  try {
    data = { ok: true, posts: fbPublications_() };
  } catch (err) {
    // en cas de panne de Facebook, on renvoie la dernière liste valide connue
    var secours = PropertiesService.getScriptProperties().getProperty('FB_DERNIER');
    data = secours ? { ok: true, posts: JSON.parse(secours), secours: true }
                   : { ok: false, erreur: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function fbPublications_() {
  var cache = CacheService.getScriptCache();
  var enCache = cache.get('fb_posts');
  if (enCache) return JSON.parse(enCache);

  var props = PropertiesService.getScriptProperties();
  var page = props.getProperty('FB_PAGE_ID');
  var jeton = props.getProperty('FB_PAGE_TOKEN');
  if (!page || !jeton) throw new Error('FB_PAGE_ID ou FB_PAGE_TOKEN manquant');

  var champs = 'message,created_time,permalink_url,full_picture,status_type,' +
               'attachments{media_type,type,url,media,subattachments{media_type,media}}';
  // on en demande plus que 3 : certaines publications n'ont ni texte ni média (partages, changements de photo…)
  var url = 'https://graph.facebook.com/' + FB_VERSION + '/' + encodeURIComponent(page) +
            '/posts?fields=' + encodeURIComponent(champs) + '&limit=12&access_token=' + encodeURIComponent(jeton);
  var rep = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  var json = JSON.parse(rep.getContentText());
  if (json.error) throw new Error(json.error.message);

  var posts = [];
  (json.data || []).forEach(function (p) {
    if (posts.length >= FB_NOMBRE) return;
    var texte = nettoyer_(p.message || '');
    var att = p.attachments && p.attachments.data && p.attachments.data[0];
    var type = att ? String(att.media_type || att.type || '').toLowerCase() : '';
    var video = /video/.test(type) || /video/.test(String(p.status_type || ''));
    var image = p.full_picture || (att && att.media && att.media.image && att.media.image.src) || '';
    if (!texte) return; // les cases n'affichent que le texte
    posts.push({
      date: p.created_time,
      texte: texte,
      lien: p.permalink_url || ('https://www.facebook.com/' + p.id),
      image: image,
      video: video ? (att && att.url ? att.url : p.permalink_url) : '',
      type: video ? 'video' : (image ? 'photo' : 'texte')
    });
  });

  cache.put('fb_posts', JSON.stringify(posts), FB_CACHE_SECONDES);
  props.setProperty('FB_DERNIER', JSON.stringify(posts));
  return posts;
}

// retire les mentions @followers, les liens de suivi et les mots-dièse en fin de texte
function nettoyer_(t) {
  return String(t)
    .replace(/@followers/gi, '')
    .replace(/\?fbclid=[^\s]+/g, '')
    .replace(/(\s*#[\p{L}\p{N}_]+)+\s*$/u, '')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

/** À lancer une fois à la main depuis l'éditeur pour vérifier les réglages. */
function testerFacebook() {
  CacheService.getScriptCache().remove('fb_posts');
  Logger.log(JSON.stringify(fbPublications_(), null, 2));
}
