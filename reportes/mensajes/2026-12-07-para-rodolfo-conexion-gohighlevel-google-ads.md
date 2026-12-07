# Para Rodolfo · conectar GoHighLevel con Google Ads (Gamesail primero) · 7 dic 2026

Hola, Rodo. Gracias por lo de hoy: portada de Quick Laundry, correos del vendedor y botón de Girbau. Con esto arrancamos la conexión de GoHighLevel con Google Ads. Es tu §3 del 4 dic.

## 0. La autorización
- Los dueños ya dieron el sí a Sandy para mandar a Google los contactos que llegan a cotización y para el consentimiento avanzado. Sandy lo confirma; no hace falta un documento aparte.
- **Quién se manda:** solo los contactos de quien **aceptó cookies** en la página. Si alguien las rechazó, su código de clic no se guarda ni se manda. Así respetamos lo que eligió y el aviso de privacidad queda igual de claro.
- Activa en el aviso de privacidad el texto que ya tenías escrito y apagado: transferir a Google el código del clic y si la solicitud llegó a cotización.

## 1. De nuestro lado, hoy
- En la cuenta de Gamesail (118-347-6484) creamos con script la conversión **«GHL - Llego a cotizacion»**, sin acentos para que se elija igual en GoHighLevel. Es:
  - tipo «Importar desde clics»;
  - **secundaria**: no cambia cómo puja Google;
  - conteo «Cada una», para aceptar clics de iPhone;
  - 90 días de ventana, sin valor.
- Te avisamos cuando quede. Google pide esperar unas 6 horas antes de mandarle la primera.

## 2. Páginas de Gamesail: que el código del clic llegue al contacto
Sin esto, GoHighLevel marca la acción como «Skipped» y no manda nada.

1. **Al llegar**, si la URL trae `gclid`, `gbraid` o `wbraid`, guárdalo en el navegador **solo si la persona acepta cookies**, por 90 días.
2. **Formulario:** manda los tres en campos ocultos, que lleguen al contacto de GoHighLevel en campos personalizados `gclid`, `gbraid` y `wbraid`.
3. **WhatsApp:** el folio corto al final del mensaje ya escrito, por ejemplo «(ref. GS-4821)».
   - Tu servidor guarda folio → código del clic.
   - WhatsApp se sigue abriendo primero, sin esperar.
4. **Workflow de WhatsApp entrante:** lee el folio del primer mensaje, pide a tu servidor el código y lo escribe en los mismos tres campos del contacto.
5. **Modo prueba:** con `?prueba=1`, el folio empieza con `PR-` y no se guarda código.

## 3. GoHighLevel: conectar y mandar la conversión
1. **Settings → Integrations → Google:** conectar Google Ads **solo con gamesailmx@gmail.com** y elegir la cuenta 118-347-6484. Si te pide otra cuenta de Google, detente y avísanos.
2. **Workflow «IA — Google Ads cotización (Gamesail)»:**
   - **Disparador:** la oportunidad del embudo de Gamesail pasa a **«⚡️ Propuesta Enviada»** (o el motivo «cotización aceptada»), no a «Calificado».
   - **Filtro:** el contacto tiene `gclid`, `gbraid` o `wbraid`, y no tiene la etiqueta `prueba-ia`.
   - **Acción «Add to Google Ads»:**
     - conversión «GHL - Llego a cotizacion», elegida de la lista;
     - **Custom Mapping** de GCLID, GBRAID y WBRAID a los tres campos;
     - moneda MXN, sin valor;
     - hora de la conversión: la del cambio de etapa.
   - **Sin volver a entrar:** una sola vez por oportunidad.
3. **Si «Add to Google Ads» no se deja usar con el cambio de etapa:** usa como disparador una etiqueta «Cotizó» que pone el vendedor, o el workflow del embudo la pone al pasar a la etapa.

## 4. Cómo lo probamos
1. Esperar un lead real que venga de un anuncio, por formulario o por WhatsApp, y revisar que su contacto tenga el código del clic.
2. Cuando Silvia lo pase a «Propuesta Enviada», revisar el registro del workflow: debe decir **Executed**. Si dice Skipped, mándanos la captura.
3. 24 a 48 horas después, revisamos en Google Ads el diagnóstico de importaciones y la columna de la conversión.
4. Corre 2 a 3 semanas como secundaria y la comparamos contra la hoja de vendedores. Pasarla a principal se decide aparte, con Sandy.
5. Si funciona, seguimos con Quick Laundry, Kingstar y Girbau, una por una. Laundry Solutions va cuando su WhatsApp entre a GoHighLevel.

## 5. Lo que nos falta de ti
- Fecha en que quedan en vivo el código del clic (punto 2) y el workflow (punto 3).
- Si «Add to Google Ads» se pudo con el cambio de etapa o tuviste que usar la etiqueta.
- El nombre exacto de la etapa en cada embudo, para las otras marcas.

## Pendientes de antes
- Consentimiento avanzado (consent mode v2): ya autorizado. Avísanos fecha y hora en que queda en vivo.
- Cuántos tocan «Aceptar», «Rechazar» o nada en el aviso de cookies, antes y después del 4 dic. Desde el aviso corto, Google registra muchos menos contactos con los mismos clics.
- Aviso de cookies de Girbau abajo, como en las otras 4 páginas.

Gracias.
