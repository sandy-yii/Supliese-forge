// QUICK LAUNDRY - +20% DE PRESUPUESTO A LAS DOS CAMPANAS MAS BARATAS (8 dic 2026, con OK de Sandy)
// Pegar dentro de la cuenta Quick Laundry (256-397-2201). Vista previa, OK y Ejecutar.
// POR QUE (24 nov al 7 dic):
//   "Campana Search Marcas": contacto en Google a $112, pierde 26% de sus busquedas por presupuesto.
//     Misma busqueda "lavadoras para lavanderias": aqui el clic cuesta $4.70 (calidad 8); en "Equipo", $15.74 (calidad 4).
//   "AB \u00b7 Autoservicio y monedas": contacto a $61 (el mas barato de la cuenta), pierde 21% por presupuesto.
// QUE HACE:
//   "Campana Search Marcas":        $50.40 -> $60.48 (+20%).
//   "AB \u00b7 Autoservicio y monedas": $60.48 -> $72.58 (+20%).
//   Total: +$22.18 al dia. Sale del dinero que "Equipo para lavanderia" ya no gasta con el tope
//   (el lun 7 gasto $171 de sus $226). Quick Laundry gasta lo mismo que antes del tope.
// NO TOCA: "AB \u00b7 Equipo para lavanderia" (sigue la prueba del tope hasta el vie 11), ni ninguna otra marca.
// SEGUROS:
//   - Nada se pausa. No toca pujas, estrategias, palabras ni anuncios.
//   - Si los presupuestos no son los de hoy o son compartidos, no hace nada.
//   - Si ya hubo un cambio HOY en Quick Laundry (sin contar fotos), no hace nada.
// DESHACER: cambia DESHACER a true y Ejecutar: regresa $50.40 y $60.48.

var CUENTA = '256-397-2201';
var CAMBIOS = [
  { nombre: 'Campa\u00f1a Search Marcas', antes: 50.40, despues: 60.48 },
  { nombre: 'AB \u00b7 Autoservicio y monedas', antes: 60.48, despues: 72.58 }
];
var DESHACER = false;

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }
function q(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }
function pesos(n) { return '$' + n.toFixed(2); }

function main() {
  if (AdsApp.currentAccount().getCustomerId() !== CUENTA) { Logger.log('Este script es solo para Quick Laundry (' + CUENTA + '). No se hizo nada.'); return; }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('QUICK LAUNDRY - +20% A SEARCH MARCAS Y AUTOSERVICIO' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try { correr(vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(vista) {
  var c = {};
  var nombres = CAMBIOS.map(function (x) { return q(x.nombre); }).join(', ');
  leer("SELECT campaign.name, campaign_budget.resource_name, campaign_budget.amount_micros, campaign_budget.explicitly_shared FROM campaign " +
    "WHERE campaign.status = 'ENABLED' AND campaign.name IN (" + nombres + ")").forEach(function (r) {
    c[r.campaign.name] = { rn: r.campaignBudget.resourceName, monto: Number(r.campaignBudget.amountMicros) / 1e6, compartido: r.campaignBudget.explicitlyShared };
  });

  var ops = [], lineas = [], total0 = 0, total1 = 0;
  for (var i = 0; i < CAMBIOS.length; i++) {
    var x = CAMBIOS[i], k = c[x.nombre];
    if (!k) { Logger.log('No encontre activa "' + x.nombre + '". No se hizo nada.'); return; }
    if (k.compartido) { Logger.log('El presupuesto de "' + x.nombre + '" es compartido. No se hizo nada. Avisame.'); return; }
    var espera = DESHACER ? x.despues : x.antes, nuevo = DESHACER ? x.antes : x.despues;
    Logger.log('Hoy: "' + x.nombre + '" ' + pesos(k.monto) + ' al dia.');
    if (Math.abs(k.monto - espera) > 0.01) {
      Logger.log('Ese presupuesto no es el esperado (' + pesos(espera) + '). Alguien lo cambio: no se hizo nada. Avisame.'); return;
    }
    ops.push({ campaignBudgetOperation: { update: { resourceName: k.rn, amountMicros: Math.round(nuevo * 1e6) }, updateMask: 'amountMicros' } });
    lineas.push('"' + x.nombre + '" ' + pesos(k.monto) + ' -> ' + pesos(nuevo));
    total0 += k.monto; total1 += nuevo;
  }

  if (!DESHACER) {
    var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
    var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
    var cambiosHoy = leer("SELECT change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
      " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; });
    if (cambiosHoy.length) {
      if (!vista) { Logger.log('ALTO: ya hubo un cambio HOY en Quick Laundry. No se aplico nada. Corre el script otro dia.'); return; }
      Logger.log('OJO: hoy ya hubo un cambio en Quick Laundry. Con Ejecutar se detendria: corre el script otro dia.');
    }
  }

  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var fallos = res.filter(function (r) { return !r.isSuccessful(); });
  if (fallos.length) { Logger.log('ERROR: ' + fallos[0].getErrorMessages().join('; ') + ' (no se cambio nada)'); return; }
  Logger.log('');
  var pre = vista ? 'se puede: ' : 'LISTO: ';
  lineas.forEach(function (l) { Logger.log(pre + l); });
  Logger.log('Entre las dos: ' + pesos(total0) + ' -> ' + pesos(total1) + ' al dia (' + (total1 >= total0 ? '+' : '') + pesos(total1 - total0) + ').');
  Logger.log('"AB \u00b7 Equipo para lavanderia" no se toca.');
  if (!vista && !DESHACER) Logger.log('PARA DESHACER: cambia DESHACER a true y Ejecutar.');
}
