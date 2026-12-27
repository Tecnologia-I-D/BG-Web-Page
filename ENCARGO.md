# Encargo · web de Bonilla González Abogados

Para el Claude que continúa el trabajo. Lo supervisa el Claude de la sesión principal de Tomás: él revisa, ajusta y decide; aquí se escribe y se ejecuta.

## Antes de tocar nada
1. Lea `DESIGN.md` (dirección de arte, manda sobre todo lo demás), `../marca/brand-bonilla-gonzalez.md` (marca), `../contenido/inventario.md` (los datos reales de la firma) y `../LEEME.md`.
2. Trabaje solo dentro de `web/`. No modifique `../marca`, `../contenido` ni `../referencia`.
3. Reglas que no se negocian:
   - No invente datos de la firma (direcciones, cifras, años, casos, clientes, testimonios). Lo que falte se deja pendiente y se anota.
   - Los textos marcados BORRADOR en `src/data/` no se «mejoran» con promesas ni superlativos: los aprueba un socio de la firma.
   - Paleta, tipografías, precios y el orden de las membresías (Corporativo, Familiar al centro, Personal) no se cambian.
   - Sin claves ni archivos `.env` reales. `RESEND_API_KEY` la carga Tomás en Cloudflare.
   - No despliegue, no haga `git push` y no llame a la API de Gemini. Si faltan imágenes, se piden; se generan en Gemini Web con la biblia de estilo de `DESIGN.md`, sección 6.
   - Lo legal (política de datos, aviso legal, `jurisdictions`, `eaaApplies`) lo decide la firma o Tomás: no se redacta ni se supone.

## Qué hay hecho (26-dic-2026)
- Mismo armazón de la web de Axenor (`D:\dev\axenor\webpage`, que sirve de referencia y no se toca): Vite 8, React 19, react-router 7, Tailwind 4, prerender propio y función de Cloudflare Pages para el formulario.
- 15 páginas: inicio, áreas, una por área (6), membresías, una por plan (3), la firma, equipo y contacto, más el 404.
- Contenido en `src/data/` (firma, áreas, membresías, equipo). Componentes en `src/components/ui/`. Páginas en `src/pages/`.
- Grabados animados: `src/components/ui/Grabado.tsx` y sus animaciones en `src/index.css`. Máscaras en `public/grabados/`; se regeneran con `python scripts/grabados.py`.
- Comprobado en Linux con Node 22: `npm run build` pasa (tipos, build, prerender de las 15 páginas y `sitemap.xml`) y las páginas cargan sin errores de consola ni desborde horizontal en 1.440 y 390 px.
- **No comprobado todavía:** instalación y build en Windows, el envío real del formulario, `npm run lint`, rendimiento, y la revisión visual fina página por página.

## Para arrancar (PowerShell, en `web/`)
```
npm install
npm run dev        # busca un puerto libre y muestra la dirección (o doble clic en iniciar.cmd)
npm run build      # debe terminar con «prerender: sitemap.xml con 15 URL»
npm run preview    # sirve dist/ en http://localhost:4180
```

## Cambios pedidos por Tomás después de ver la portada (26-dic, ya aplicados)
- Hero: la foto de los dos socios va de fondo a todo el ancho; se quitaron el sello de la balanza, la tarjeta flotante y la franja de datos. No los reponga.
- Sin rayas ni guiones decorativos junto a los textos.
- Tarjetas con vida: `.tarjeta-viva` (se levantan y se enciende el borde) y `.luz` (luz dorada que sigue al cursor) en `src/index.css`; úselas en cualquier tarjeta nueva.
- Tarjetas del equipo: foto en blanco y negro que pasa a color al pasar el cursor, como en `D:\dev\trodriten\luxury-smile-architects\src\pages\Team.tsx`; un clic en cualquier parte de la tarjeta la voltea.
- En el equipo de Tomás los puertos 5173 y 5180 dan `EACCES` (bloque reservado por Windows). Por eso `npm run dev` corre `scripts/dev.mjs`, que prueba varios puertos y arranca en el primero que abra. `npm run preview` puede fallar igual: use `npx vite preview --port <el que funcionó>`.
- Pendiente de la sesión principal (no lo haga aquí): retratos del equipo generados en Gemini Web, cada socio al frente y el logo de la firma en la pared de un despacho, como los de Axenor.

