// GIRBAU - MAS PRESUPUESTO A "POR CAPACIDAD Y SECTOR", MISMO TOTAL (correr el lunes 7 dic 2026, con OK)
// Pegar dentro de la cuenta Girbau (860-582-6837). Vista previa, OK y Ejecutar.
// POR QUE: "AB \u00b7 Girbau por capacidad y sector" tiene $3 al dia. En 29 dias trajo 2 contactos con solo 22 clics,
//   y pierde 29% de sus busquedas por falta de presupuesto. Con $12 al dia puede salir en casi todas.
// QUE HACE:
//   "Max Rendimiento - Girbau": $117 -> $108 (-$9, -8%).
//   "AB \u00b7 Girbau por capacidad y sector": $3 -> $12 (+$9).
//   El presupuesto diario total de Girbau queda IGUAL.
// EXCEPCION A LA REGLA DEL 20%: la campana que recibe pasa de $3 a $12 (el 20% de $3 son 60 centavos). Va con OK de Sandy.
// SEGUROS:
//   - Nada se pausa. No toca pujas, estrategias, horario, palabras ni anuncios.
//   - Si los presupuestos no son los de hoy ($117 y $3) o son compartidos, no hace nada.
//   - Si ya hubo un cambio HOY en Girbau (sin contar fotos), no hace nada. Google a veces tarda en registrar
//     los cambios: revisa tambien tu que hoy no se haya movido nada en Girbau.
// DESHACER: cambia DESHACER a true y Ejecutar: regresa $117 y $3.

var CUENTA = '860-582-6837';
var QUITAR = 'Max Rendimiento - Girbau', Q_ANTES = 117, Q_DESPUES = 108;
var DAR = 'AB \u00b7 Girbau por capacidad y sector', D_ANTES = 3, D_DESPUES = 12;
var DESHACER = false;

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }
function q(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }
function pesos(n) { return '$' + n.toFixed(2); }

function main() {
  if (AdsApp.currentAccount().getCustomerId() !== CUENTA) { Logger.log('Este script es solo para Girbau (' + CUENTA + '). No se hizo nada.'); return; }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('GIRBAU - MAS PRESUPUESTO A POR CAPACIDAD' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try { correr(vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(vista) {
  var c = {};
  leer("SELECT campaign.name, campaign_budget.resource_name, campaign_budget.amount_micros, campaign_budget.explicitly_shared FROM campaign " +
    "WHERE campaign.status = 'ENABLED' AND campaign.name IN (" + q(QUITAR) + ', ' + q(DAR) + ")").forEach(function (r) {
    c[r.campaign.name] = { rn: r.campaignBudget.resourceName, monto: Number(r.campaignBudget.amountMicros) / 1e6, compartido: r.campaignBudget.explicitlyShared };
  });
  if (!c[QUITAR] || !c[DAR]) { Logger.log('No encontre activas "' + QUITAR + '" y "' + DAR + '". No se hizo nada.'); return; }
  if (c[QUITAR].compartido || c[DAR].compartido) { Logger.log('Algun presupuesto es compartido. No se hizo nada. Avisame.'); return; }
  var q0 = c[QUITAR].monto, d0 = c[DAR].monto;
  Logger.log('Hoy: "' + QUITAR + '" ' + pesos(q0) + ' al dia; "' + DAR + '" ' + pesos(d0) + ' al dia.');

  var esperaQ = DESHACER ? Q_DESPUES : Q_ANTES, esperaD = DESHACER ? D_DESPUES : D_ANTES;
  var nuevoQ = DESHACER ? Q_ANTES : Q_DESPUES, nuevoD = DESHACER ? D_ANTES : D_DESPUES;
  if (Math.abs(q0 - esperaQ) > 0.01 || Math.abs(d0 - esperaD) > 0.01) {
    Logger.log('Los presupuestos no son los esperados (' + pesos(esperaQ) + ' y ' + pesos(esperaD) + '). Alguien los cambio: no se hizo nada. Avisame.'); return;
  }

  if (!DESHACER) {
    var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
    var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
    var cambiosHoy = leer("SELECT change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
      " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; });
    if (cambiosHoy.length) {
      if (!vista) { Logger.log('ALTO: ya hubo un cambio HOY en Girbau. No se aplico nada. Corre el script otro dia.'); return; }
      Logger.log('OJO: hoy ya hubo un cambio en Girbau. Con Ejecutar se detendria: corre el script otro dia.');
    }
  }

  var ops = [
    { campaignBudgetOperation: { update: { resourceName: c[QUITAR].rn, amountMicros: Math.round(nuevoQ * 1e6) }, updateMask: 'amountMicros' } },
    { campaignBudgetOperation: { update: { resourceName: c[DAR].rn, amountMicros: Math.round(nuevoD * 1e6) }, updateMask: 'amountMicros' } }
  ];
  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var fallos = res.filter(function (x) { return !x.isSuccessful(); });
  if (fallos.length) { Logger.log('ERROR: ' + fallos[0].getErrorMessages().join('; ') + ' (no se cambio nada)'); return; }
  var pre = vista ? 'se puede: ' : 'LISTO: ';
  Logger.log(pre + '"' + QUITAR + '" ' + pesos(q0) + ' -> ' + pesos(nuevoQ));
  Logger.log(pre + '"' + DAR + '" ' + pesos(d0) + ' -> ' + pesos(nuevoD));
  Logger.log('Presupuesto diario total de Girbau: igual (' + pesos(q0 + d0) + ' entre las dos).');
  if (!vista && !DESHACER) Logger.log('PARA DESHACER: cambia DESHACER a true y Ejecutar.');
}
