# Revisión legal antes de conectar el dominio

**Para:** un socio de la firma. **De:** Axenor. **Fecha:** 27 de diciembre de 2026.

Al sitio se le agregó contenido para que lo encuentren en los buscadores. Todo es **borrador de Axenor** e **información jurídica general**: se redactó sin cifras, plazos ni honorarios, justamente para que la firma decida qué se afirma. Nada de esto debe quedar publicado en el dominio de la firma sin esta revisión.

## Qué revisar

| # | Qué | Dónde está | Cuánto es |
|---|---|---|---|
| 1 | Preguntas frecuentes de cada área | `src/data/areasSeo.ts`, campo `preguntas` | 24 preguntas (4 por área) |
| 2 | «Esta área es para usted si…» | `src/data/areasSeo.ts`, campo `paraQuien` | 18 frases (3 por área) |
| 3 | Páginas de situaciones: qué hacer, qué evitar y preguntas | `src/data/situaciones.ts` | 6 páginas |
| 4 | Aviso que acompaña las preguntas | `src/data/areasSeo.ts`, `AVISO_LEGAL` | 1 frase |
| 5 | Títulos de pestaña con la búsqueda y las ciudades | `src/data/areasSeo.ts` (`busqueda`) y `src/lib/seo.ts` | 6 áreas y 4 páginas fijas |

## Qué mirar en cada punto
- **Exactitud:** que cada afirmación sea correcta en derecho colombiano y esté al día.
- **Alcance:** que la firma sí atienda lo que la página dice que atiende.
- **Publicidad profesional:** que el tono y lo que se promete se ajusten a las normas de la profesión. No se ofrece ningún resultado.
- **Ciudades:** los títulos dicen «en Bogotá y Neiva». Confirmar que así quieren presentarse.

## Cambios que conviene conocer
- El título de la pestaña de la portada pasa de «Bonilla González Abogados · Lealtad y contundencia» a «Abogados en Bogotá y Neiva · Bonilla González Abogados». El lema sigue en la portada; en la pestaña va primero lo que la gente escribe en el buscador.
- En la pregunta «¿La firma asesora a empleadores?» se afirma que en cada caso se atiende a una sola de las partes. Confirmar.
- Para `sucesiones` se enlazan dos áreas (Familia y Civil), y para las deudas, Civil y Comercial. Confirmar.

## Cómo corregir
Cada texto es una línea en los archivos indicados. Se cambia el texto y se vuelve a compilar; no hay que tocar las páginas. Para quitar una pregunta o una situación completa, se borra su bloque.

## Política de datos, cookies y ficha de negocio (27-dic-2026)

Se agregaron la política de tratamiento de datos, el aviso de cookies, el Centro de privacidad y los datos de las sedes. La base es la política del sitio de Axenor, ajustada a una firma de abogados.

| # | Qué | Dónde está | Qué confirmar |
|---|---|---|---|
| 6 | Política de tratamiento de datos y de cookies | `src/data/legal.ts`, página `/politica-de-datos` | Todo el texto. Cubre Ley 1581 y Decreto 1377, GDPR y CCPA |
| 7 | Razón social | `src/data/firma.ts`, `LEGAL_FIRMA.razonSocial` | Está como «Bonilla Gonzalez Abogados S.A.S», sin tilde, tal como se informó. Cotejar con el certificado de Cámara de Comercio |
| 8 | NIT | `LEGAL_FIRMA.nit` | Se informó que no hay. La política no lo menciona; al tenerlo, se escribe ahí y sale solo |
| 9 | Dirección de Bogotá | `SEDES` | «Cra. 30 # 63F-17». Confirmada por Tomás el 27-dic-2026 |
| 10 | Dirección de Neiva y horario | `SEDES` y `LEGAL_FIRMA.horario` | «Calle 5 # 9-22» y lunes a viernes de 8:00 a. m. a 5:00 p. m. |
| 11 | Correo para solicitudes de datos | `LEGAL_FIRMA.correoDatos` | Hoy es el correo general de la firma |
| 12 | Quién atiende las solicitudes | Sección 8 de la política | Dice «la firma, por medio de sus socios». Si hay una persona encargada, nombrarla |
| 13 | Plazos de conservación | Sección 6 de la política | Están en términos generales. Ajustar si la firma tiene tiempos definidos |

Las direcciones y el horario salen en Contacto, en La firma, en el pie y en los datos estructurados que leen los buscadores (ficha de negocio). No se incluyeron coordenadas: nadie las informó.

## Blog (27-dic-2026)

El sitio tiene un blog en `/blog`. Los artículos son archivos de `blog/publicados/` y `blog/cola/` (blog/LEEME.md). **Cada artículo es un borrador de Axenor** y conviene que un socio lo lea antes de aceptar la solicitud de cambios que lo publica.

