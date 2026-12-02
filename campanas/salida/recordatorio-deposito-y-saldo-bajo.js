// RECORDATORIO DE DEPOSITO Y AVISO DE SALDO BAJO (desde el 2 dic 2026)
// Se instala UNA VEZ dentro de cada cuenta de prepago y se programa "Diaria" (por ejemplo, a las 9 a.m.).
// QUE HACE:
//   - El dia DIA_RECORDATORIO de cada mes te manda un correo para recordar el deposito: saldo de la cuenta,
//     para cuantos dias le alcanza y cuanto gasto en los ultimos 30 dias (sin IVA y con IVA).
//   - CUALQUIER dia en que el saldo alcance para DIAS_ALERTA dias o menos, te manda un correo URGENTE.
//   - Si el saldo ya se acabo, el correo dice que la cuenta esta DETENIDA.
// SOLO LEE Y AVISA: no cambia, no pausa, no enciende y no paga nada.
// COMO INSTALARLO (en cada cuenta):
//   1. Escribe tu correo entre las comillas de CORREO.
//   2. Vista previa: en el registro ves como quedaria el correo (no lo manda).
//   3. Con PRUEBA = true, dale Ejecutar: te llega el correo hoy, para que veas como se ve.
//   4. Cambia PRUEBA a false, guarda, y en la lista de scripts pon "Frecuencia: Diaria".
// PARA QUITARLO: en la lista de scripts, cambia la frecuencia a "Ninguna" o borra el script.

var CORREO = '';            // ejemplo: 'nombre@dominio.com' (puedes poner dos separados por coma)
var PRUEBA = true;          // true = manda el correo hoy para probar. false = uso normal diario.
var DIA_RECORDATORIO = 25;  // dia del mes del recordatorio (depositan a fin de mes)
var DIAS_ALERTA = 5;        // aviso urgente si el saldo alcanza para estos dias o menos
var IVA = 1.16;
var CUENTAS = { '118-347-6484': 'Gamesail', '993-525-8739': 'Kingstar', '256-397-2201': 'Quick Laundry',
  '265-909-2662': 'Laundry Solutions', '860-582-6837': 'Girbau' };

function leer(q) { var out = []; var it = AdsApp.search(q); while (it.hasNext()) out.push(it.next()); return out; }
function pesos(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function gasto(rango) {
  var t = 0;
  leer('SELECT metrics.cost_micros FROM customer WHERE segments.date DURING ' + rango).forEach(function (r) { t += Number(r.metrics.costMicros || 0) / 1e6; });
  return t;
}

function main() {
  var cuenta = AdsApp.currentAccount(), cid = cuenta.getCustomerId(), marca = CUENTAS[cid] || cuenta.getName();
  var vista = AdsApp.getExecutionInfo().isPreview(), tz = cuenta.getTimeZone(), hoy = new Date();
  Logger.log('RECORDATORIO DE DEPOSITO - ' + marca + ' (' + cid + ')' + (vista ? ' (VISTA PREVIA: no manda correo)' : ''));
  if (!CORREO) { Logger.log('Falta escribir tu correo en CORREO. No se hizo nada.'); return; }

  var ahora = Utilities.formatDate(hoy, tz, 'yyyy-MM-dd HH:mm:ss'), activo = null;
  leer("SELECT account_budget.status, account_budget.approved_start_date_time, account_budget.approved_end_date_time, " +
    "account_budget.approved_spending_limit_type, account_budget.adjusted_spending_limit_micros, account_budget.amount_served_micros " +
    "FROM account_budget WHERE account_budget.status = 'APPROVED'").forEach(function (r) {
    var b = r.accountBudget;
    if (b.approvedEndDateTime && b.approvedEndDateTime <= ahora) return;
    if (!activo || b.approvedStartDateTime > activo.approvedStartDateTime) activo = b;
  });

  var g30 = gasto('LAST_30_DAYS'), g7 = gasto('LAST_7_DAYS');
  var porDia = Math.max(g30 / 30, g7 / 7);
  var lineas = [marca + ' (cuenta ' + cid + ')', ''], asunto, urgente = false;

  if (!activo) {
    asunto = 'Google Ads ' + marca + ': revisar saldo';
    lineas.push('No encontre el saldo de esta cuenta. Revisa Google Ads > Facturacion > Resumen.');
  } else if (activo.approvedSpendingLimitType === 'INFINITE' || !activo.adjustedSpendingLimitMicros) {
    asunto = 'Google Ads ' + marca + ': no usa saldo (pagos automaticos)';
    lineas.push('Esta cuenta no usa saldo: Google cobra a la tarjeta. No se detiene por falta de saldo.');
  } else {
    var saldo = (Number(activo.adjustedSpendingLimitMicros) - Number(activo.amountServedMicros || 0)) / 1e6;
    var dias = porDia > 0 ? Math.floor(saldo / porDia) : 999;
    var hasta = Utilities.formatDate(new Date(hoy.getTime() + dias * 86400000), tz, 'dd/MM/yyyy');
    if (saldo < 1) { urgente = true; asunto = 'URGENTE Google Ads ' + marca + ': SIN SALDO, anuncios detenidos'; }
    else if (dias <= DIAS_ALERTA) { urgente = true; asunto = 'URGENTE Google Ads ' + marca + ': saldo para ' + dias + ' dias'; }
    else asunto = 'Google Ads ' + marca + ': recordatorio de deposito (saldo para ' + dias + ' dias)';
    lineas.push('Saldo disponible (aprox.): ' + pesos(saldo));
    lineas.push(saldo < 1 ? 'La cuenta esta DETENIDA: no hay saldo y los anuncios no salen.' : 'Le alcanza para: ' + dias + ' dias, hasta el ' + hasta + ' aprox.');
    lineas.push('Gasto promedio por dia: ' + pesos(porDia) + ' (el mayor entre los ultimos 7 y 30 dias).');
  }
  lineas.push('Gasto de los ultimos 30 dias: ' + pesos(g30) + ' sin IVA (' + pesos(g30 * IVA) + ' con IVA). Sirve de referencia para el deposito del mes.');
  lineas.push('');
  lineas.push('Donde se paga: Google Ads > Facturacion > A\u00f1adir fondos.');
  lineas.push('El saldo exacto esta en Facturacion > Resumen. Este correo solo lee la cuenta; no cambia ni paga nada.');

  var cuerpo = lineas.join('\n');
  Logger.log('Asunto: ' + asunto);
  Logger.log(cuerpo);
  var dia = Number(Utilities.formatDate(hoy, tz, 'd'));
  if (!(PRUEBA || urgente || dia === DIA_RECORDATORIO)) {
    Logger.log('Hoy no toca correo: no es dia ' + DIA_RECORDATORIO + ' y el saldo alcanza para mas de ' + DIAS_ALERTA + ' dias.');
    return;
  }
  if (vista) { Logger.log('Vista previa: el correo NO se mando. Con Ejecutar si se manda.'); return; }
  MailApp.sendEmail(CORREO, asunto, cuerpo);
  Logger.log('Correo mandado a ' + CORREO + '.');
}
