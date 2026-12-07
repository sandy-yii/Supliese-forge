# Conexión GoHighLevel → Google Ads: plan (7 dic 2026)

Para: Sandy y Rodolfo. Junta el diseño del 19 nov (`medicion/2026-11-19-puente-gohighlevel-google-ads-gamesail.md`), la respuesta de Rodolfo del 4 dic (§3) y lo que dicen las ayudas oficiales de HighLevel y Google Ads.

## Lo que dicen las ayudas oficiales

**HighLevel, acción de workflow «Add to Google Ads»**
- Manda a Google Ads una conversión de un contacto.
- Requisitos:
  - Google Ads conectado en Settings → Integrations.
  - La acción de conversión ya creada en Google Ads, si no, la lista sale vacía.
  - El nombre de la conversión **idéntico** al de Google Ads.
- El contacto tiene que tener el código del clic: `gclid`, o `gbraid`/`wbraid`. Si no lo tiene, la acción queda **Skipped**. Si se mandó, queda **Executed**.
- **Custom Mapping:** permite tomar el código de un **campo personalizado** del contacto. Eso nos sirve porque el código lo guarda la página.
- Con conteo **«Uno»** por clic solo acepta `gclid`. `gbraid` y `wbraid` (iPhone) solo funcionan con conteo **«Cada una»**.
- Crear la acción en Ad Manager no manda nada: lo que manda las conversiones es el workflow.
- **No está confirmado** que funcione con el disparador «cambio de etapa de la oportunidad». Hay una petición de usuarios para agregarlo. Hay que probarlo en la cuenta; si no funciona, se usa una **etiqueta** que pone el vendedor.

**Google Ads, conversiones importadas por clic**
- Tipo de acción: **Importar → desde clics** («Import from clicks»).
- Se acepta hasta **90 días** después del clic. Para «enhanced conversions for leads» son 63 días.
- La hora de la conversión no puede ser anterior al clic, y la zona horaria tiene que ser la correcta.
- Un clic recién hecho puede salir «todavía procesando». Google recomienda esperar unas 6 horas y volver a subir.
- Si se manda la misma combinación de código, conversión y fecha y hora, se cuenta una sola vez.
- Conviene mandar todos los códigos que haya. Si vienen varios, Google usa primero `gclid`, luego `wbraid` y luego `gbraid`.

## Lo que hay que resolver ANTES de conectar (bloquea)

1. **La autorización del cliente, por escrito.** Sandy dice que ya dieron el sí; falta reenviarle a Rodolfo el correo o la captura. Debe decir:
   - que se manda a Google el código del clic y si la persona llegó a cotización;
   - **si también se manda lo de quien rechazó las cookies**.
2. **Qué cuenta de Google conecta GoHighLevel con Google Ads.** Por regla, solo gamesailmx@gmail.com. Hay que confirmar que ese usuario tiene acceso de administrador o estándar a cada cuenta de Google Ads que se conecte; empezamos con Gamesail, 118-347-6484.
3. **Qué está en vivo hoy en las páginas.** Rodolfo dijo el 4 dic que está «diseñado» y que el aviso tiene el texto «apagado». Hay que confirmar:
   - si el formulario ya guarda `gclid`, `gbraid` y `wbraid` en un campo oculto que llega al contacto de GoHighLevel;
   - si el WhatsApp ya lleva el folio corto («ref») y el servidor lo une con el código del clic.

   Sin esto, todo queda Skipped.
4. **La etapa exacta en cada embudo:** «⚡️ Propuesta Enviada» o el motivo «cotización aceptada». No «Calificado».

## Cómo lo hacemos (Gamesail primero, después una marca a la vez)

| Paso | Quién | Qué |
|---|---|---|
| 0 | Sandy | Reenviar la autorización escrita (punto 1) y confirmar el usuario de Google (punto 2). |
| 1 | Nosotros, con script | Crear en Gamesail la acción **«GHL · Llegó a cotización»**: tipo importar desde clics, **secundaria** (no entra en «Conversiones», no cambia cómo puja Google), conteo «Cada una» para aceptar iPhone, ventana de 90 días, sin valor. Vista previa, OK y deshacer. |
| 2 | Rodolfo | Que el código del clic llegue al contacto: campo oculto en el formulario y folio en el WhatsApp, guardados en campos personalizados `gclid`, `gbraid` y `wbraid`. |
| 3 | Rodolfo | En GoHighLevel: Settings → Integrations → Google, con gamesailmx@gmail.com. Workflow: disparador por cambio de etapa a «Propuesta Enviada» (o la etiqueta del vendedor), acción «Add to Google Ads» con la acción «GHL · Llegó a cotización», Custom Mapping a los tres campos, moneda MXN y **sin volver a entrar** (una vez por oportunidad). |
| 4 | Juntos | Prueba con un lead real que venga de anuncio. Revisar el registro del workflow (Executed o Skipped). 24 a 48 horas después, revisar el diagnóstico de importaciones en Google Ads. |
| 5 | Nosotros | 2 a 3 semanas como secundaria. Se compara contra la hoja de vendedores y, si cuadra, se decide con Sandy pasarla a principal, con aviso del riesgo de reiniciar el aprendizaje. |
| 6 | Todos | Repetir en Quick Laundry, Kingstar, Girbau y Laundry Solutions (Laundry Solutions cuando su WhatsApp entre a GoHighLevel). |

**Para más adelante, no ahora:**
- «Nos escribió desde un anuncio»: hay que agregarlo al aviso de privacidad y a la autorización.
- «Ganada» con monto: necesita además el consentimiento expreso del comprador.
