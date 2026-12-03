// FRAGMENTOS ESTRUCTURADOS NUEVOS (desde el jueves 3 dic 2026, con OK)
// El MISMO script sirve para las 5 cuentas: se pega en cada una, detecta la cuenta y agrega SOLO los de esa marca.
// QUE HACE: agrega 2 fragmentos estructurados a nivel cuenta (salen debajo de los anuncios de busqueda).
//   Solo AGREGA. No quita ni cambia nada de lo que ya sale. Google los revisa antes de mostrarlos.
//   Los textos salen de anuncios, vinculos y textos destacados que ya estan aprobados en cada cuenta.
//   Sin precios ni promociones (indicacion de los duenos).
//   3 dic: Girbau sin "servicio tecnico" (Google lo rechazo en Laundry Solutions por la politica de asistencia tecnica).
// SEGUROS: si un fragmento igual ya existe, no lo repite. No toca campanas, pujas, presupuestos ni anuncios.
// DESHACER: cambia DESHACER a true y Ejecutar: quita SOLO los fragmentos que agrego este script.

var DESHACER = false;
var MARCAS = {
  '118-347-6484': { marca: 'Gamesail', fragmentos: [
    { h: 'Tipos', v: ['Lavadoras para hoteles', 'Lavadoras para hospitales', 'Secadoras para hoteles', 'Lavadoras para ropa'] },
    { h: 'Servicios', v: ['Asesor\u00eda para elegir', 'Cotizaci\u00f3n con asesor', 'Atenci\u00f3n por WhatsApp'] } ] },
  '993-525-8739': { marca: 'Kingstar', fragmentos: [
    { h: 'Servicios', v: ['Dise\u00f1o de lavander\u00edas', 'Instalaci\u00f3n de t\u00faneles', 'Proyectos de lavander\u00eda', 'Asesor\u00eda de capacidad'] },
    { h: 'Tipos', v: ['Lavander\u00eda hotelera', 'Lavander\u00eda hospitalaria', 'Lavander\u00eda institucional', 'Mangles industriales'] } ] },
  '256-397-2201': { marca: 'Quick Laundry', fragmentos: [
    { h: 'Tipos', v: ['Lavadoras industriales', 'Secadoras industriales', 'Lavadoras con fichero', 'Paquetes de lavander\u00eda'] },
    { h: 'Servicios', v: ['Asesor\u00eda para tu negocio', 'Cotizaci\u00f3n sin costo', 'Cobertura nacional'] } ] },
  '860-582-6837': { marca: 'Girbau', fragmentos: [
    { h: 'Tipos', v: ['Lavadoras industriales', 'Secadoras industriales', 'Mangles planchadores', 'Barrera sanitaria'] },
    { h: 'Servicios', v: ['Asesor\u00eda para elegir', 'Cotizaci\u00f3n con asesor', 'Atenci\u00f3n por WhatsApp'] } ] },
  '265-909-2662': { marca: 'Laundry Solutions', fragmentos: [
    { h: 'Tipos', v: ['Lavadoras industriales', 'Secadoras industriales', 'Equipo de lavander\u00eda'] },
    { h: 'Servicios', v: ['Mantenimiento correctivo', 'P\u00f3lizas de mantenimiento', 'Diagn\u00f3stico de equipo', 'Servicio t\u00e9cnico'] } ] }
};

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }
function clave(h, v) { return String(h) + '|' + (v || []).join('|'); }

function main() {
  var cid = AdsApp.currentAccount().getCustomerId(), conf = MARCAS[cid];
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('FRAGMENTOS ESTRUCTURADOS - ' + (conf ? conf.marca : cid) + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  if (!conf) { Logger.log('Esta cuenta no esta en la lista. No se hizo nada.'); return; }
  try { correr(cid.replace(/-/g, ''), conf, vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(cid, conf, vista) {
  var existentes = {};
  leer("SELECT customer_asset.resource_name, asset.structured_snippet_asset.header, asset.structured_snippet_asset.values FROM customer_asset " +
    "WHERE customer_asset.field_type = 'STRUCTURED_SNIPPET' AND customer_asset.status = 'ENABLED'").forEach(function (r) {
    var s = r.asset.structuredSnippetAsset || {};
    existentes[clave(s.header, s.values)] = r.customerAsset.resourceName;
    Logger.log('Ya tiene: ' + s.header + ': ' + (s.values || []).join(', '));
  });
  Logger.log('');

  if (DESHACER) {
    var quitar = [], txtQ = [];
    conf.fragmentos.forEach(function (f) {
      var rn = existentes[clave(f.h, f.v)];
      if (rn) { quitar.push({ customerAssetOperation: { remove: rn } }); txtQ.push(f.h + ': ' + f.v.join(', ')); }
    });
    if (!quitar.length) { Logger.log('No encontre los fragmentos de este script. Nada que deshacer.'); return; }
    var resQ = AdsApp.mutateAll(quitar, { partialFailure: false });
    if (resQ.some(function (x) { return !x.isSuccessful(); })) { Logger.log('ERROR al quitar. Avisame.'); return; }
    txtQ.forEach(function (t) { Logger.log((vista ? 'se puede quitar: ' : 'QUITADO: ') + t); });
    return;
  }

  var ops = [], txt = [], n = -1;
  conf.fragmentos.forEach(function (f) {
    if (existentes[clave(f.h, f.v)]) { Logger.log('Ya existe, no se repite: ' + f.h + ': ' + f.v.join(', ')); return; }
    var rn = 'customers/' + cid + '/assets/' + (n--);
    ops.push({ assetOperation: { create: { resourceName: rn, structuredSnippetAsset: { header: f.h, values: f.v } } } });
    ops.push({ customerAssetOperation: { create: { asset: rn, fieldType: 'STRUCTURED_SNIPPET' } } });
    txt.push(f.h + ': ' + f.v.join(', '));
  });
  if (!ops.length) { Logger.log('Nada que agregar.'); return; }
  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var fallos = res.filter(function (x) { return !x.isSuccessful(); });
  if (fallos.length) { Logger.log('ERROR: ' + fallos[0].getErrorMessages().join('; ') + ' (no se cambio nada)'); return; }
  txt.forEach(function (t) { Logger.log((vista ? 'se puede agregar: ' : 'AGREGADO: ') + t); });
  if (!vista) Logger.log('Google los revisa antes de mostrarlos. PARA DESHACER: cambia DESHACER a true y Ejecutar.');
}
