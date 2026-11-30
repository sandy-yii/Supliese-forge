// AVISO POR CORREO: CAMBIOS HECHOS FUERA DE NUESTROS SCRIPTS (desde el 30 nov 2026)
// Se instala UNA VEZ dentro de cada una de las 5 cuentas y se programa "Cada hora".
// PARA QUE: que te enteres cuando ALGUIEN MAS mueve algo. Como todos entran con la misma cuenta de Google, Google no dice
//   que dispositivo fue; por eso avisa de TODO lo que no se hizo con nuestros scripts (si lo hiciste tu a mano, lo reconoces).
// QUE HACE: revisa el historial de cambios de la cuenta. Si alguien cambio algo desde la app del celular, desde la pagina
//   de Google Ads, desde Google Ads Editor o si Google aplico algo solo, te manda un correo con que cambio, en que
//   campana o grupo, a que hora, con que cuenta de Google y desde donde. Las PAUSAS van marcadas como ALERTA.
//   Los cambios hechos con nuestros scripts no avisan.
// SOLO LEE Y AVISA: no cambia, no pausa y no enciende nada en la cuenta.
// COMO INSTALARLO (en cada cuenta):
//   1. Escribe tu correo entre las comillas de CORREO.
//   2. Deja PRUEBA = true, dale Vista previa y luego Ejecutar: te llega un correo con los cambios de los ultimos 3 dias
//      (asi ves como se ve el aviso).
//   3. Cambia PRUEBA a false, guarda, y en la lista de scripts pon "Frecuencia: Cada hora".
// PARA QUITARLO: en la lista de scripts, cambia la frecuencia a "Ninguna" o borra el script.

var CORREO = '';          // ejemplo: 'nombre@dominio.com' (puedes poner dos separados por coma)
var PRUEBA = true;        // true = primera vez (ultimos 3 dias). false = uso normal cada hora.
var CUENTAS = { '118-347-6484': 'Gamesail', '993-525-8739': 'Kingstar', '256-397-2201': 'Quick Laundry',
  '265-909-2662': 'Laundry Solutions', '860-582-6837': 'Girbau' };

var DESDE = {
  GOOGLE_ADS_MOBILE_APP: 'la APP DEL CELULAR',
  GOOGLE_ADS_WEB_CLIENT: 'la pagina de Google Ads (computadora)',
  GOOGLE_ADS_EDITOR: 'Google Ads Editor',
  GOOGLE_ADS_RECOMMENDATIONS: 'Google solo (recomendacion aplicada)',
  GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION: 'Google solo (aplicacion automatica)',
  GOOGLE_ADS_AUTOMATED_RULE: 'una regla automatica',
  GOOGLE_ADS_BULK_UPLOAD: 'una carga masiva',
  GOOGLE_ADS_API: 'otra herramienta conectada (API)'
};
var QUE = { CAMPAIGN: 'campana', AD_GROUP: 'grupo de anuncios', AD_GROUP_AD: 'anuncio', AD_GROUP_CRITERION: 'palabra clave o segmentacion',
  CAMPAIGN_BUDGET: 'presupuesto', CAMPAIGN_CRITERION: 'segmentacion o negativa de campana', AD_GROUP_BID_MODIFIER: 'ajuste de puja',
  ASSET: 'recurso (imagen o texto)', AD_GROUP_ASSET: 'recurso del grupo', CAMPAIGN_ASSET: 'recurso de campana', CUSTOMER_ASSET: 'recurso de la cuenta' };

