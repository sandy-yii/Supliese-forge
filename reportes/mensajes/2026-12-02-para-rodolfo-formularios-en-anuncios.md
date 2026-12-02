# Para Rodolfo · formularios dentro de los anuncios de Google (2 dic 2026)

## Qué es
Google Ads permite poner un **formulario dentro del anuncio**. La persona deja sus datos sin entrar a la página, y Google entrega el contacto por un **webhook**. Queremos que esos contactos lleguen **directo al tablero**, igual que los de la página.

**Plan:** prueba de 2 semanas **solo en Gamesail**, en una o dos campañas. Es un recurso que se **agrega**: no se quita nada de lo que hoy trae leads.

## Lo que necesitamos de ti
1. **Un webhook de entrada en el tablero** (Inbound Webhook en un workflow) para Gamesail. Mándame:
   - la **URL del webhook**;
   - una **clave** que tú elijas. Google la manda en cada contacto (campo `google_key`) para comprobar que viene de Google.
   - Pásame la clave **por privado**, nunca en grupos, en el repositorio ni en el tablero.
2. **Leer el contacto** que manda Google. Es un JSON con:
   - `user_column_data`: lista de campos, cada uno con `column_id` y `string_value`. Ejemplos: `FULL_NAME`, `PHONE_NUMBER`, `EMAIL`, `CITY` y las preguntas propias.
   - `gcl_id`: el clic de Google. **Guárdalo en el contacto.** Sirve para el proyecto de regresar conversiones a Google.
   - `campaign_id`, `form_id`, `lead_id` e `is_test`. Los de prueba vienen con `is_test: true` y no deben contarse como leads.
3. **Qué hace el workflow:**
   - crear el contacto y la oportunidad en el embudo de Gamesail;
   - asignarlo a Silvia;
   - poner la etiqueta **«Formulario Google»** (para separarlo en los cortes);
   - mandarle a Silvia el aviso por WhatsApp o correo, como los de la página;
   - activar a Esmeralda, si ya está lista para Gamesail.
4. **Confirmar la URL del aviso de privacidad** de gamesail.mx. Google la exige en el formulario.

## Lo que hacemos nosotros (Sandy y Atelback)
- Crear el formulario en la cuenta de Gamesail con:
  - tu URL y tu clave;
  - la opción **«Más calificados»**, que agrega un paso de confirmación y filtra a quien busca para su casa.
- Las preguntas del formulario:
  - nombre;
  - teléfono;
  - ciudad;
  - **tipo de negocio** (lavandería, hotel, hospital, otro);
  - **qué equipo busca** (lavadora, secadora, mangle);
  - **capacidad aproximada**.
- Con el botón **«Enviar datos de prueba»** de Google probamos juntos que el contacto llegue al tablero. **No se activa** hasta que la prueba llegue bien.

## Cómo medimos
- Durante 2 semanas, comparar en la hoja de vendedores los contactos del formulario contra los de la página:
  - cuántos llegan;
  - si son negocios o uso doméstico;
  - si contestan.
- Si funcionan, se extiende a las demás marcas, cada una con su webhook y su vendedor.
