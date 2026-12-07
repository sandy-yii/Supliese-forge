// KINGSTAR - ANUNCIO NUEVO "LAVADORAS DE ALTA CAPACIDAD" (para el martes 8 dic 2026, con OK)
// Pegar dentro de Kingstar / CLM (993-525-8739). Vista previa, OK y Ejecutar.
// POR QUE: la calidad de "lavadoras de alta capacidad" bajo de 7 a 3 en noviembre. La pagina siempre estuvo igual;
//   lo que bajo fue la calificacion del ANUNCIO (de "arriba del promedio" a "debajo"). Por eso cada clic cuesta mas:
//   $12 por clic a principios de noviembre, $30 la semana pasada, con el mismo dinero.
// QUE HACE: AGREGA un anuncio nuevo en el grupo "Lavadoras de alta capacidad" de "AB - Alta capacidad 60 kg o mas",
//   al lado del que ya sale. 15 titulos y 4 descripciones (el actual tiene 10 y 4), con la frase buscada tal cual,
//   las capacidades de la pagina (60, 100 y 120 kg) y "Cotiza el precio por WhatsApp", igual que el boton de la pagina.
//   Sin precios ni promociones. Misma pagina: clmmexico.com/lavadoras-alta-capacidad.
//   NO toca el anuncio que ya sale, ni presupuestos, pujas, tope, palabras o metas. No pausa nada.
// CUANDO: desde el martes 8 dic. "Alta capacidad" tiene el tope de puja desde el 1 dic y no se toca antes de 7 dias.
//   La Vista previa se puede correr antes; Ejecutar se detiene si es antes del 8.
// DESHACER: cambia DESHACER a true y Ejecutar: PAUSA solo este anuncio nuevo (el viejo no se toca).

var CUENTA = '993-525-8739';
var GRUPO_ID = '204045356049';           // "Lavadoras de alta capacidad"
var NO_ANTES_DE = '2026-12-08';
var URL_FINAL = 'https://clmmexico.com/lavadoras-alta-capacidad';
var RUTA1 = 'lavadoras', RUTA2 = 'alta-capacidad';
var TITULOS = [
  'Lavadoras de Alta Capacidad',
  'Lavadoras de Gran Capacidad',
  'Lavadora Industrial 60 kg',
  'Lavadora Industrial 100 kg',
  'Lavadora Industrial 120 kg',
  'Montaje Suave de 60 a 120 kg',
  'Lavadoras de Carga Pesada',
  'Para Cargas de Gran Volumen',
  'Para Hoteles y Hospitales',
  'Lavander\u00eda Industrial',
  'Kingstar M\u00e9xico',
  'Cotiza el Precio por WhatsApp',
  'Te Ayudamos a Elegir',
  'Asesor\u00eda para tu Proyecto',
  'Habla con un Asesor Hoy'
];
var DESCRIPCIONES = [
  'Lavadoras de alta capacidad de 60, 100 y 120 kg para lavander\u00eda industrial.',
  'El precio depende de la capacidad y del modelo. Cot\u00edzalo por WhatsApp con un asesor.',
  'Para hoteles, hospitales y lavander\u00edas industriales que lavan mucho volumen al d\u00eda.',
  'Te ayudamos a elegir la capacidad seg\u00fan los kilos que lavas al d\u00eda. Escr\u00edbenos hoy.'
];
var MARCA = 'Cotiza el Precio por WhatsApp';   // titulo que identifica a este anuncio (para no repetirlo y para deshacer)
var DESHACER = false;

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }

function main() {
  if (AdsApp.currentAccount().getCustomerId() !== CUENTA) { Logger.log('Este script es solo para Kingstar (' + CUENTA + '). No se hizo nada.'); return; }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('KINGSTAR - ANUNCIO NUEVO ALTA CAPACIDAD' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try { correr(CUENTA.replace(/-/g, ''), vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(cid, vista) {
  var grupo = leer("SELECT ad_group.name, ad_group.status, campaign.name, campaign.status FROM ad_group WHERE ad_group.id = " + GRUPO_ID);
  if (!grupo.length) { Logger.log('ALTO: no encontre el grupo ' + GRUPO_ID + '. No se hizo nada.'); return; }
  var g = grupo[0];
  Logger.log('Campana: ' + g.campaign.name + ' (' + g.campaign.status + ')');
  Logger.log('Grupo: ' + g.adGroup.name + ' (' + g.adGroup.status + ')');

  var anuncios = leer("SELECT ad_group_ad.resource_name, ad_group_ad.status, ad_group_ad.ad.id, ad_group_ad.ad.type, " +
    "ad_group_ad.ad.responsive_search_ad.headlines, ad_group_ad.policy_summary.approval_status " +
    "FROM ad_group_ad WHERE ad_group.id = " + GRUPO_ID + " AND ad_group_ad.status != 'REMOVED'");
  var nuevo = null, activos = 0;
  anuncios.forEach(function (r) {
    var a = r.adGroupAd, hs = ((a.ad.responsiveSearchAd || {}).headlines || []).map(function (h) { return h.text; });
    var esNuevo = hs.indexOf(MARCA) >= 0;
    if (esNuevo) nuevo = a;
    if (a.status === 'ENABLED' && a.ad.type === 'RESPONSIVE_SEARCH_AD') activos++;
    Logger.log('Anuncio ' + a.ad.id + ' (' + a.status + ', ' + (a.policySummary ? a.policySummary.approvalStatus : '') + ')' + (esNuevo ? ' <- el nuevo' : ' <- se queda igual') + ': ' + hs.slice(0, 3).join(' | '));
  });
  Logger.log('');

  if (DESHACER) {
    if (!nuevo) { Logger.log('No encontre el anuncio nuevo. Nada que deshacer.'); return; }
    if (nuevo.status === 'PAUSED') { Logger.log('El anuncio nuevo ya esta en pausa.'); return; }
    aplicar([{ adGroupAdOperation: { update: { resourceName: nuevo.resourceName, status: 'PAUSED' }, updateMask: 'status' } }], 'pausar el anuncio nuevo ' + nuevo.ad.id, vista);
    return;
  }

  if (nuevo) { Logger.log('El anuncio nuevo ya existe (' + nuevo.ad.id + '). No se repite.'); return; }
  if (g.campaign.status !== 'ENABLED' || g.adGroup.status !== 'ENABLED') { Logger.log('ALTO: la campana o el grupo no estan activos. No se hizo nada.'); return; }
  if (activos >= 3) { Logger.log('ALTO: el grupo ya tiene 3 anuncios adaptables activos (el maximo de Google). No se hizo nada.'); return; }

  var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  if (hoy < NO_ANTES_DE) {
    if (!vista) { Logger.log('ALTO: hoy es ' + hoy + '. Este anuncio va desde el ' + NO_ANTES_DE + ' (7 dias del tope de puja). No se hizo nada.'); return; }
    Logger.log('OJO: hoy es ' + hoy + '. Con Ejecutar se detendria hasta el ' + NO_ANTES_DE + '.');
  }
  var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
  var cambios = leer("SELECT change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
    " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; });
  if (cambios.length) {
    if (!vista) { Logger.log('ALTO: ya hubo un cambio HOY en Kingstar. Un cambio por cuenta al dia. No se aplico nada. Avisame.'); return; }
    Logger.log('OJO: hoy ya hubo un cambio en Kingstar. Con Ejecutar se detendria.');
  }

  Logger.log('ANUNCIO NUEVO (se agrega al lado del actual):');
  TITULOS.forEach(function (t, i) { Logger.log('  Titulo ' + (i + 1) + ' (' + t.length + '): ' + t); });
  DESCRIPCIONES.forEach(function (d, i) { Logger.log('  Descripcion ' + (i + 1) + ' (' + d.length + '): ' + d); });
  Logger.log('  Ruta: clmmexico.com/' + RUTA1 + '/' + RUTA2 + '   Pagina: ' + URL_FINAL);
  Logger.log('');

  aplicar([{ adGroupAdOperation: { create: {
    adGroup: 'customers/' + cid + '/adGroups/' + GRUPO_ID,
    status: 'ENABLED',
    ad: {
      finalUrls: [URL_FINAL],
      responsiveSearchAd: {
        headlines: TITULOS.map(function (t) { return { text: t }; }),
        descriptions: DESCRIPCIONES.map(function (d) { return { text: d }; }),
        path1: RUTA1, path2: RUTA2
      }
    }
  } } }], 'agregar el anuncio nuevo', vista);
}

function aplicar(ops, que, vista) {
  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var fallos = res.filter(function (x) { return !x.isSuccessful(); });
  if (fallos.length) { fallos.forEach(function (x) { Logger.log('FALLO: ' + x.getErrorMessages().join('; ')); }); Logger.log('No se cambio nada.'); return; }
  Logger.log((vista ? 'VISTA PREVIA OK, se va a: ' : 'HECHO: ') + que + '.');
  if (!vista && !DESHACER) Logger.log('El anuncio entra a revision de Google (unas horas). El anterior sigue saliendo igual.');
}