function main() {
  var cid = AdsApp.currentAccount().getCustomerId(), marca = CUENTAS[cid] || cid;
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('AVISO DE CAMBIOS - ' + marca + ' (' + cid + ')' + (vista ? ' (VISTA PREVIA: no manda correo)' : ''));
  if (!CORREO) { Logger.log('Falta escribir tu correo en CORREO. No se hizo nada.'); return; }
  var tz = AdsApp.currentAccount().getTimeZone(), minutos = PRUEBA ? 3 * 24 * 60 : 65;
  var f = function (d) { return Utilities.formatDate(d, tz, 'yyyy-MM-dd HH:mm:ss'); };
  var ahora = new Date(), desde = new Date(ahora.getTime() - minutos * 60000);
  var it = AdsApp.search("SELECT change_event.change_date_time, change_event.change_resource_type, change_event.client_type, change_event.user_email, " +
    "change_event.changed_fields, change_event.old_resource, change_event.new_resource, campaign.name, ad_group.name FROM change_event " +
    "WHERE change_event.change_date_time >= '" + f(desde) + "' AND change_event.change_date_time <= '" + f(ahora) + "' " +
    "ORDER BY change_event.change_date_time DESC LIMIT 200");
  var lineas = [], alertas = 0;
  while (it.hasNext()) {
    var r = it.next(), e = r.changeEvent || {}, tipo = String(e.clientType || '');
    if (tipo === 'GOOGLE_ADS_SCRIPTS') continue;
    var t = describir(e), donde = (r.campaign && r.campaign.name ? 'campana "' + r.campaign.name + '"' : '') +
      (r.adGroup && r.adGroup.name ? ', grupo "' + r.adGroup.name + '"' : '');
    if (t.alerta) alertas++;
    lineas.push((t.alerta ? 'ALERTA - ' : '') + String(e.changeDateTime || '').slice(0, 16) + ' | ' + t.texto + (donde ? ' | ' + donde : '') +
      ' | desde ' + (DESDE[tipo] || tipo || 'desconocido') + ' | cuenta de Google: ' + (e.userEmail || 'sin dato'));
  }
  if (!lineas.length) { Logger.log('Sin cambios fuera de nuestros scripts en ' + (PRUEBA ? 'los ultimos 3 dias' : 'la ultima hora') + '. No se manda correo.'); return; }
  var asunto = (alertas ? 'ALERTA' : 'AVISO') + ': alguien cambio algo en ' + marca + ' (' + lineas.length + ' cambio(s)' + (alertas ? ', ' + alertas + ' importante(s)' : '') + ')' + (PRUEBA ? ' - PRUEBA' : '');
  var cuerpo = 'Cuenta: ' + marca + ' (' + cid + ')\nPeriodo: ' + (PRUEBA ? 'ultimos 3 dias (prueba)' : 'ultima hora') + '\n\n' + lineas.join('\n') +
    '\n\nNadie cambio nada de regreso: este aviso solo informa. Si no lo reconoces, revisa los dispositivos de la cuenta de Google.';
  Logger.log(asunto); lineas.forEach(function (l) { Logger.log('  ' + l); });
  if (vista) { Logger.log('Vista previa: el correo no se mando. Con Ejecutar se manda.'); return; }
  MailApp.sendEmail(CORREO, asunto, cuerpo);
  Logger.log('Correo enviado.');
}

function describir(e) {
  var tipo = String(e.changeResourceType || ''), viejo = e.oldResource || {}, nuevo = e.newResource || {};
  var o = viejo.campaign || viejo.adGroup || viejo.adGroupAd || viejo.adGroupCriterion || {}, n = nuevo.campaign || nuevo.adGroup || nuevo.adGroupAd || nuevo.adGroupCriterion || {};
  var cosa = QUE[tipo] || tipo.toLowerCase();
  if (n.status && o.status !== n.status) {
    if (n.status === 'PAUSED') return { alerta: true, texto: 'PAUSO ' + cosa };
    if (n.status === 'ENABLED') return { alerta: false, texto: 'encendio ' + cosa };
    if (n.status === 'REMOVED') return { alerta: true, texto: 'BORRO ' + cosa };
  }
  var cf = e.changedFields, campos = (cf && typeof cf === 'object') ? ((cf.paths || []).join(',') || JSON.stringify(cf)) : String(cf || '');
  campos = campos.replace(/[{}"\[\]]/g, '');
  if (!campos && tipo === 'CAMPAIGN' && JSON.stringify(n) !== JSON.stringify(o)) campos = 'configuracion';
  if (/bidding|targetSpend|maximize|targetCpa|targetRoas|manualCpc/i.test(campos)) return { alerta: true, texto: 'CAMBIO LA PUJA de ' + cosa };
  if (/amountMicros/i.test(campos)) return { alerta: true, texto: 'CAMBIO EL PRESUPUESTO' };
  if (/networkSettings/i.test(campos)) return { alerta: true, texto: 'cambio las redes (Display / socios de busqueda) de ' + cosa };
  return { alerta: false, texto: 'cambio ' + cosa + (campos ? ' (' + campos.slice(0, 80) + ')' : '') };
}
