# Recursos y mejoras por marca · 2 dic 2026

Leído con TrueClicks: recursos activos (cuenta, campaña y grupo) y auditoría de TrueClicks con solo las reglas que fallan. Nada se cambió.

## Lo que ya tiene cada marca

| | Llamada | Vínculos | Textos destacados | Fragmentos | Imágenes | Logo / nombre | WhatsApp |
|---|---|---|---|---|---|---|---|
| Gamesail | sí | sí, por grupo | sí | 1 | sí, todas las campañas | **no tiene** | sí |
| Kingstar | sí | 7 | 7 | 1 | 5, pocas | logo **rechazado** | sí |
| Quick Laundry | sí | 8 | 5 | 1 | solo «Search Marcas»; **las campañas AB no tienen** | sí | sí |
| Girbau | sí | **solo 3** en búsqueda | 6 | 1 | sí (Marca y Por capacidad) | sí | en «Max Rendimiento» |
| Laundry Solutions | sí | 6 | 9 | 1 | sí, 3 campañas | sí | sí |

**Ninguna marca tiene:** precios, promociones ni formulario dentro del anuncio. Todas tienen solo 1 fragmento estructurado.

## Hallazgos por marca

### Girbau
- «Max Rendimiento» va **70% a Display** (unos 2,500 de 3,560 en 30 días) y casi nada a búsqueda (44). No excluye juegos de celular, que son clics accidentales. Por eso gasta de noche.
  - Mejora: excluir las categorías de apps de juegos (Google Play y App Store). Va junto con el horario.
- Las campañas de búsqueda tienen solo 3 vínculos: agregar 3 o 4 más.

### Kingstar
- **Calidad de «lavadoras de alta capacidad» bajó de 7 a 3** en 4 semanas, por relevancia del anuncio y experiencia de la página. Eso sube el costo por clic; es lo que el tope de $50 contiene.
  - Mejora: un anuncio nuevo al lado, con «Lavadoras de alta capacidad» textual en los títulos, sin editar el que sale.
  - Para Rodolfo: experiencia de la página «por debajo del promedio» en casi todo clmmexico.com (alta capacidad, hotelera, mangles, túnel).
- La lista de negativas de la cuenta tiene «20 kg» y «25 kg». Esas negativas bloquean 4 palabras de «20 a 45 kg» («lavadora industrial 20 kg», etc.). Probablemente se pusieron para filtrar lavadoras de casa; hay que decidirlo con Jorge antes de tocarlas.
- El logo de la empresa está rechazado: revisar el motivo.

### Gamesail
- 8 palabras bajaron de calidad; la experiencia de la página es el punto débil (41%).
- No tiene logo ni nombre de la empresa en los anuncios: agregarlos.
- Los precios ayudarían a filtrar uso doméstico, el problema del 17 kg.

### Quick Laundry
- Lo primero es el saldo.
- Las campañas AB (Equipo, Secadoras, Marcas comerciales, Autoservicio, Emprendimiento) **no tienen imágenes**: agregarlas.
- Costo por clic con subidas recientes, y varias búsquedas que gastan sin traer (negativas por revisar).

### Laundry Solutions
- Pierde **73% de sus impresiones por presupuesto** en 2 campañas. Es la marca más barata y sí trae (formulario de refacciones de hoy).
  - Mejora: mover presupuesto dentro de la marca, mismo total.

## Decisiones de Sandy (2 dic)
- **Precios: no** (indicación de los dueños). **Promociones: no hay.**
- **Fragmentos: sí.** Script `campanas/salida/fragmentos-estructurados-3-dic.js`: 2 por marca, con textos ya aprobados en cada cuenta.
- **Formulario dentro del anuncio:** primero Rodolfo; ver `reportes/mensajes/2026-12-02-para-rodolfo-formularios-en-anuncios.md`.

## Cómo se aplica sin frenar leads
Un cambio por cuenta al día. Todo se agrega sin quitar nada, con Vista previa y deshacer.

| Día | Gamesail | Kingstar | Quick Laundry | Girbau | Laundry Solutions |
|---|---|---|---|---|---|
| Jue 3 | fragmentos | fragmentos | depósito; fragmentos | **horario** de «Max Rendimiento» | fragmentos |
| Vie 4 | — | anuncio nuevo «alta capacidad», al lado del actual | imágenes, si ya sale | fragmentos y vínculos nuevos | presupuesto entre sus campañas, mismo total |
| Lun 7 | logo y nombre | revisar el motivo del logo rechazado (solo lectura) | — | medir el horario | — |
| Mar 8 | — | negativas 20/25 kg, si Jorge dice que sí | — | excluir apps de juegos | — |