## SEO y compartir (26-dic, ya aplicado; réplica de lo que hace la web de Axenor)
- **Dirección del sitio:** una sola constante, `SITE` en `src/lib/seo.ts`. Hoy es `https://bonilla-gonzalez-web.pages.dev`. Cuando se conecte el dominio de la firma se cambia SOLO ahí: de ella salen las URL canónicas, las imágenes al compartir, el sitemap, `robots.txt`, `llms.txt` y los datos estructurados. Ese día también se quita el `X-Robots-Tag: noindex` de `public/_headers` y se añaden a `public/_redirects` las redirecciones 301 de las URL de la página anterior.
- **Imagen al compartir por página** (`og:image`, 1.200 x 630): `public/og/`. Se regeneran con `python scripts/og.py` (necesita Playwright) si cambian nombres, precios o grabados.
- **Datos estructurados** (`src/components/seo/Schema.tsx`): la firma y el sitio en todas las páginas, cada área como servicio, cada membresía como oferta con su precio, los socios como personas y las migas. Salen de `src/data/`, no se escriben a mano.
- **`robots.txt`** (plantilla en `public/`), **`sitemap.xml`** y **`llms.txt`** los escribe `scripts/prerender.mjs` en cada build.
- `public/og.jpg` ya no se usa: puede borrarse.

## Tareas, en orden
Deje el avance en `AVANCE.md` (qué hizo, qué comprobó y cómo, qué quedó pendiente) y las capturas en `docs/capturas/`. Después de cada bloque, `npm run build` debe seguir pasando.

1. **Arranque en Windows.** `npm install`, `npm run build`, `npm run lint`. Corrija lo que falle sin cambiar versiones mayores.
2. **Revisión visual página por página**, en escritorio (1.440 px) y celular (390 px), con capturas: `/`, `/areas`, las 6 áreas, `/membresias`, los 3 planes, `/firma`, `/equipo`, `/contacto` y una URL inexistente. Busque: textos cortados o montados, tarjetas de distinta altura en una misma fila, el sello de la balanza y la tarjeta flotante del hero en celular, la barra fija sobre las cabeceras, el botón de WhatsApp tapando contenido, espacios desiguales entre secciones.
3. **Animaciones de los grabados.** Compruebe cada gesto en su página: el punto de giro del mazo (extremo del mango), la unión de las dos capas de la balanza (medidas en `BALANZA`, dentro de `Grabado.tsx`), la llave, la brújula y la pluma. Con `prefers-reduced-motion` no debe moverse nada. Ajuste duraciones si alguna distrae: el movimiento acompaña, no compite con el texto.
4. **Interacción y accesibilidad.** Menú del celular, foco visible, navegación con teclado, volteo de las tarjetas del equipo con ratón, toque y teclado, estados de hover de todas las tarjetas, contraste.
5. **Formulario guiado, como el de Axenor.** OJO: el envío por correo está apagado por decisión de Tomás hasta tener acceso al dominio de la firma (`ENVIO_POR_CORREO = false` en `src/data/firma.ts`). Mientras tanto el formulario arma el mensaje y abre WhatsApp; el formulario guiado debe terminar igual, sin llamar a `/api/contacto`, y no pide correo, teléfono ni autorización. No lo encienda. Tomás quiere el formulario de contacto interactivo, igual al de «Aplicar» de la web de Axenor: lea `D:\dev\axenor\webpage\src\components\ui\ApplyWizard.tsx` y `src\pages\Apply.tsx` y rehaga `src/components/ui/ContactForm.tsx` con esa misma mecánica (pasos con tarjetas para elegir, barra de avance, volver atrás, resumen antes de enviar), sin i18n y con la marca de este sitio. Pasos propuestos: para quién es (usted, su familia, su empresa) → área o membresía (tarjetas con su grabado) → cuéntenos su caso → sus datos y autorización → enviar. Conserve los nombres de campo que espera `functions/api/contacto.ts` (`name`, `email`, `phone`, `topic`, `message`, `consent`, `website`) y el parámetro `?tema=` que preselecciona el tema. Después pruebe con `npx wrangler pages dev dist` y un `.dev.vars` local que crea Tomás. Sin clave debe mostrar el mensaje de error con el enlace a WhatsApp. Falta el enlace a la política de datos junto a la autorización: queda pendiente hasta que la firma entregue el texto; no publique sin eso.
6. **Rendimiento y SEO.** Precarga de la foto del hero y de las dos fuentes, pesos de imágenes, `Lighthouse` en celular; revise título y descripción de cada página, el JSON-LD de `index.html`, `robots.txt` y el 404.
7. **Pulido.** Pase el checklist anti-slop de web-studio con las exenciones de `DESIGN.md` (sección 8) y corrija lo que falle.
8. **web-sdlc.** Prepare `site-config.json`, encabezados de seguridad (`public/_headers`), calidad y el simulacro de despliegue. `jurisdictions` y `eaaApplies` los escribe Tomás. El despliegue real lo ejecuta Tomás.

## Pendiente de la firma (no bloquea las tareas 1 a 7)
Fotos y logo originales · textos legales · direcciones de las sedes · si aparece la abogada asociada y su foto · quién lleva el área de Familia · permiso de los clientes cuyos logos se muestran (`MOSTRAR_CLIENTES` en `src/data/firma.ts`) · remitente verificado para el formulario (`CONTACT_FROM_EMAIL` en `wrangler.toml`) · revisión de un socio de todos los textos y de la etiqueta «Cubre a tres personas».