| # | Qué | Dónde está | Qué confirmar |
|---|---|---|---|
| 14 | «Primera consulta con un abogado: qué llevar y qué preguntar» | `blog/publicados/` | Todo el texto. Afirma el deber de secreto profesional, que el poder se puede revocar y las formas usuales de pactar honorarios. No trae cifras ni términos |

## Cookies y medición (27-dic-2026)

Por indicación de Tomás (Axenor) del 27-dic-2026, la medición sigue esta regla, que conviene que un socio conozca: en Europa nada se carga sin un sí expreso. En el resto del mundo, el aviso informa y, si la persona sigue navegando, se entiende que autoriza las cookies de medición (conducta inequívoca, Decreto 1377 de 2013, art. 7). La publicidad siempre exige el botón. La política lo explica en las secciones 2, 3 y 4. El detalle técnico está en `docs/MEDICION.md`.

## Áreas ampliadas (27-dic-2026)

Cada área pasó de unas 350 a unas 1.000 palabras y de cuatro a seis preguntas. El texto nuevo es información jurídica general, sin cifras ni términos concretos.

| # | Qué | Dónde está | Qué confirmar |
|---|---|---|---|
| 15 | Panorama, temas de fondo, documentos y errores frecuentes de las seis áreas | `src/data/areasFondo.ts` | Todo el texto. En especial: etapas del proceso penal, conciliación previa ante la Procuraduría, protección laboral reforzada, sociedad conyugal y capitulaciones, y sucesión ante notaría |
| 16 | Dos preguntas nuevas por área | `src/data/areasSeo.ts` (las dos últimas de cada área) | Preacuerdos y principio de oportunidad, silencio de la administración y tutela, adjudicación de apoyos, contrato realidad, acoso laboral, restitución de inmueble y prescripción |
| 17 | Ocho situaciones nuevas: custodia y alimentos, arrendamientos, pensión negada, crear empresa, víctima de un delito, compraventa de inmueble, contratación estatal y daños | `src/data/situaciones.ts` (las ocho últimas) | Todo el texto: pasos, qué evitar y tres preguntas por situación |

## Artículos en la cola del blog

Cada artículo es un borrador de Axenor. Conviene que un socio lo lea antes de aceptar la solicitud de cambios que lo publica. El plan completo está en `blog/PLAN.md`.

| # | Artículo | Qué confirmar en especial |
|---|---|---|
| 18 | 01 · Liquidación laboral | Conceptos de la liquidación, base salarial, sanción por mora y efecto de firmar el recibido |
| 19 | 02 · Divorcio de mutuo acuerdo o ante juez | Trámite notarial con defensor de familia y la causal de la sola voluntad (Ley 2442 de 2024) |
| 20 | 03 · Promesa de compraventa | Requisitos de validez, arras de retracto y confirmatorias, gastos de la escritura |
| 21 | 04 · Audiencia de imputación | Efectos de la imputación, aceptación de cargos y qué pasa si la persona no asiste |
| 22 | 05 · SAS: constitución y estatutos | Contenido mínimo del documento (Ley 1258 de 2008, art. 5), cuándo se exige escritura y límites de la responsabilidad |
| 23 | 06 · Derecho de petición | Términos de 15, 10 y 30 días hábiles (Ley 1755 de 2015, art. 14), peticiones ante particulares y recurso de insistencia |
| 24 | 07 · Despido sin justa causa | Indemnización según el contrato, estabilidad laboral reforzada y despido indirecto. Confirmar frente a la reforma laboral de 2025 |
| 25 | 08 · Cuota de alimentos | Dónde se concilia, tope legal, presunción del salario mínimo, registro de deudores morosos e inasistencia alimentaria |
| 26 | 09 · Proceso ejecutivo | Títulos ejecutivos, embargos previos a la notificación, bienes inembargables y prescripción |
| 27 | 10 · Estafa | Elementos del delito, querella en menor cuantía y su término, conciliación previa |

## Equipo: Faridy Jiménez (28-dic-2026)

| # | Qué | Qué confirmar |
|---|---|---|
| 28 | Perfil de Faridy Jiménez en el equipo y como líder del área de Familia | El texto es el que la firma publicó en su Instagram. Confirmar el nombre completo, el cargo («Líder del área de Familia») y los títulos |
| 29 | Sus dos retratos | Son fotos reales, con el fondo suavizado. Ella debe aprobarlas antes de dejarlas publicadas |
| 30 | Frases que decían que el caso lo llevan «los socios» | Ahora dicen «quien lidera el área» (portada, inicio, equipo y descripciones). Confirmar que así lo quiere decir la firma |
| 31 | Retrato nuevo de Kevin Bonilla en la tarjeta del equipo | Es una de las fotos que él envió el 27-dic. Confirmar que es la que quiere |