- Formulario en anuncio (Gamesail): cuando Rodolfo tenga el webhook.
- La experiencia de las páginas de Kingstar y Gamesail es trabajo de Rodolfo; no se toca la cuenta.

## Ajuste del 3 dic
- **Hoy:** horario de Girbau, y fragmentos en Gamesail, Kingstar, Quick Laundry y Laundry Solutions.
- **Anuncio nuevo de Kingstar «alta capacidad»: hasta el 8–11 dic.** «Alta capacidad» tiene el tope de $50 desde el 1 dic y no se toca en 7 a 10 días.
- **Presupuesto de Laundry Solutions: no se hace.** Solo tiene 2 campañas que gastan: «Servicio técnico industrial» ($75, 12 contactos en 30 días) y «Reparación y mantenimiento» ($55, 10 contactos). Las dos traen y las dos pierden por presupuesto, así que quitarle a una frenaría leads. Las otras 4 tienen $1 al día. El 73% de TrueClicks venía de esas campañas chicas. Solo crecería con más presupuesto, que no está aprobado.
- **3 dic, 12:40 p.m.:** fragmentos agregados en Gamesail, Kingstar, Quick Laundry y Laundry Solutions (2 por cuenta). Verificado con TrueClicks: los 8 en revisión de Google («Pendiente») y los anteriores siguen activos. Girbau va el vie 4.
- **3 dic, tarde:** Google rechazó en Laundry Solutions el fragmento «Servicios: … Diagnóstico de equipo, Servicio técnico» (política de asistencia técnica de terceros para el consumidor). Se quitó y se cambió por «Mantenimiento industrial, Pólizas para lavanderías, Refacciones industriales», que está en revisión. Verificado con TrueClicks; «Tipos» ya está aprobado. **Regla:** en los textos de servicio, decir siempre «industrial» y no usar «servicio técnico» ni «diagnóstico» solos.

## 4 dic: más leads con el mismo dinero
- Datos del 26 nov al 3 dic: Gamesail «Hoteles y hospitales» gastó $660 y trajo 0 contactos; «Para ropa» trajo 21.5 (unos $83 cada uno) y pierde 28% por presupuesto. En Kingstar, «Mangles» gastó $391 por 1 contacto; «Hotelera» trajo 6 (unos $133 cada uno) y pierde 23% por presupuesto.
- Script `campanas/salida/mover-presupuesto-4-dic.js`: -20% en Hoteles (Gamesail) y en Mangles (Kingstar), hacia Para ropa y Hotelera. Mismo total.
- El paso 3 de palabras se mueve al lun 7: casi todas tienen 0 impresiones y no cambian los leads, y hoy Gamesail ya tiene su cambio del día.
- **4 dic, ejecutado y verificado con TrueClicks.** Gamesail: Hoteles $78 → $62.40 y Para ropa $194 → $209.60. Kingstar: Mangles $50 → $40 y Hotelera $96 → $106. Todas activas, el total sin cambio y «Alta capacidad» sin tocar ($280). Medir el mié 9.
- **4 dic:** fragmentos de Girbau agregados (Tipos y Servicios, sin «servicio técnico»), en revisión. El fragmento industrial de Laundry Solutions ya está **aprobado**. Las 5 cuentas tienen sus fragmentos nuevos.

## 4 dic, tarde: por qué no suben los leads y qué sigue
- Los contactos de Google por día (las 5 marcas) se mantienen en unos 10–12. La semana pasada eran ~12, y el martes y el miércoles se perdió Quick Laundry. Los botones de WhatsApp de las páginas apuntan bien (wa.me con el número de cada marca) y Google sigue registrando toques todos los días.
- Con el mismo dinero, las palancas son: (1) mover dinero a lo que trae barato (hecho el 2 y el 4 dic); (2) que la página convierta más (aviso de cookies, «Cotiza el precio»: Rodolfo); (3) quitar gasto basura (Girbau: apps de juegos); (4) tope por clic en Quick Laundry «Equipo».
- Script `campanas/salida/girbau-excluir-apps-de-juegos.js`: se adelanta al vie 4, para que el fin de semana no se pierda el presupuesto de 7 a 9 a.m.
- **4 dic, ejecutado y verificado con TrueClicks:** Girbau excluye a nivel cuenta las apps de Google Play Juegos (60008), Google Play Familia (60056) y App Store Juegos (60506). Las 5 campañas siguen activas, sin cambios de presupuesto. Revisar el sáb 5 y el lun 7 si «Max Rendimiento» reparte el gasto en el día.

## 6 dic: revisión de la respuesta de Rodolfo (4 dic) y línea base

