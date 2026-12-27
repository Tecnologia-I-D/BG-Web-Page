# DESIGN.md · Bonilla González Abogados (web)

> Versión 0.2 · BORRADOR del 26-dic-2026 · Axenor Corporations. Reemplaza la 0.1 (retícula editorial con listas), que Tomás descartó.
> Fuente de marca: `../marca/brand-bonilla-gonzalez.md` y el manual en PDF. Si algo choca, manda la marca, salvo lo que Tomás decidió para la web y está escrito aquí.

**Decisiones de Tomás (26-dic-2026):** todo en tarjetas, nada de listas largas · varias páginas, cada cosa en la suya · el mismo armazón técnico de la web de Axenor · animaciones de derecho con recursos generados en Gemini · membresías con BG Corporativo a la izquierda, BG Familiar destacada al centro y BG Personal a la derecha.

## 1. Esencia
- Sitio de una firma de abogados con presencia en Bogotá y Neiva y atención en toda Colombia: seis áreas de práctica y tres membresías mensuales.
- Para personas, familias y empresas que quieren consultar antes de decidir, y colombianos en el exterior.
- En cinco segundos: firma seria, se ve a los socios y se sabe cómo escribirles. Acción principal: «Cuéntenos su caso».
- Sobria, firme, cercana; lujo con oficio. No debe parecer plantilla hecha con IA, ni ostentosa, ni improvisada.

## 2. Voz y copy
- Trato de **usted**, frases cortas, un asunto por bloque. Sin superlativos, sin promesas de resultado, sin frases en inglés, sin emojis, sin testimonios sin autor.
- Propio: «Cuéntenos su caso», «atención directa de los socios», «consulta preventiva», «gestión documental», «unidades jurídicas».
- Ejemplos: «Seis áreas del derecho. Elija la suya.» · «Una membresía para consultar antes de decidir.»
- Los textos marcados BORRADOR en `src/data/` los revisa un socio (artículo 31 de la Ley 1123 de 2007). Datos que no existen no se inventan.

## 3. Color (tokens en `src/index.css`)
| Token | HEX | Función |
|---|---|---|
| `noche` | `#0B1D2E` | Fondo oscuro, tarjetas, texto |
| `noche-soft` | `#1B2C3B` | Tarjetas sobre noche |
| `papel` | `#F5F2EA` | Fondo claro, texto sobre noche (mínimo /70) |
| `arena` | `#ECE6D8` | Fondo claro alterno (papel con una punta de dorado) |
| `dorado` | `#C2A063` | Acento: rellenos, filetes, iconos, grabados; texto solo sobre noche |
| `bronce` | `#7A5C22` | El mismo acento como texto sobre papel o arena |
Contraste: noche/papel 15,3 · dorado/noche 6,9 · bronce/papel 5,6 · noche sobre dorado 6,9. Dorado sobre papel (2,2) nunca como texto. Sin quinto color: los errores se dicen con texto, signo y borde noche.

## 4. Tipografía
- Títulos y cifras: **Source Serif 4** 600. Texto: **Hanken Grotesk** 400 y 700. Archivos propios en `src/assets/fonts` (licencia OFL). Sin itálicas.
- Titular de portada 52 a 84 px; título de sección 30 a 42 px; título de página 36 a 60 px; cuerpo 16 a 18 px; etiquetas 12 px en mayúsculas con tracking 0,25 a 0,3em.
- El énfasis del titular va en dorado (sobre noche) o bronce (sobre claro).

## 5. Espaciado y superficies
- Contenedor `max-w-6xl` con `px-6`; secciones `py-24` (bandas oscuras `py-28`); rejillas de 2 y 3 columnas con `gap-7`.
- Tarjetas `rounded-2xl`; fotos y fichas grandes `rounded-3xl`; botones y cajas de icono `rounded-lg` / `rounded-xl`; pastillas `rounded-full`.
- Sombras suaves en tarjetas y más marcadas en lo que flota (sello, plan destacado, botón de WhatsApp). Anillo dorado fino en lo destacado.
- Alternancia de fondos: noche → arena → noche → papel → arena → papel → noche.

## 6. Imagen y medios
- **Fotos:** solo las reales de la firma (hoy, las de su página; los originales se piden después). Retratos en blanco y negro; sin filtros ni retoques.
- **Grabados (IA):** diez ilustraciones al estilo de grabado en cobre, generadas en Gemini Web (sin API) el 26-dic-2026: balanza, mazo, tribunal, contrato, árbol, llave, pluma, brújula, libros y columna. Lámina original en `raw-assets/grabados-ia.png`; `scripts/grabados.py` la convierte en máscaras `public/grabados/<id>.webp` y el color lo pone el texto (`text-dorado`…).
- **Biblia de estilo** (literal, para generar más): *antique copperplate engraving of <objeto>. Fine crosshatching and stippling, pure black ink on a pure white background, one single isolated object centered with generous empty margin around it, no text, no letters, no frame, no border, no ground shadow, no other elements. High contrast line art in the style of a 19th-century engraved illustration. Square 1:1 image.*
- Una imagen de IA nunca representa al equipo, a un cliente ni a la oficina. No se usan fotos de banco, el personaje del zorro ni dorado metálico.

