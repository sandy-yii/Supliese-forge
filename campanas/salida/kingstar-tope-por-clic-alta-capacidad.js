// KINGSTAR - PONERLE TOPE POR CLIC A "Alta capacidad 60 kg o mas" SIN CAMBIAR COMO PUJA (martes 1 dic 2026)
// Pegar dentro de la cuenta Kingstar (993-525-8739). Vista previa, OK de Sandy y Ejecutar.
// POR QUE: la campana puja con "Maximizar el valor de conversion" SIN tope y el clic se encarecio:
//   de $15-21 (24-26 nov) a $39 (27 nov), $38 (30 nov) y ~$127 (1 dic).
// QUE HACE: crea una estrategia de cartera del MISMO tipo ("Maximizar el valor de conversion") con tope de $45 por clic
//   y se la pone a esa campana. Sigue buscando contactos igual; solo deja de pagar clics de mas de $45.
//   No toca presupuesto, palabras, anuncios ni otras campanas. No pausa nada.
// SEGURO: si ya hubo un cambio HOY en Kingstar (sin contar fotos), no hace nada. Si la campana ya usa una cartera, no la toca.
// DESHACER: pon DESHACER = true y Ejecutar: la campana vuelve a "Maximizar el valor de conversion" sin tope, como estaba.

var CUENTA = '993-525-8739';
var CAMPANA = 'AB \u00b7 Alta capacidad 60 kg o m\u00e1s';
var ESTRATEGIA = 'AB \u00b7 Alta capacidad con tope por clic';
var TOPE = 45;
var DESHACER = false;

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }
function q(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }

function main() {
  if (typeof AdsManagerApp !== 'undefined') {
    var it = AdsManagerApp.accounts().withIds([CUENTA]).get();
    if (!it.hasNext()) { Logger.log('No encontre la cuenta ' + CUENTA); return; }
    AdsManagerApp.select(it.next());
  } else if (AdsApp.currentAccount().getCustomerId() !== CUENTA) {
    Logger.log('Este script es solo para Kingstar (' + CUENTA + '). No se hizo nada.'); return;
  }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('KINGSTAR - TOPE POR CLIC EN ALTA CAPACIDAD' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try { correr(vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(vista) {
  var cid = CUENTA.replace(/-/g, '');
  var c = leer("SELECT campaign.name, campaign.resource_name, campaign.bidding_strategy_type, campaign.bidding_strategy, " +
    "campaign_budget.amount_micros FROM campaign WHERE campaign.status = 'ENABLED' AND campaign.name = " + q(CAMPANA));
  if (!c.length) { Logger.log('No encontre la campana activa "' + CAMPANA + '". No se hizo nada.'); return; }
  var camp = c[0].campaign;
  Logger.log('"' + CAMPANA + '": puja ' + camp.biddingStrategyType + (camp.biddingStrategy ? ' (cartera)' : ' (propia, sin tope)') +
    ', presupuesto $' + (Number(c[0].campaignBudget.amountMicros) / 1e6).toFixed(2) + ' al dia (no se toca).');

  if (DESHACER) {
    if (!camp.biddingStrategy) { Logger.log('Ya esta sin cartera. Nada que deshacer.'); return; }
    var intentos = [
      { update: { resourceName: camp.resourceName, maximizeConversionValue: { targetRoas: 0 } }, updateMask: 'maximizeConversionValue.targetRoas' },
      { update: { resourceName: camp.resourceName, maximizeConversionValue: {} }, updateMask: 'maximizeConversionValue' }
    ];
    for (var i = 0; i < intentos.length; i++) {
      var r = AdsApp.mutateAll([{ campaignOperation: intentos[i] }], { partialFailure: true })[0];
      if (r.isSuccessful()) { Logger.log((vista ? 'se puede: ' : 'LISTO: ') + 'regresa a "Maximizar el valor de conversion" sin tope, como estaba.'); return; }
      Logger.log('Intento ' + (i + 1) + ' no paso: ' + r.getErrorMessages().join('; '));
    }
    Logger.log('Google no dejo deshacerlo desde script. Avisame y lo hacemos a mano.'); return;
  }

  if (camp.biddingStrategy) { Logger.log('Ya usa una estrategia de cartera. No se toca; avisame.'); return; }
  if (camp.biddingStrategyType !== 'MAXIMIZE_CONVERSION_VALUE') { Logger.log('Ya no puja con "Maximizar el valor de conversion". No se toca; avisame.'); return; }

  var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
  if (!vista && leer("SELECT change_event.change_resource_name, change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
    " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; }).length) {
    Logger.log('ALTO: ya hubo un cambio HOY en Kingstar. No se aplico nada. Correlo manana.'); return;
  }

  var ya = leer("SELECT bidding_strategy.resource_name, bidding_strategy.type FROM bidding_strategy WHERE bidding_strategy.name = " + q(ESTRATEGIA) +
    " AND bidding_strategy.status = 'ENABLED'");
  var ops = [], rnEstrategia;
  if (ya.length) {
    rnEstrategia = ya[0].biddingStrategy.resourceName;
    Logger.log('La cartera "' + ESTRATEGIA + '" ya existe; se reutiliza.');
  } else {
    rnEstrategia = 'customers/' + cid + '/biddingStrategies/-1';
    ops.push({ biddingStrategyOperation: { create: { resourceName: rnEstrategia, name: ESTRATEGIA,
      maximizeConversionValue: { cpcBidCeilingMicros: String(TOPE * 1e6) } } } });
  }
  ops.push({ campaignOperation: { update: { resourceName: camp.resourceName, biddingStrategy: rnEstrategia }, updateMask: 'biddingStrategy' } });
  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var bien = res.every(function (r) { return r.isSuccessful(); });
  if (!bien) {
    res.forEach(function (r) { if (!r.isSuccessful()) Logger.log('ERROR: ' + r.getErrorMessages().join('; ')); });
    Logger.log('No se cambio nada (todo o nada). Avisame.'); return;
  }
  if (!ya.length) Logger.log((vista ? 'se puede: ' : 'LISTO: ') + 'crear la cartera "' + ESTRATEGIA + '" (Maximizar el valor de conversion, tope $' + TOPE + ' por clic)');
  Logger.log((vista ? 'se puede: ' : 'LISTO: ') + 'poner esa cartera a "' + CAMPANA + '"');
  Logger.log('Misma forma de pujar y mismo presupuesto; solo deja de pagar clics de mas de $' + TOPE + '.');
  if (!vista) Logger.log('PARA DESHACER: pon DESHACER = true y Ejecutar.');
}