**Verificado en vivo (celular 375×812, 6 dic):**
- Aviso de cookies corto en los 5 dominios, con el texto nuevo. Mide 162 px (~20% de la pantalla). En Gamesail, Kingstar, Quick Laundry y Laundry Solutions va abajo y no tapa el botón principal. En Girbau va arriba, sobre la foto del equipo; el botón de WhatsApp queda libre.
- Kingstar /lavadoras-alta-capacidad: botón «Cotiza el precio por WhatsApp», frase «lavadoras de alta capacidad» arriba y línea «El precio depende de la capacidad y del modelo; te lo damos por WhatsApp».
- Gamesail /lavadoras-por-capacidad sigue con «…: precios» en el título y el encabezado. Rodolfo propone cambiarlo después de la prueba de Kingstar.

**Respuesta a su pregunta (¿la baja de 7 a 3 fue por el cambio de dominio?): no.**
- Los anuncios de Kingstar apuntan a clmmexico.com desde la semana del 2 nov. kingstar.com.mx solo tuvo 42 clics esa semana y ninguno después.
- Calidad semanal de «lavadoras de alta capacidad»:

| Semana | Calidad | Página | Anuncio | CTR esperado |
|---|---|---|---|---|
| 26 oct | 5 | debajo | arriba | promedio |
| 9 nov | 7 | debajo | arriba | arriba |
| 16 nov | 4 | debajo | promedio | promedio |
| 23 nov | 3 | debajo | debajo | promedio |
| 30 nov | 3 | debajo | debajo | promedio |

- La página siempre estuvo «debajo del promedio». Lo que bajó fue la relevancia del anuncio. Eso respalda el anuncio nuevo de Kingstar «Lavadoras de alta capacidad» (agregar, no editar).
- Google califica por separado la página y el anuncio, así que la prueba de la página (4 dic) y el anuncio nuevo se pueden medir cada uno en su parte.

**Línea base 6 dic** para comparar el 18 dic: calidad 3, página debajo, anuncio debajo, CTR esperado promedio.

**Pendiente de decisiones:**
- D22: formulario de Gamesail; lo decide Rodolfo, que recomienda que sí.
- D23: autorización escrita del cliente para el consentimiento avanzado y para regresar contactos a Google.
- La asesora virtual se llama Sara; Esmeralda es la de recepción.

## 6 dic (noche): por qué bajaron los leads, semana contra semana

**Avisos válidos de la página por marca:**

| Marca | 23 al 29 nov | 30 nov al 6 dic* |
|---|---|---|
| Gamesail | 11 | ~10 |
| Quick Laundry | 7 | 0 |
| Girbau | 3 | 1 |
| Kingstar | 2 | 0 |
| Laundry Solutions | 2 | 2 |
| **Suma** | **~25** | **~13** |

\* El domingo 6 cuenta hasta las 8 p.m.

**Clics de búsqueda estables.** Lo que cayó a mediados de noviembre fue Display, que se quitó a propósito.

| Marca | Búsqueda, semana del 2 nov | Semana del 30 nov | Contactos de Google en búsqueda (2 nov → 30 nov) |
|---|---|---|---|
| Kingstar | 144 clics | 146 | 11 → 8 |
| Quick Laundry | 233 | 264 | 32 → 13 |
| Laundry Solutions | 45 | 67 | 4 → 5 |

**Causas encontradas:**

1. **Quick Laundry**
   - Grupo «Lavadoras para lavandería» pausado desde la app el 28 nov.
   - Sin saldo del 1 dic en la noche al 3 dic al mediodía.
   - «Equipo para lavandería» bajó de 15 contactos de Google por semana a 5. Cada clic cuesta ~$16 y la campaña aparece en solo ~10% de las búsquedas.
2. **Kingstar, «Alta capacidad»: mismo dinero, un tercio de los clics.** Costo por clic por semana: $12, $10, $15, $21, $30. Estrategia: maximizar valor de conversión. La calidad bajó de 7 a 3 por el anuncio.
   - Ya tiene tope de puja de $50 desde el 1 dic.
   - Siguiente: el anuncio nuevo de alta capacidad (8 dic), con `campanas/salida/kingstar-anuncio-alta-capacidad-8-dic.js`.
3. **Desde el 4 dic, 2:57 p.m. (aviso de cookies corto):** Google deja de ver contactos que sí llegan. En el fin de semana, 7 contactos de Google contra 20 del anterior. Riesgo: que las pujas automáticas repartan peor. Remedio: la medición avanzada, ya autorizada.

## Quick Laundry «Equipo para lavandería»: tope por clic (para el lun 7 dic)

Script: `campanas/salida/quick-laundry-tope-por-clic-equipo.js`. Cartera «Maximizar conversiones» (el mismo tipo de puja) con tope de $16; no toca el presupuesto ($226.12).

