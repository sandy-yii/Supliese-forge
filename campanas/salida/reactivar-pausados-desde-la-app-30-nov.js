// REACTIVAR LO QUE SE PAUSO DESDE LA APP EL SABADO 28 NOV (lunes 30 nov 2026)
// Pegar dentro de la cuenta Gamesail (118-347-6484) y luego dentro de Quick Laundry (256-397-2201). En cada una: Vista previa, OK y Ejecutar.
// POR QUE: el sabado 28 a las 7:43 p.m., desde la app del celular con gamesailmx@gmail.com, se pausaron sin OK:
//   - Gamesail: la campana "AB \u00b7 Lavadoras para ropa y s\u00e1banas" (41 contactos de Google en 30 dias, la que mas trae).
//   - Quick Laundry: el grupo "Lavadoras para lavander\u00eda" de "AB \u00b7 Equipo para lavander\u00eda" (50 contactos en 30 dias).
// QUE HACE: los vuelve a encender, como estaban el viernes. No toca presupuesto, puja, anuncios ni palabras.
// SEGURO: si ya esta encendido, no hace nada.
// DESHACER: pon DESHACER = true y Ejecutar: los vuelve a pausar.

var CUENTAS = {
  '118-347-6484': { nombre: 'Gamesail', tipo: 'campana', campana: 'AB \u00b7 Lavadoras para ropa y s\u00e1banas' },
  '256-397-2201': { nombre: 'Quick Laundry', tipo: 'grupo', campana: 'AB \u00b7 Equipo para lavander\u00eda', grupo: 'Lavadoras para lavander\u00eda' }
};
var DESHACER = false;

function main() {
  var vista = AdsApp.getExecutionInfo().isPreview();
  Logger.log('REACTIVAR LO PAUSADO DESDE LA APP' + (DESHACER ? ' - DESHACER' : '') + (vista ? ' (VISTA PREVIA: no cambia nada)' : ' (EJECUTAR)'));
  Logger.log('');
  if (typeof AdsManagerApp !== 'undefined') {
    var it = AdsManagerApp.accounts().withIds(Object.keys(CUENTAS)).get();
    while (it.hasNext()) { var a = it.next(); AdsManagerApp.select(a); una(a.getCustomerId(), vista); }
  } else {
    var cid = AdsApp.currentAccount().getCustomerId();
    if (!CUENTAS[cid]) { Logger.log('Esta cuenta (' + cid + ') no esta en la lista. No se hizo nada.'); return; }
    una(cid, vista);
  }
  Logger.log(vista ? 'FIN. Vista previa: no se cambio nada. Mandame el registro.' : 'FIN. Mandame el registro.');
}

function q(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }

function una(cid, vista) {
  var c = CUENTAS[cid], quiero = DESHACER ? 'PAUSED' : 'ENABLED';
  Logger.log('==== ' + c.nombre + ' (' + cid + ') ====');
  try {
    var consulta = c.tipo === 'campana'
      ? "SELECT campaign.name, campaign.resource_name, campaign.status FROM campaign WHERE campaign.name = " + q(c.campana) + " AND campaign.status != 'REMOVED'"
      : "SELECT campaign.name, ad_group.name, ad_group.resource_name, ad_group.status FROM ad_group WHERE campaign.name = " + q(c.campana) +
        " AND ad_group.name = " + q(c.grupo) + " AND ad_group.status != 'REMOVED'";
    var it = AdsApp.search(consulta);
    if (!it.hasNext()) { Logger.log('  No lo encontre. No se hizo nada.'); Logger.log(''); return; }
    var r = it.next(), obj = c.tipo === 'campana' ? r.campaign : r.adGroup;
    var nombre = c.tipo === 'campana' ? '"' + c.campana + '"' : 'grupo "' + c.grupo + '" de "' + c.campana + '"';
    Logger.log('  ' + nombre + ': ahora ' + (obj.status === 'ENABLED' ? 'ENCENDIDO' : 'PAUSADO'));
    if (obj.status === quiero) { Logger.log('  Ya esta ' + (DESHACER ? 'pausado' : 'encendido') + '. Nada que hacer.'); Logger.log(''); return; }
    var op = c.tipo === 'campana'
      ? { campaignOperation: { update: { resourceName: obj.resourceName, status: quiero }, updateMask: 'status' } }
      : { adGroupOperation: { update: { resourceName: obj.resourceName, status: quiero }, updateMask: 'status' } };
    var res = AdsApp.mutateAll([op], { partialFailure: true })[0];
    if (res.isSuccessful()) Logger.log('  ' + (vista ? 'se puede: ' : 'LISTO: ') + (DESHACER ? 'se pausa ' : 'se enciende ') + nombre);
    else Logger.log('  ERROR: ' + res.getErrorMessages().join('; '));
  } catch (e) { Logger.log('  ERROR: ' + e.message + ' (no se cambio nada)'); }
  Logger.log('');
}
