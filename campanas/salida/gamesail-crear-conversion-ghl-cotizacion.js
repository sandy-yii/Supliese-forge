// GAMESAIL - CREAR LA CONVERSION "GHL - LLEGO A COTIZACION" (para GoHighLevel, desde el 7 dic 2026, con OK)
// Pegar dentro de Gamesail (118-347-6484). Vista previa, OK de Sandy y Ejecutar.
// POR QUE: para que GoHighLevel le avise a Google Ads cuando un contacto que vino de un anuncio llega a cotizacion.
//   Asi Google aprende que clics traen clientes de verdad, no solo toques al boton.
// QUE HACE: crea UNA accion de conversion:
//   - nombre: "GHL - Llego a cotizacion" (sin acentos para que en GoHighLevel se elija igual)
//   - tipo: importar desde clics (UPLOAD_CLICKS), categoria "cliente potencial calificado"
//   - SECUNDARIA: no entra en "Conversiones", NO cambia como puja Google ni reinicia el aprendizaje.
//   - conteo "Cada una" (acepta clics de iPhone con gbraid/wbraid), ventana de 90 dias, sin valor (MXN).
//   No toca campanas, presupuestos, pujas ni las conversiones de la pagina. No pausa nada.
// SEGURO: si ya existe una conversion con ese nombre, no la repite.
// DESHACER: cambia DESHACER a true y Ejecutar: quita SOLO esta conversion.

var CUENTA = '118-347-6484';
var NOMBRE = 'GHL - Llego a cotizacion';
var DESHACER = false;

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }

function main() {
  if (AdsApp.currentAccount().getCustomerId() !== CUENTA) { Logger.log('Este script es solo para Gamesail (' + CUENTA + '). No se hizo nada.'); return; }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('GAMESAIL - CONVERSION PARA GOHIGHLEVEL' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try { correr(CUENTA.replace(/-/g, ''), vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(cid, vista) {
  var todas = leer("SELECT conversion_action.resource_name, conversion_action.name, conversion_action.type, conversion_action.status, " +
    "conversion_action.primary_for_goal FROM conversion_action WHERE conversion_action.status != 'REMOVED'");
  var ya = null;
  todas.forEach(function (r) {
    var c = r.conversionAction;
    Logger.log('Conversion actual: ' + c.name + ' (' + c.type + ', ' + (c.primaryForGoal ? 'principal' : 'secundaria') + ')' + (c.name === NOMBRE ? ' <- la de GoHighLevel' : ' <- no se toca'));
    if (c.name === NOMBRE) ya = c;
  });
  Logger.log('');

  if (DESHACER) {
    if (!ya) { Logger.log('No existe "' + NOMBRE + '". Nada que deshacer.'); return; }
    aplicar([{ conversionActionOperation: { remove: ya.resourceName } }], 'quitar la conversion "' + NOMBRE + '"', vista);
    return;
  }
  if (ya) { Logger.log('Ya existe "' + NOMBRE + '". No se repite.'); return; }

  aplicar([{ conversionActionOperation: { create: {
    name: NOMBRE,
    type: 'UPLOAD_CLICKS',
    category: 'QUALIFIED_LEAD',
    status: 'ENABLED',
    primaryForGoal: false,
    countingType: 'MANY_PER_CLICK',
    clickThroughLookbackWindowDays: 90,
    valueSettings: { defaultValue: 0, defaultCurrencyCode: 'MXN', alwaysUseDefaultValue: false }
  } } }], 'crear la conversion "' + NOMBRE + '" (importar desde clics, SECUNDARIA, cada una, 90 dias)', vista);
}

function aplicar(ops, que, vista) {
  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var fallos = res.filter(function (x) { return !x.isSuccessful(); });
  if (fallos.length) { fallos.forEach(function (x) { Logger.log('FALLO: ' + x.getErrorMessages().join('; ')); }); Logger.log('No se cambio nada.'); return; }
  Logger.log((vista ? 'VISTA PREVIA OK, se va a: ' : 'HECHO: ') + que + '.');
  if (!vista && !DESHACER) Logger.log('Listo para GoHighLevel. Esperar unas 6 horas antes de mandarle la primera conversion.');
}