| Semana | Costo por clic | Clics | Contactos de Google |
|---|---|---|---|
| 26 oct | $7 | 205 | 9 |
| 2 nov | $13 | 161 | 21 |
| 9 nov | $16 | 129 | 15 |
| 16 nov | $17 | 115 | 14 |
| 23 nov | $17 | 114 | 6 |
| 30 nov | $16 | 106 | 5 |

- Pierde 90% de las búsquedas por presupuesto.
- Clics más caros: «equipo para lavandería» $20, «lavadora semi industrial» $27.
- Riesgo: «Aprendizaje» unos días.
- Ojo: en Kingstar el tope de $50 no bajó el costo por clic, porque estaba muy arriba del promedio. Aquí el tope es igual al promedio actual.
- Medir del 8 al 14 dic contra el promedio de la marca.
- **6 dic, ~8:30 p.m.: tope aplicado y verificado con TrueClicks.** Existe la cartera «AB · Equipo con tope por clic» (Maximizar conversiones, tope $16, 1 campaña). «Equipo para lavandería» la usa, sigue activa y elegible, y conserva su presupuesto de $226.12. El historial de cambios de Google todavía no lo muestra.
- Kingstar: el anuncio nuevo todavía no existe en el grupo; va el martes 8.

## 7 dic: cambios de Rodolfo en las páginas (antes de las 9 a.m.)
- **supliese.com, solo la portada:**
  - el título grande ahora dice «Smart Plus, LG y Maytag»;
  - la animación es más corta;
  - los equipos LG quedan más arriba.
- **Cómo cruza con el tope:** la portada recibe sobre todo «Search Marcas» (141 clics en 2 semanas) y «Emprendimiento» (47). «Equipo para lavandería», donde va el tope de $16 desde el 6 dic en la noche, llega casi todo a /lavadoras-para-negocio (190). La medición del tope queda casi limpia; la de «Search Marcas» y «Emprendimiento» se mezcla con la portada nueva.
- **Correo del vendedor en el cierre y el pie de las 5 páginas:** quien escriba por correo no sale en Google ni en la página; solo en la hoja.
- **Girbau:** el botón de WhatsApp de la barra es más grande.
- **Pendiente de Rodolfo:** medición avanzada, aviso de cookies de Girbau abajo y la respuesta al mensaje del 6 dic.
- **Anuncios:** no poner «chat» ni «24/7», porque el chat de Sara sigue apagado.
- Plan de la conexión GoHighLevel → Google Ads: `medicion/2026-12-07-plan-conexion-gohighlevel-google-ads.md`.

### 8 dic · Quick Laundry: el tope se queda hasta el viernes 11

- Sandy decidió dejar el tope de $16 en «Equipo para lavandería» hasta el viernes 11 y medir entonces.
- Primer día completo (lun 7): 188 impresiones (antes ~70), 30 clics (~16), 2 contactos en Google (~1), gasto $171 de $226. Los términos de búsqueda son los mismos de antes.
- La hoja trae Quick Laundry en 0 desde el vie 4, antes del tope. La página no manda avisos de Quick Laundry desde el 30 nov.
- El viernes se mide la semana del 7 al 11 contra el promedio de la marca, con hoja, página y Google. Si no hay leads en la hoja, se deshace con DESHACER = true en `campanas/salida/quick-laundry-tope-por-clic-equipo.js`.
- Preguntar a Eduardo si recibió WhatsApp que no anotó: Google registró 3 contactos de Quick Laundry el lun 7.

### 11 dic · Quick Laundry: medición del tope de $16 en «Equipo para lavandería»

| Por día | Antes (23 nov–6 dic, sin el 2 dic) | Con tope (7–10 dic) |
|---|---|---|
| Clics | 16.9 | **33.3** |
| Costo por clic | $16.48 | **$6.46** |
| Gasto | $279 | **$215** |
| Contactos de Google | 0.85 | **1.75** |

- Hoja de Quick Laundry: 0 del 4 al 7 dic; 3 el 8 dic (formulario, WhatsApp y llamada, los 3 emprendedores); 0 el 9 dic; el 10 dic los vendedores no anotaron.
- **Decisión: el tope se queda.** Dobla clics y contactos con menos gasto, y la hoja tuvo leads.
- Ojo con `campanas/salida/quick-laundry-mas-presupuesto-marcas-y-autoservicio.js`: suponía que «Equipo» dejaba dinero sin gastar, pero el 9 y el 10 dic ya gastó todo su presupuesto ($234 y $230). Correrlo tal cual sube el gasto de la cuenta unos $22 al día. No correrlo así.
- Costo por contacto de Google, 7–10 dic: Autoservicio $36 (7), Equipo $123 (7), Search Marcas $191 (1). Autoservicio es lo más barato y pierde por presupuesto.
