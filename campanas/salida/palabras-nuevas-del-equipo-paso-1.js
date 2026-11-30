// PALABRAS CLAVE NUEVAS DEL EQUIPO - PASO 1: SOLO AGREGAR (desde el 30 nov 2026)
// Pegar dentro de cada cuenta: Girbau, Kingstar, Gamesail y Quick Laundry (Laundry Solutions no tiene palabras nuevas).
// Vista previa, OK de Sandy y Ejecutar.
// QUE HACE: agrega las palabras nuevas que pidio el equipo (Excel del 27 nov), con las medidas que si vende cada marca.
//   No pausa, no borra y no cambia nada de lo que ya existe. Si una palabra ya esta, se la salta.
//   NO agrega "barrera sanitaria" ni "tunel de lavado ropa" en Girbau (esperan respuesta: Gamesail y Kingstar ya las tienen).
// SEGURO: si ya hubo un cambio HOY en la cuenta (sin contar fotos), no agrega nada y dice que se corra manana.
// DESHACER: copia en DESHACER lo que imprime "PARA DESHACER" y Ejecutar: pausa solo las palabras que se agregaron.

var F = 'PHRASE', E = 'EXACT';
var CUENTAS = {
  '860-582-6837': { nombre: 'Girbau', palabras: [
    ['AB \u00b7 Girbau por capacidad y sector', 'Capacidad', 'lavadora girbau 24 kg', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Capacidad', 'lavadora girbau 28 kg', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Capacidad', 'lavadora girbau 32 kg', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Capacidad', 'secadora girbau 23 kg', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Capacidad', 'secadora girbau 33 kg', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Capacidad', 'secadora girbau 45 kg', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Capacidad', 'secadora girbau 62 kg', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Sector', 'mangle girbau 1.50 m', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Sector', 'mangle girbau 2.10 m', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Sector', 'mangle girbau 2.50 m', F],
    ['AB \u00b7 Girbau por capacidad y sector', 'Sector', 'mangle girbau 3.20 m', F],
    ['AB \u00b7 Marca Girbau', 'Girbau', 't\u00fanel de lavado industrial girbau', F] ] },
  '993-525-8739': { nombre: 'Kingstar', palabras: [
    ['AB \u00b7 Marca CLM', 'CLM', 'lavadoras kingstar', F],
    ['AB \u00b7 Marca CLM', 'CLM', 'secadoras kingstar', F],
    ['AB \u00b7 Lavadoras y secadoras de 20 a 45 kg', '20 a 45 kg', 'lavadora industrial 20 kg', F],
    ['AB \u00b7 Lavadoras y secadoras de 20 a 45 kg', '20 a 45 kg', 'lavadora industrial 25 kg', F],
    ['AB \u00b7 Lavadoras y secadoras de 20 a 45 kg', '20 a 45 kg', 'secadora industrial 20 kg', F],
    ['AB \u00b7 Lavadoras y secadoras de 20 a 45 kg', '20 a 45 kg', 'secadora industrial 25 kg', F],
    ['AB \u00b7 Alta capacidad 60 kg o m\u00e1s', 'Secadoras de alta capacidad', 'secadora industrial 60 kg', F],
    ['AB \u00b7 Alta capacidad 60 kg o m\u00e1s', 'Secadoras de alta capacidad', 'secadora industrial 120 kg', F] ] },
  '118-347-6484': { nombre: 'Gamesail', palabras: [
    ['AB \u00b7 Lavadoras por capacidad y precio', 'Lavadoras por capacidad', 'lavadora industrial 150 kg', F],
    ['AB \u00b7 Lavadoras por capacidad y precio', 'Lavadoras por capacidad', 'lavadora industrial 200 kg', F],
    ['AB \u00b7 Marca Gamesail', 'Gamesail', 'lavadoras industriales gamesail', F] ] },
  '256-397-2201': { nombre: 'Quick Laundry', palabras: [
    ['Campa\u00f1a Search Marcas', 'LG', 'lavadora lg giant', E],
    ['Campa\u00f1a Search Marcas', 'LG', 'lavadora lg titan', E] ] }
};
var DESHACER = [];

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }
function q(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }

function main() {
  var vista = AdsApp.getExecutionInfo().isPreview(), salida = [];
  Logger.log('PALABRAS NUEVAS DEL EQUIPO - PASO 1' + (DESHACER.length ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  if (typeof AdsManagerApp !== 'undefined') {
    var it = AdsManagerApp.accounts().withIds(Object.keys(CUENTAS)).get();
    while (it.hasNext()) { var a = it.next(); AdsManagerApp.select(a); salida = salida.concat(una(a.getCustomerId(), vista)); }
  } else {
    var cid = AdsApp.currentAccount().getCustomerId();
    if (!CUENTAS[cid]) { Logger.log('Esta cuenta (' + cid + ') no tiene palabras nuevas en este paso. No se hizo nada.'); return; }
    salida = una(cid, vista);
  }
  if (!vista && salida.length) Logger.log('PARA DESHACER: var DESHACER = [' + salida.map(function (r) { return "'" + r + "'"; }).join(', ') + '];');
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function una(cid, vista) {
  var c = CUENTAS[cid], out = [];
  Logger.log('==== ' + c.nombre + ' (' + cid + ') ====');
  try {
    if (DESHACER.length) {
      var mias = DESHACER.filter(function (rn) { return rn.indexOf('customers/' + cid.replace(/-/g, '') + '/') === 0; });
      if (!mias.length) { Logger.log('  Nada que deshacer aqui.'); Logger.log(''); return []; }
      AdsApp.mutateAll(mias.map(function (rn) { return { adGroupCriterionOperation: { update: { resourceName: rn, status: 'PAUSED' }, updateMask: 'status' } }; }),
        { partialFailure: true }).forEach(function (r, i) {
          Logger.log('  ' + (r.isSuccessful() ? (vista ? 'se puede pausar ' : 'LISTO: pausada ') : 'ERROR ') + mias[i] + (r.isSuccessful() ? '' : ': ' + r.getErrorMessages().join('; ')));
        });
      Logger.log(''); return [];
    }
    var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
    var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
    if (!vista && leer("SELECT change_event.change_resource_name, change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
      " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; }).length) {
      Logger.log('  ALTO: ya hubo un cambio HOY en ' + c.nombre + '. No se agrego nada. Correlo manana.'); Logger.log(''); return [];
    }
    var campanas = {}; c.palabras.forEach(function (p) { campanas[p[0]] = 1; });
    var grupos = {}, existe = {};
    leer("SELECT campaign.name, ad_group.name, ad_group.resource_name FROM ad_group WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' " +
      "AND campaign.name IN (" + Object.keys(campanas).map(q).join(', ') + ")").forEach(function (r) { grupos[r.campaign.name + '|' + r.adGroup.name] = r.adGroup.resourceName; });
    leer("SELECT campaign.name, ad_group.name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type FROM ad_group_criterion " +
      "WHERE ad_group_criterion.type = 'KEYWORD' AND ad_group_criterion.negative = FALSE AND ad_group_criterion.status != 'REMOVED' " +
      "AND campaign.name IN (" + Object.keys(campanas).map(q).join(', ') + ")").forEach(function (r) {
      existe[r.campaign.name + '|' + r.adGroup.name + '|' + String(r.adGroupCriterion.keyword.text).toLowerCase() + '|' + r.adGroupCriterion.keyword.matchType] = 1;
    });
    var ops = [], txt = [];
    c.palabras.forEach(function (p) {
      var g = grupos[p[0] + '|' + p[1]], etiqueta = '"' + p[2] + '" (' + (p[3] === E ? 'exacta' : 'frase') + ') en ' + p[0] + ' > ' + p[1];
      if (!g) { Logger.log('  No encontre el grupo activo para ' + etiqueta + '. Se salta.'); return; }
      if (existe[p[0] + '|' + p[1] + '|' + p[2].toLowerCase() + '|' + p[3]]) { Logger.log('  Ya existe ' + etiqueta + '. Se salta.'); return; }
      ops.push({ adGroupCriterionOperation: { create: { adGroup: g, status: 'ENABLED', keyword: { text: p[2], matchType: p[3] } } } });
      txt.push(etiqueta);
    });
    if (!ops.length) { Logger.log('  Nada que agregar.'); Logger.log(''); return []; }
    AdsApp.mutateAll(ops, { partialFailure: true }).forEach(function (r, i) {
      if (r.isSuccessful()) { Logger.log('  ' + (vista ? 'se puede agregar ' : 'LISTO: agregada ') + txt[i]); if (!vista && r.getResourceName) out.push(r.getResourceName()); }
      else Logger.log('  ERROR ' + txt[i] + ': ' + r.getErrorMessages().join('; '));
    });
    Logger.log('  Total: ' + ops.length + ' palabra(s). No se pauso ni se cambio nada mas.');
  } catch (e) { Logger.log('  ERROR: ' + e.message + ' (no se cambio nada en esta cuenta)'); }
  Logger.log('');
  return out;
}
