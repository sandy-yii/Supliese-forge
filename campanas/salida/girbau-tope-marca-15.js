// GIRBAU - BAJAR EL TOPE POR CLIC DE "Marca Girbau" DE $25 A $15 (desde el 2 dic 2026)
// Pegar dentro de la cuenta Girbau (860-582-6837). Vista previa, OK de Sandy y Ejecutar.
// POR QUE: "Marca Girbau" busca salir arriba de todo el 80% de las veces con tope de $25. Cada clic de su propia
//   marca cuesta ~$22, alcanza para ~4 clics al dia y pierde 68-80% de las busquedas por presupuesto.
// QUE HACE: solo baja el tope por clic de $25 a $15. Misma estrategia, mismo objetivo y mismo presupuesto.
//   Con el mismo dinero deberia comprar ~6 clics al dia en vez de ~4. No pausa nada ni toca otras campanas.
// SEGURO: si ya hubo un cambio HOY en Girbau (sin contar fotos), no hace nada.
// DESHACER: pon DESHACER = true y Ejecutar: el tope regresa a $25.

var CUENTA = '860-582-6837';
var CAMPANA = 'AB \u00b7 Marca Girbau';
var TOPE_NUEVO = 15, TOPE_ANTES = 25;
var DESHACER = false;

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }

function main() {
  if (typeof AdsManagerApp !== 'undefined') {
    var it = AdsManagerApp.accounts().withIds([CUENTA]).get();
    if (!it.hasNext()) { Logger.log('No encontre la cuenta ' + CUENTA); return; }
    AdsManagerApp.select(it.next());
  } else if (AdsApp.currentAccount().getCustomerId() !== CUENTA) {
    Logger.log('Este script es solo para Girbau (' + CUENTA + '). No se hizo nada.'); return;
  }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('GIRBAU - TOPE DE MARCA' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try {
    var c = leer("SELECT campaign.name, campaign.resource_name, campaign.bidding_strategy_type, campaign.bidding_strategy, " +
      "campaign.target_impression_share.cpc_bid_ceiling_micros, campaign_budget.amount_micros FROM campaign " +
      "WHERE campaign.status = 'ENABLED' AND campaign.name = '" + CAMPANA + "'");
    if (!c.length) { Logger.log('No encontre la campana activa "' + CAMPANA + '". No se hizo nada.'); return; }
    var x = c[0].campaign, tope = Number((x.targetImpressionShare || {}).cpcBidCeilingMicros || 0) / 1e6;
    Logger.log('"' + CAMPANA + '": puja ' + x.biddingStrategyType + ', tope actual $' + tope.toFixed(2) +
      ', presupuesto $' + (Number(c[0].campaignBudget.amountMicros) / 1e6).toFixed(2) + ' al dia (no se toca).');
    if (x.biddingStrategy || x.biddingStrategyType !== 'TARGET_IMPRESSION_SHARE') { Logger.log('Ya no puja como se esperaba. No se toca; avisame.'); return; }
    var nuevo = DESHACER ? TOPE_ANTES : TOPE_NUEVO;
    if (Math.abs(tope - nuevo) < 0.01) { Logger.log('El tope ya esta en $' + nuevo + '. Nada que hacer.'); return; }
    if (!DESHACER && !vista) {
      var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
      var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
      if (leer("SELECT change_event.change_resource_name, change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
        " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; }).length) {
        Logger.log('ALTO: ya hubo un cambio HOY en Girbau. No se aplico nada. Correlo manana.'); return;
      }
    }
    var r = AdsApp.mutateAll([{ campaignOperation: { update: { resourceName: x.resourceName, targetImpressionShare: { cpcBidCeilingMicros: String(nuevo * 1e6) } },
      updateMask: 'targetImpressionShare.cpcBidCeilingMicros' } }], { partialFailure: true })[0];
    if (r.isSuccessful()) {
      Logger.log((vista ? 'se puede: ' : 'LISTO: ') + 'tope por clic de "' + CAMPANA + '": $' + tope.toFixed(2) + ' -> $' + nuevo.toFixed(2));
      if (!vista && !DESHACER) Logger.log('PARA DESHACER: pon DESHACER = true y Ejecutar.');
    } else Logger.log('ERROR: ' + r.getErrorMessages().join('; ') + ' (no se cambio nada)');
  } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}
