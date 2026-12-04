// MOVER PRESUPUESTO SIN GASTAR MAS - Gamesail y Kingstar (viernes 4 dic 2026)
// Pegar dentro de cada cuenta (Gamesail y Kingstar). Vista previa, OK de Sandy y Ejecutar.
// QUE HACE (el presupuesto diario total de cada marca queda IGUAL; datos del 26 nov al 3 dic):
//   Gamesail: "Hoteles y hospitales" -20% ($660 en 8 dias, 0 contactos; casi no pierde por presupuesto)
//     ->  "Lavadoras para ropa y sabanas" (21.5 contactos, ~$83 c/u; pierde 28% por presupuesto).
//   Kingstar: "Mangles y planchado" -20% ($391 en 8 dias, 1 contacto)
//     ->  "Lavanderia hotelera e institucional" (6 contactos, ~$133 c/u; pierde 23% por presupuesto).
//   No toca "Alta capacidad" de Kingstar (sigue en reajuste por el tope del 1 dic).
// SEGUROS: nada se pausa; la que da baja maximo 20%; la que recibe solo si perdio 10% o mas por presupuesto en 7 dias;
//   presupuestos compartidos no se tocan; si ya hubo un cambio HOY en la cuenta (sin contar fotos), no se aplica nada.
// DESHACER: copia en DESHACER lo que imprime "PARA DESHACER" y Ejecutar: regresa los presupuestos como estaban.

var CUENTAS = {
  '118-347-6484': { nombre: 'Gamesail', quitar: 'AB \u00b7 Hoteles y hospitales', pct: 20,
    dar: [{ c: 'AB \u00b7 Lavadoras para ropa y s\u00e1banas', parte: 1 }] },
  '993-525-8739': { nombre: 'Kingstar', quitar: 'AB \u00b7 Mangles y planchado', pct: 20,
    dar: [{ c: 'AB \u00b7 Lavander\u00eda hotelera e institucional', parte: 1 }] }
};
var MIN_PERDIDA = 0.10;
var DESHACER = [];

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }
function q(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }
function pesos(n) { return '$' + n.toFixed(2); }
function r2(n) { return Math.round(n * 100) / 100; }

