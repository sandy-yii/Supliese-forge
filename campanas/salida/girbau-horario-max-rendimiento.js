// GIRBAU - HORARIO PARA "MAX RENDIMIENTO" (para correr el jueves 3 dic 2026 o despues, con OK)
// Pegar dentro de la cuenta Girbau (860-582-6837). Vista previa, OK y Ejecutar.
// POR QUE: "Max Rendimiento - Girbau" se gasta su presupuesto entre las 12 y las 8 a.m. todos los dias.
//   Desde las 8 a.m. casi no sale, que es cuando la gente busca y escribe.
// QUE HACE: le pone horario de 7 a.m. a 10 p.m., los 7 dias. El presupuesto queda IGUAL: lo gasta en ese horario.
// SEGUROS:
//   - No pausa nada. No toca presupuesto, estrategia de puja, metas de conversion ni anuncios.
//   - Si la campana ya tiene horario, no hace nada.
//   - Si ya hubo un cambio HOY en Girbau (sin contar fotos), no hace nada.
// DESHACER: cambia DESHACER a true y Ejecutar: quita el horario y la campana vuelve a salir las 24 horas.

var CUENTA = '860-582-6837';
var CAMPANA = 'Max Rendimiento - Girbau';
var DESDE = 7, HASTA = 22;   // 7 a.m. a 10 p.m. (hora de la cuenta)
var DESHACER = false;
var DIAS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }

function main() {
  if (AdsApp.currentAccount().getCustomerId() !== CUENTA) { Logger.log('Este script es solo para Girbau (' + CUENTA + '). No se hizo nada.'); return; }
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('GIRBAU - HORARIO PARA MAX RENDIMIENTO' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  try { correr(vista); } catch (e) { Logger.log('ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function correr(vista) {
  var c = leer("SELECT campaign.resource_name, campaign.name, campaign.advertising_channel_type, campaign_budget.amount_micros FROM campaign " +
    "WHERE campaign.name = '" + CAMPANA + "' AND campaign.status = 'ENABLED'");
  if (c.length !== 1) { Logger.log('No encontre la campana activa "' + CAMPANA + '". No se hizo nada.'); return; }
  var camp = c[0].campaign;
  var horarios = leer("SELECT campaign_criterion.resource_name, campaign_criterion.ad_schedule.day_of_week, campaign_criterion.ad_schedule.start_hour, " +
    "campaign_criterion.ad_schedule.end_hour FROM campaign_criterion WHERE campaign.resource_name = '" + camp.resourceName + "' AND campaign_criterion.type = 'AD_SCHEDULE'");

  if (DESHACER) {
    if (!horarios.length) { Logger.log('"' + CAMPANA + '" no tiene horario. Nada que deshacer.'); return; }
    var quitar = horarios.map(function (h) { return { campaignCriterionOperation: { remove: h.campaignCriterion.resourceName } }; });
    var ok = AdsApp.mutateAll(quitar, { partialFailure: false }).every(function (x) { return x.isSuccessful(); });
    Logger.log(ok ? (vista ? 'se puede: ' : 'LISTO: ') + 'quitar el horario (' + horarios.length + ' dias). La campana vuelve a salir las 24 horas.' : 'ERROR al quitar el horario. Avisame.');
    return;
  }

  // Como gasto en los ultimos 7 dias, por hora
  var antes8 = 0, total = 0;
  leer("SELECT segments.hour, metrics.cost_micros FROM campaign WHERE campaign.resource_name = '" + camp.resourceName + "' AND segments.date DURING LAST_7_DAYS").forEach(function (r) {
    var g = Number(r.metrics.costMicros || 0) / 1e6; total += g; if (Number(r.segments.hour) < 8) antes8 += g;
  });
  Logger.log('"' + CAMPANA + '": presupuesto $' + (Number(c[0].campaignBudget.amountMicros) / 1e6).toFixed(2) + ' al dia. Ultimos 7 dias: ' +
    (total ? Math.round(antes8 / total * 100) : 0) + '% del gasto fue entre las 12 y las 8 a.m.');

  if (horarios.length) { Logger.log('La campana YA tiene horario (' + horarios.length + ' reglas). No se hizo nada. Avisame.'); return; }

  var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
  var cambiosHoy = leer("SELECT change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
    " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; });
  if (cambiosHoy.length) {
    if (!vista) { Logger.log('ALTO: ya hubo un cambio HOY en Girbau. No se aplico nada. Corre el script otro dia.'); return; }
    Logger.log('OJO: hoy ya hubo un cambio en Girbau. Con Ejecutar se detendria: corre el script otro dia.');
  }

  var ops = DIAS.map(function (d) {
    return { campaignCriterionOperation: { create: { campaign: camp.resourceName,
      adSchedule: { dayOfWeek: d, startHour: DESDE, startMinute: 'ZERO', endHour: HASTA, endMinute: 'ZERO' } } } };
  });
  var res = AdsApp.mutateAll(ops, { partialFailure: false });
  var fallos = res.filter(function (x) { return !x.isSuccessful(); });
  if (fallos.length) { Logger.log('ERROR: ' + fallos[0].getErrorMessages().join('; ') + ' (no se cambio nada)'); return; }
  Logger.log((vista ? 'se puede: ' : 'LISTO: ') + 'horario de ' + DESDE + ':00 a ' + HASTA + ':00, los 7 dias, en "' + CAMPANA + '". Presupuesto igual.');
  if (!vista) Logger.log('PARA DESHACER: cambia DESHACER a true y Ejecutar.');
}
