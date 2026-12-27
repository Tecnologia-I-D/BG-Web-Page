# Blog: cómo funciona la cola

El blog publica **un artículo cada dos semanas**. Los artículos ya escritos esperan en `cola/` y no salen en el sitio. Publicar es pasar uno a `publicados/` con su fecha.

```
blog/
├── cola/         01-….json, 02-….json…  esperan turno, en ese orden
└── publicados/   <slug>.json            lo que ya está en el sitio
```

## Publicar el siguiente

```bash
npm run blog:publicar     # pasa el primero de la cola a publicados, con la fecha de hoy
npm run build             # comprueba que el sitio compila con el artículo nuevo
```

Después se sube el cambio. Cada quincena lo hace una tarea programada: publica el siguiente en una rama y abre una solicitud de cambios. **El artículo sale cuando una persona acepta esa solicitud.**

Otros comandos:

```bash
npm run blog:cola         # qué falta por publicar, en orden
npm run blog:revisar      # revisa la cola y lo publicado; no cambia nada
```

El programa no escribe ni corrige contenido. Si un artículo no pasa la revisión, no se publica y dice por qué.

## Cambiar el orden o retirar uno

- Para adelantar un artículo, cambie el número con que empieza su archivo en `cola/`.
- Para que no se publique, sáquelo de `cola/`.
- Para corregir uno ya publicado, edite su archivo en `publicados/` y cambie `actualizado`.

## Formato de un artículo

Un archivo JSON por artículo:

| Campo | Qué es |
|---|---|
| `slug` | La dirección: `/blog/<slug>`. Minúsculas y guiones, sin tildes |
| `titulo` | Título de la página |
| `metaTitle` | Título para el buscador, hasta 60 caracteres, sin el nombre de la firma |
| `descripcion` | Descripción para el buscador, entre 110 y 160 caracteres |
| `resumen` | Texto de la tarjeta en el índice |
| `etiqueta` | Tema, en dos o tres palabras |
| `area` | Área que atiende el tema (`penal`, `civil`, `familia`…). Vacía si es un artículo general |
| `lead` | Párrafo de entrada: responde la pregunta del título |
| `secciones` | Al menos tres. Cada una con `id`, `titulo` y `bloques` |
| `preguntas` | Entre 4 y 6, con `pregunta` y `respuesta` en texto simple |
| `fecha`, `actualizado` | Las pone el programa al publicar |

Un bloque es un párrafo (texto), `{ "lista": [...] }` o `{ "tabla": { "titulo", "columnas", "filas" } }`. En el texto se admiten `[enlaces](/ruta)` y `**negritas**`.

## Reglas de escritura

- Trato de usted. Sin rayas ni guiones de inciso y sin flechas.
- Entre 900 y 1.500 palabras.
- Es información general: no promete resultados ni reemplaza la consulta. El aviso sale solo, debajo de las preguntas.
- Cifras, términos y normas solo si están verificados. Todo artículo es un borrador hasta que lo revisa un socio (docs/REVISION-LEGAL.md).
- No se nombran clientes ni casos reales.
- Cada artículo enlaza al menos a una página del sitio: un área, una situación, las membresías o contacto.
