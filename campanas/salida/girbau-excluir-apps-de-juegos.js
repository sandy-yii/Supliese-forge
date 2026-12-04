// GIRBAU - EXCLUIR APPS DE JUEGOS (viernes 4 dic 2026, con OK)
// Pegar dentro de Girbau (860-582-6837). Vista previa, OK y Ejecutar.
// POR QUE: con el horario nuevo, "Max Rendimiento" se acaba su presupuesto entre las 7 y las 9 a.m.
//   (803 impresiones solo a las 7 a.m.). Casi todo va a anuncios graficos dentro de apps, sobre todo juegos:
//   clics accidentales que no traen clientes. Desde las 9 a.m. ya no sale en todo el dia.
// QUE HACE: excluye a nivel cuenta 3 categorias de apps: Google Play Juegos, Google Play Familia y App Store Juegos.
//   Asi Google tiene que buscar lugares mejores y el presupuesto dura mas en el dia.
//   No toca busqueda, presupuestos, pujas, horario, metas ni anuncios. No pausa nada.
// DESHACER: cambia DESHACER a true y Ejecutar: quita SOLO estas 3 exclusiones.

var CUENTA = '860-582-6837';
var CATEGORIAS = {
  'mobileAppCategoryConstants/60008': 'Google Play - Juegos',
  'mobileAppCategoryConstants/60056': 'Google Play - Familia',
  'mobileAppCategoryConstants/60506': 'App Store - Juegos'
};
var DESHACER = false;

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }

function main() {
  if (AdsApp.currentAccount().getCustomerId() !== CUENTA) { Logger.log('Este script es solo para Girbau (' + CUENTA + '). No se hizo nada.'); return; }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('GIRBAU - EXCLUIR APPS DE JUEGOS' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try { correr(CUENTA.replace(/-/g, ''), vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(cid, vista) {
  var existen = {};
  leer("SELECT customer_negative_criterion.resource_name, customer_negative_criterion.mobile_app_category.mobile_app_category_constant " +
    "FROM customer_negative_criterion WHERE customer_negative_criterion.type = 'MOBILE_APP_CATEGORY'").forEach(function (r) {
    var k = r.customerNegativeCriterion.mobileAppCategory.mobileAppCategoryConstant;
    existen[k] = r.customerNegativeCriterion.resourceName;
    Logger.log('Ya excluida: ' + (CATEGORIAS[k] || k));
  });

  var ops = [], txt = [];
  Object.keys(CATEGORIAS).forEach(function (k) {
    if (DESHACER) {
      if (existen[k]) { ops.push({ customerNegativeCriterionOperation: { remove: existen[k] } }); txt.push('quitar exclusion: ' + CATEGORIAS[k]); }
    } else if (existen[k]) Logger.log('Ya estaba excluida, no se repite: ' + CATEGORIAS[k]);
    else { ops.push({ customerNegativeCriterionOperation: { create: { mobileAppCategory: { mobileAppCategoryConstant: k } } } }); txt.push('excluir: ' + CATEGORIAS[k]); }
  });
  if (!ops.length) { Logger.log('Nada que ' + (DESHACER ? 'deshacer.' : 'agregar.')); return; }

  if (!DESHACER) {
    var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
    var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
    var cambios = leer("SELECT change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
      " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; });
    if (cambios.length) {
      if (!vista) { Logger.log('ALTO: ya hubo un cambio HOY en Girbau (sin contar fragmentos ni fotos). No se aplico nada. Avisame.'); return; }
      Logger.log('OJO: hoy ya hubo un cambio en Girbau. Con Ejecutar se detendria.');
    }
  }

  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var fallos = res.filter(function (x) { return !x.isSuccessful(); });
  if (fallos.length) { Logger.log('ERROR: ' + fallos[0].getErrorMessages().join('; ') + ' (no se cambio nada)'); return; }
  txt.forEach(function (t) { Logger.log((vista ? 'se puede: ' : 'LISTO: ') + t); });
  if (!vista && !DESHACER) Logger.log('PARA DESHACER: cambia DESHACER a true y Ejecutar.');
}