## 7. Motion
- Ambición: **expresivo y sobrio**. Lo que se mueve son los grabados y las tarjetas; el texto y las fotos, no.
- Grabados (`components/ui/Grabado.tsx`): cada objeto tiene su gesto: la balanza oscila sobre el fiel (dos capas de la misma imagen), el mazo golpea, la llave gira, la brújula busca el norte, la pluma escribe, el árbol se mece y el resto flota. En las tarjetas de área el gesto corre al pasar el cursor; en cabeceras, siempre. Entrada «a tinta» (se descubre de abajo hacia arriba) al entrar en pantalla.
- Tarjetas: entrada escalonada por scroll (`useReveal`). Al pasar el cursor se levantan, se enciende el borde dorado y una luz dorada sigue al puntero (`.tarjeta-viva` y `.luz` en `index.css`); las de área además se inclinan en 3D. Las del equipo «se encienden»: la foto pasa de blanco y negro a color con un acercamiento leve (el efecto de la página de equipo de Luxury Smile) y un clic en cualquier parte las voltea para leer el perfil.
- Sin rayas ni guiones como adorno junto a los textos.
- `prefers-reduced-motion`: sin animaciones de grabados, sin inclinación y sin transiciones de entrada.

## 8. Gramática de página
- **`index-catalog` hecho con tarjetas**: la portada y los índices son rejillas de tarjetas que llevan a la página de cada cosa. Sin preset.
- **Mapa:** `/` · `/areas` · `/areas/<área>` (6) · `/membresias` · `/membresias/<plan>` (3) · `/situaciones` · `/situaciones/<situación>` (6) · `/firma` · `/equipo` · `/contacto` · `/blog` y `/blog/<slug>` (cuando hay artículos publicados; blog/LEEME.md) · `/politica-de-datos` · 404. La política de datos y de cookies ya está (borrador para revisión de la firma), con aviso de cookies y Centro de privacidad en el pie; la medición está apagada hasta que el visitante la acepta (docs/MEDICION.md). Las páginas legales entran cuando la firma entregue los textos.
- **Portada:** la foto de los dos socios de fondo, a todo el ancho, con un acercamiento muy lento, el lema abajo a la izquierda y la acción a la derecha (en celular, foto arriba y texto debajo). Sin sello, sin tarjeta flotante y sin franja de datos: Tomás los retiró el 26-dic → áreas (6 tarjetas) → membresías → la firma y cómo trabaja → equipo → clientes → llamado.
- **Momento firma:** el grabado animado de cada área (en su tarjeta y en la cabecera de su página).
- **Enlaces de texto: sin flechas.** Tomás las retiró el 27-dic. El enlace lleva el «trazo»: el filete de la marca bajo el texto, corto en reposo y completo al pasar el cursor por el enlace o por su tarjeta (`.trazo` en `src/index.css`; `.trazo.centro` si el enlace va centrado). Una tarjeta que es toda enlace y no lleva texto de acción usa el filete dorado arriba, que se alarga al pasar el cursor. Las píldoras y los botones no llevan icono de dirección.
- **Membresías:** la central va en papel sobre la banda oscura, más alta, con anillo dorado, etiqueta «Cubre a tres personas» y el único botón relleno. Sin «la más elegida» ni frases de venta mientras la firma no tenga el dato y un socio lo apruebe.
- **Exenciones escritas al checklist anti-slop (pedido expreso del cliente):** AS-06 (filas de tarjetas), AS-09 y AS-10 (varios niveles de sombra y de radio, según la sección 5), AS-08 para el velo oscuro del hero y de las tarjetas del equipo y para la luz dorada que sigue al cursor. AS-07: dorado y bronce cuentan como un solo acento. AS-18: iconos de Lucide con trazo 1,6 (2,2 en las marcas de verificación).

## 9. Refuse List del proyecto
Itálicas en títulos · flechas en enlaces, tarjetas y botones · frases en inglés · Cormorant Garamond e Inter · dorado como texto sobre claro o con degradado · quinto color · listas largas donde caben tarjetas · contadores animados · ventanas emergentes y carruseles automáticos · promesas de resultado, superlativos y testimonios sin autor · datos inventados.

## 10. Accesibilidad
Contraste mínimo 4,5:1 · foco visible (anillo bronce con halo papel) · objetivos táctiles de 44 px · un `h1` por página · enlace «Saltar al contenido» · `lang="es-CO"` · formulario con etiquetas visibles y error con texto · las dos caras de las tarjetas del equipo están en el DOM · grabados con `aria-hidden`.
