// MOVER PRESUPUESTO SIN GASTAR MAS - Gamesail, Quick Laundry y Kingstar (miercoles 2 dic 2026)
// Pegar dentro de cada cuenta (Gamesail, Quick Laundry y Kingstar). Vista previa, OK de Sandy y Ejecutar.
// QUE HACE (el presupuesto diario total de cada marca queda IGUAL):
//   Gamesail: "Mangles y planchado" -20% (0 contactos en 7 dias)  ->  "Lavadoras por capacidad y precio" (pierde 29% por presupuesto).
//   Quick Laundry: "Equipo para lavanderia" (~$266 por contacto)  ->  +20% a "Autoservicio y monedas" y +20% a "Search Marcas" (~$80).
//   Kingstar: SOLO si KINGSTAR_EXCEPCION = true (excepcion al +-20%, con OK de Sandy):
//     "Tunel de lavado" -20% (no gasta todo su presupuesto)  ->  "Lavadoras y secadoras de 20 a 45 kg" ($6 -> $20; contacto a $66).
//     No toca "Alta capacidad" (esta en reajuste por el tope del 1 dic).
// SEGUROS: nada se pausa; la que da baja maximo 20%; la que recibe solo si perdio 10% o mas por presupuesto en 7 dias;
//   presupuestos compartidos no se tocan; si ya hubo un cambio HOY en la cuenta (sin contar fotos), no se aplica nada.
// DESHACER: copia en DESHACER lo que imprime "PARA DESHACER" y Ejecutar: regresa los presupuestos como estaban.

var KINGSTAR_EXCEPCION = false;   // true solo con OK de Sandy
var CUENTAS = {
  '118-347-6484': { nombre: 'Gamesail', quitar: 'AB \u00b7 Mangles y planchado', pct: 20,
    dar: [{ c: 'AB \u00b7 Lavadoras por capacidad y precio', parte: 1 }] },
  '256-397-2201': { nombre: 'Quick Laundry', quitar: 'AB \u00b7 Equipo para lavander\u00eda',
    dar: [{ c: 'AB \u00b7 Autoservicio y monedas', sube: 20 }, { c: 'Campa\u00f1a Search Marcas', sube: 20 }] },
  '993-525-8739': { nombre: 'Kingstar', excepcion: true, quitar: 'AB \u00b7 T\u00fanel de lavado', pct: 20,
    dar: [{ c: 'AB \u00b7 Lavadoras y secadoras de 20 a 45 kg', hasta: 20 }] }
};
var MIN_PERDIDA = 0.10;
var DESHACER = [];

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }
function q(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }
function pesos(n) { return '$' + n.toFixed(2); }
function r2(n) { return Math.round(n * 100) / 100; }

function main() {
  var vista = AdsApp.getExecutionInfo().isPreview(), salida = [];
  Logger.log('MOVER PRESUPUESTO SIN GASTAR MAS' + (DESHACER.length ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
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
    if (info.excepcion && !KINGSTAR_EXCEPCION) { Logger.log('  Kingstar necesita OK de excepcion (KINGSTAR_EXCEPCION = true). No se toca.'); Logger.log(''); return []; }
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
