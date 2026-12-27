# SEO: el método y la rutina

Qué se replicó del sitio de Sandra Rodríguez (27-dic-2026) y qué hay que hacer para que funcione. El código pone las páginas; el resultado depende de la rutina de abajo. **Hoy el sitio no puede posicionar:** vive en `pages.dev`, marcado para que los buscadores no lo indexen, hasta que la firma entregue el dominio.

## Qué hace ese sitio y qué quedó aquí

| Lo que hace | Aquí |
|---|---|
| Una página por búsqueda, con título con ciudad | Las seis áreas llevan en la pestaña «Abogados … en Bogotá y Neiva» |
| Página larga con plantilla fija y preguntas frecuentes | Cada área: asuntos, a quién acompaña, quién la lleva y cuatro preguntas |
| Páginas por problema, dichas como las dice la gente, que llevan al servicio | `/situaciones` y catorce páginas |
| Página de precios y guías de «¿cuánto cuesta…?» | Las membresías ya muestran su precio. Guías de costo: **no se hicieron, lo decide la firma** |
| Ficha del negocio con dirección y horario | Ficha de firma legal con las sedes de Bogotá y Neiva y el horario (`src/data/firma.ts`). Sin mapa ni coordenadas |
| Blog con artículos que responden una pregunta | `/blog`, con cola de artículos y uno nuevo cada dos semanas (`blog/LEEME.md`) |
| Medición con permiso del visitante | Analytics, Tag Manager, Ads y Meta listos y apagados: se encienden con una variable (`docs/MEDICION.md`) |
| Redirecciones 301 del sitio anterior | `public/_redirects`, con las cinco direcciones que cambian |

Además, las áreas y las situaciones llevan datos estructurados de preguntas frecuentes y migas.

## Antes de conectar el dominio
1. **Revisión de un socio:** `docs/REVISION-LEGAL.md`.
2. Poner el dominio en `src/lib/seo.ts` (`SITE`) y volver a compilar.
3. Confirmar las direcciones, el horario y la razón social que ya están en el sitio (`docs/REVISION-LEGAL.md`).

## El día que se conecte
1. Que el sitio responda en **una sola dirección** (con o sin `www`) y la otra redirija con 301.
2. Crear la propiedad de dominio en Google Search Console y **enviar `sitemap.xml`**.
3. Pedir la indexación de la portada, de `/areas` y de las seis áreas.
4. Completar las fichas de Google Business Profile de Bogotá y Neiva con el mismo nombre, dirección y teléfono del sitio.

## Cada cuatro a seis semanas
En Search Console, rendimiento de los últimos tres meses:
1. **Páginas con muchas impresiones y pocos clics:** reescribir el título y la descripción.
2. **Consultas en posición 8 a 20:** reforzar esa página con contenido y enlaces internos.
3. **Consultas que aparecen y no tienen página propia:** escribir una situación nueva en `src/data/situaciones.ts`.
4. **Páginas no indexadas:** revisar el motivo. Si es un 404, agregar la redirección en `public/_redirects`.

## Reglas
- Nunca se cambia una dirección sin dejar su redirección 301.
- No se publican cifras, plazos ni resultados sin que un socio lo apruebe.
- Los textos van sin guiones y de usted, como el resto del sitio.

## Títulos y descripciones

- **Título:** como máximo 60 caracteres con la marca incluida. `conMarca()` (en `src/lib/seo.ts`) añade «· Bonilla González Abogados»; si no cabe, «· Bonilla González»; si tampoco, deja el título solo. Lo que se busca va siempre primero.
- **Descripción:** entre 110 y 160 caracteres. Más corta desaprovecha el espacio; más larga, el buscador la corta.
