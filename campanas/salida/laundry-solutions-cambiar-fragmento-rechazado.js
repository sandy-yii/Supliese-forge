// LAUNDRY SOLUTIONS - CAMBIAR EL FRAGMENTO RECHAZADO (3 dic 2026)
// Pegar dentro de Laundry Solutions (265-909-2662). Vista previa, OK y Ejecutar.
// POR QUE: Google rechazo el fragmento "Servicios: Mantenimiento correctivo, Polizas de mantenimiento,
//   Diagnostico de equipo, Servicio tecnico" por la politica "Asistencia tecnica de terceros para el consumidor".
//   Palabras como "servicio tecnico" o "diagnostico de equipo", sin decir que es industrial, Google las lee como
//   reparacion de aparatos de casa. Ese fragmento NO esta saliendo, asi que quitarlo no frena nada.
// QUE HACE: 1) quita SOLO ese fragmento rechazado. 2) agrega uno nuevo que dice claro que es industrial.
//   No toca campanas, pujas, presupuestos, anuncios ni los otros fragmentos (que siguen aprobados).
// DESHACER: cambia DESHACER a true y Ejecutar: quita el fragmento nuevo (el rechazado no se vuelve a poner).

var CUENTA = '265-909-2662';
var RECHAZADO = 445427788669;
var NUEVO = { h: 'Servicios', v: ['Mantenimiento industrial', 'P\u00f3lizas para lavander\u00edas', 'Refacciones industriales'] };
var DESHACER = false;

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }

function main() {
  if (AdsApp.currentAccount().getCustomerId() !== CUENTA) { Logger.log('Este script es solo para Laundry Solutions (' + CUENTA + '). No se hizo nada.'); return; }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('LAUNDRY SOLUTIONS - CAMBIAR FRAGMENTO RECHAZADO' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try { correr(CUENTA.replace(/-/g, ''), vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(cid, vista) {
  var rechazado = null, nuevo = null;
  leer("SELECT customer_asset.resource_name, asset.id, asset.structured_snippet_asset.header, asset.structured_snippet_asset.values, " +
    "asset.policy_summary.approval_status FROM customer_asset WHERE customer_asset.field_type = 'STRUCTURED_SNIPPET' AND customer_asset.status = 'ENABLED'").forEach(function (r) {
    var s = r.asset.structuredSnippetAsset || {}, vals = (s.values || []).join('|');
    Logger.log('Tiene: ' + s.header + ': ' + (s.values || []).join(', ') + ' [' + r.asset.policySummary.approvalStatus + ']');
    if (String(r.asset.id) === String(RECHAZADO)) rechazado = r.customerAsset.resourceName;
    if (s.header === NUEVO.h && vals === NUEVO.v.join('|')) nuevo = r.customerAsset.resourceName;
  });
  Logger.log('');

  if (DESHACER) {
    if (!nuevo) { Logger.log('No encontre el fragmento nuevo. Nada que deshacer.'); return; }
    var r0 = AdsApp.mutateAll([{ customerAssetOperation: { remove: nuevo } }], { partialFailure: false });
    Logger.log(r0[0].isSuccessful() ? (vista ? 'se puede quitar: ' : 'QUITADO: ') + NUEVO.h + ': ' + NUEVO.v.join(', ') : 'ERROR al quitar. Avisame.');
    return;
  }

  var ops = [], txt = [];
  if (rechazado) { ops.push({ customerAssetOperation: { remove: rechazado } }); txt.push('quitar el fragmento rechazado (no estaba saliendo)'); }
  else Logger.log('El fragmento rechazado ya no esta. Sigo.');
  if (nuevo) Logger.log('El fragmento nuevo ya existe. No se repite.');
  else {
    var rn = 'customers/' + cid + '/assets/-1';
    ops.push({ assetOperation: { create: { resourceName: rn, structuredSnippetAsset: { header: NUEVO.h, values: NUEVO.v } } } });
    ops.push({ customerAssetOperation: { create: { asset: rn, fieldType: 'STRUCTURED_SNIPPET' } } });
    txt.push('agregar ' + NUEVO.h + ': ' + NUEVO.v.join(', '));
  }
  if (!ops.length) { Logger.log('Nada que cambiar.'); return; }
  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var fallos = res.filter(function (x) { return !x.isSuccessful(); });
  if (fallos.length) { Logger.log('ERROR: ' + fallos[0].getErrorMessages().join('; ') + ' (no se cambio nada)'); return; }
  txt.forEach(function (t) { Logger.log((vista ? 'se puede: ' : 'LISTO: ') + t); });
  if (!vista) Logger.log('Google revisa el nuevo en unas horas. PARA DESHACER: cambia DESHACER a true y Ejecutar.');
}