function main() {
  var vista = AdsApp.getExecutionInfo().isPreview(), salida = [];
  Logger.log('MOVER PRESUPUESTO SIN GASTAR MAS (4 DIC)' + (DESHACER.length ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  if (typeof AdsManagerApp !== 'undefined') {
    var it = AdsManagerApp.accounts().withIds(Object.keys(CUENTAS)).get();
    while (it.hasNext()) { var a = it.next(); AdsManagerApp.select(a); salida = salida.concat(una(a.getCustomerId(), vista)); }
  } else {
    var cid = AdsApp.currentAccount().getCustomerId();
    if (!CUENTAS[cid]) { Logger.log('Esta cuenta (' + cid + ') no esta en la lista. No se hizo nada.'); return; }
    salida = una(cid, vista);
  }
  if (!vista && salida.length) Logger.log('PARA DESHACER: var DESHACER = [' + salida.join(', ') + '];');
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function una(cid, vista) {
  var info = CUENTAS[cid], out = [];
  Logger.log('==== ' + info.nombre + ' (' + cid + ') ====');
  try {
    if (DESHACER.length) { deshacer(cid, vista); Logger.log(''); return []; }
    var tz = AdsApp.currentAccount().getTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
    var FOTO = { ASSET: 1, AD_GROUP_ASSET: 1, CAMPAIGN_ASSET: 1, CUSTOMER_ASSET: 1 };
    if (!vista && leer("SELECT change_event.change_resource_name, change_event.change_resource_type FROM change_event WHERE change_event.change_date_time >= '" + hoy +
      " 00:00:00' AND change_event.change_date_time <= '" + hoy + " 23:59:59' LIMIT 100").filter(function (r) { return !FOTO[r.changeEvent.changeResourceType]; }).length) {
      Logger.log('  ALTO: ya hubo un cambio HOY en ' + info.nombre + '. No se aplico nada. Avisame.'); Logger.log(''); return [];
    }
    out = mover(cid, info, vista, tz);
  } catch (e) { Logger.log('  ERROR: ' + e.message + ' (no se cambio nada en esta cuenta)'); }
  Logger.log('');
  return out;
}

function mover(cid, info, vista, tz) {
  var d = function (n) { return Utilities.formatDate(new Date(Date.now() - n * 86400000), tz, 'yyyy-MM-dd'); };
  var nombres = [info.quitar].concat(info.dar.map(function (x) { return x.c; }));
  var c = {};
  leer("SELECT campaign.name, campaign_budget.resource_name, campaign_budget.amount_micros, campaign_budget.explicitly_shared, " +
    "metrics.search_budget_lost_impression_share, metrics.cost_micros, metrics.conversions FROM campaign WHERE campaign.status = 'ENABLED' " +
    "AND campaign.name IN (" + nombres.map(q).join(', ') + ") AND segments.date BETWEEN '" + d(7) + "' AND '" + d(1) + "'").forEach(function (r) {
    c[r.campaign.name] = { rn: r.campaignBudget.resourceName, monto: Number(r.campaignBudget.amountMicros) / 1e6, compartido: r.campaignBudget.explicitlyShared,
      perdida: Number(r.metrics.searchBudgetLostImpressionShare || 0), gasto: Number(r.metrics.costMicros) / 1e6, conv: Number(r.metrics.conversions || 0) };
  });
  for (var i = 0; i < nombres.length; i++) {
    var x = c[nombres[i]];
    if (!x) { Logger.log('  No encontre la campana activa "' + nombres[i] + '". No se toca esta cuenta.'); return []; }
    if (x.compartido) { Logger.log('  "' + nombres[i] + '" tiene presupuesto compartido. No se toca esta cuenta.'); return []; }
    Logger.log('  "' + nombres[i] + '": ' + pesos(x.monto) + ' al dia; 7 dias: gasto ' + pesos(x.gasto) + ', ' + x.conv.toFixed(1) +
      ' contactos' + (x.conv > 0 ? ' (' + pesos(x.gasto / x.conv) + ' c/u)' : '') + ', pierde ' + Math.round(x.perdida * 100) + '% por presupuesto.');
  }
  var origen = c[info.quitar], recibe = [];
  info.dar.forEach(function (dd) {
    var y = c[dd.c];
    if (y.perdida < MIN_PERDIDA) { Logger.log('  "' + dd.c + '" casi no se queda sin dinero: no recibe.'); return; }
    var sube = dd.sube ? r2(y.monto * dd.sube / 100) : dd.hasta ? r2(Math.max(0, dd.hasta - y.monto)) : null;
    recibe.push({ c: dd.c, sube: sube });
  });
  if (!recibe.length) { Logger.log('  Ninguna campana necesita mas dinero. No se mueve nada.'); return []; }
  var tope = r2(origen.monto * 0.20), total;
  if (info.pct) {
    var da = r2(origen.monto * info.pct / 100), fijos = recibe.filter(function (x) { return x.sube !== null; });
    var fijo = r2(fijos.reduce(function (s, x) { return s + x.sube; }, 0));
    if (fijos.length && fijo < da) da = fijo;
    var libres = recibe.filter(function (x) { return x.sube === null; });
    if (libres.length) libres.forEach(function (x) { x.sube = r2((da - fijo) / libres.length); });
    else if (fijo > da) recibe.forEach(function (x) { x.sube = r2(x.sube * da / fijo); });
  }
  total = r2(recibe.reduce(function (s, x) { return s + x.sube; }, 0));
  if (total > tope) { recibe.forEach(function (x) { x.sube = r2(x.sube * tope / total); }); total = r2(recibe.reduce(function (s, x) { return s + x.sube; }, 0)); }
  if (total <= 0) { Logger.log('  Nada que mover.'); return []; }
  var ops = [], txt = [], antes = [];
  ops.push({ campaignBudgetOperation: { update: { resourceName: origen.rn, amountMicros: Math.round(r2(origen.monto - total) * 1e6) }, updateMask: 'amountMicros' } });
  txt.push('"' + info.quitar + '": ' + pesos(origen.monto) + ' -> ' + pesos(r2(origen.monto - total)) + ' (-' + pesos(total) + ')'); antes.push(origen);
  recibe.forEach(function (x) {
    var y = c[x.c];
    ops.push({ campaignBudgetOperation: { update: { resourceName: y.rn, amountMicros: Math.round(r2(y.monto + x.sube) * 1e6) }, updateMask: 'amountMicros' } });
    txt.push('"' + x.c + '": ' + pesos(y.monto) + ' -> ' + pesos(r2(y.monto + x.sube)) + ' (+' + pesos(x.sube) + ')'); antes.push(y);
  });
  var res = AdsApp.mutateAll(ops, { partialFailure: true }), salida = [], fallo = false;
  res.forEach(function (r, i) {
    if (r.isSuccessful()) { Logger.log('  ' + (vista ? 'se puede: ' : 'LISTO: ') + txt[i]); if (!vista) salida.push("{c: '" + cid + "', presupuesto: '" + antes[i].rn + "', monto: " + antes[i].monto.toFixed(2) + "}"); }
    else { fallo = true; Logger.log('  ERROR ' + txt[i] + ': ' + r.getErrorMessages().join('; ')); }
  });
  Logger.log('  Presupuesto diario total de ' + info.nombre + ': igual (se movieron ' + pesos(total) + ').');
  if (fallo && !vista) Logger.log('  OJO: algo fallo. Corre el DESHACER para dejar todo como estaba y avisame.');
  return salida;
}

function deshacer(cid, vista) {
  var ops = [], txt = [];
  DESHACER.forEach(function (d) {
    if (d.c !== cid) return;
    ops.push({ campaignBudgetOperation: { update: { resourceName: d.presupuesto, amountMicros: Math.round(d.monto * 1e6) }, updateMask: 'amountMicros' } });
    txt.push('regresar el presupuesto a $' + d.monto);
  });
  if (!ops.length) { Logger.log('  Nada que deshacer aqui.'); return; }
  AdsApp.mutateAll(ops, { partialFailure: true }).forEach(function (r, i) {
    Logger.log('  ' + (r.isSuccessful() ? (vista ? 'se puede: ' : 'LISTO: ') : 'ERROR ') + txt[i] + (r.isSuccessful() ? '' : ': ' + r.getErrorMessages().join('; ')));
  });
}
