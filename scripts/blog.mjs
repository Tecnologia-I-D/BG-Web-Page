/**
 * Blog: revisa los artículos y publica el siguiente de la cola.
 *
 *   node scripts/blog.mjs revisar            revisa la cola y lo publicado; no cambia nada
 *   node scripts/blog.mjs cola               lista lo que falta por publicar, en orden
 *   node scripts/blog.mjs publicar           pasa el primero de la cola a publicados, con la fecha de hoy
 *   node scripts/blog.mjs publicar --fecha 2027-01-12
 *
 * No escribe ni corrige contenido: solo mueve un archivo y le pone la fecha.
 * Si un artículo no pasa la revisión, no se publica. Sin dependencias.
 * Sale con 0 si todo va bien, 1 si hay errores y 3 si la cola está vacía.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const COLA = join(raiz, 'blog', 'cola');
const PUBLICADOS = join(raiz, 'blog', 'publicados');

/** Reglas del sitio. */
const REGLAS = {
  palabras: [900, 1500],
  preguntas: [4, 6],
  secciones: 3,
  metaTitle: 60,
  descripcion: [110, 160],
  // La firma escribe sin rayas ni guiones de inciso, y sin flechas.
  prohibido: [/[—–]/, /\s-\s/, /[→←➜➔]/],
};

const MARCAS = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
const plano = (t) => t.replace(MARCAS, (_, etiqueta, _h, negrita) => etiqueta ?? plano(negrita ?? ''));
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;

const leer = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.json'))
        .sort()
        .map((archivo) => {
          try {
            return { archivo, dato: JSON.parse(readFileSync(join(dir, archivo), 'utf8')) };
          } catch (e) {
            return { archivo, dato: null, error: `no es JSON válido (${e.message})` };
          }
        })
    : [];

/** Slugs de las áreas (src/data/areas.ts), para comprobar el campo `area`. */
const AREAS = [...readFileSync(join(raiz, 'src', 'data', 'areas.ts'), 'utf8').matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1]);

function textos(a) {
  const deBloque = (b) => (typeof b === 'string' ? [b] : b.lista ? b.lista : b.tabla ? [b.tabla.titulo, ...b.tabla.columnas, ...b.tabla.filas.flat()] : []);
  return [a.lead, ...a.secciones.flatMap((s) => [s.titulo, ...s.bloques.flatMap(deBloque)]), ...a.preguntas.flatMap((p) => [p.pregunta, p.respuesta])];
}

function revisar(a, { publicado }) {
  const errores = [];
  const texto = (campo) => typeof a[campo] === 'string' && a[campo].trim().length > 0;
  for (const campo of ['slug', 'titulo', 'metaTitle', 'descripcion', 'resumen', 'etiqueta', 'lead']) {
    if (!texto(campo)) errores.push(`falta «${campo}»`);
  }
  if (!Array.isArray(a.secciones) || !Array.isArray(a.preguntas)) return [...errores, 'faltan «secciones» o «preguntas»'];
  if (errores.length) return errores;

  if (!KEBAB.test(a.slug)) errores.push(`slug no válido: ${a.slug}`);
  // «area» vacía = artículo general, sin la tarjeta del área.
  if (a.area && !AREAS.includes(a.area)) errores.push(`área desconocida: ${a.area} (válidas: ${AREAS.join(', ')})`);
  if (a.metaTitle.length > REGLAS.metaTitle) errores.push(`metaTitle de ${a.metaTitle.length} caracteres (máximo ${REGLAS.metaTitle})`);
  const [dMin, dMax] = REGLAS.descripcion;
  if (a.descripcion.length < dMin || a.descripcion.length > dMax) errores.push(`descripción de ${a.descripcion.length} caracteres (entre ${dMin} y ${dMax})`);
  if (a.secciones.length < REGLAS.secciones) errores.push(`solo ${a.secciones.length} secciones (mínimo ${REGLAS.secciones})`);
  const ids = new Set();
  for (const s of a.secciones) {
    if (!s || !KEBAB.test(s.id ?? '') || !s.titulo || !Array.isArray(s.bloques) || s.bloques.length === 0) {
      errores.push(`sección mal formada: ${JSON.stringify(s?.id ?? s?.titulo ?? s)}`);
      continue;
    }
    if (ids.has(s.id) || s.id === 'preguntas' || s.id === 'indice') errores.push(`id de sección repetido o reservado: ${s.id}`);
    ids.add(s.id);
    for (const b of s.bloques) {
      const ok = typeof b === 'string' || Array.isArray(b?.lista) || (b?.tabla && Array.isArray(b.tabla.columnas) && Array.isArray(b.tabla.filas) && b.tabla.titulo);
      if (!ok) errores.push(`bloque mal formado en «${s.id}»`);
    }
  }
  const [pMin, pMax] = REGLAS.preguntas;
  if (a.preguntas.length < pMin || a.preguntas.length > pMax) errores.push(`${a.preguntas.length} preguntas (entre ${pMin} y ${pMax})`);
  for (const p of a.preguntas) {
    if (!p?.pregunta || !p?.respuesta) errores.push('pregunta sin texto o sin respuesta');
    else if (MARCAS.test(p.respuesta) || MARCAS.test(p.pregunta)) errores.push(`las preguntas van en texto simple, sin enlaces ni negritas: «${p.pregunta}»`);
    MARCAS.lastIndex = 0;
  }
  if (errores.length) return errores;

  const todo = textos(a);
  const palabras = todo.reduce((n, t) => n + plano(t).split(/\s+/).filter(Boolean).length, 0);
  const [wMin, wMax] = REGLAS.palabras;
  if (palabras < wMin || palabras > wMax) errores.push(`${palabras} palabras (entre ${wMin} y ${wMax})`);
  for (const t of [a.titulo, a.metaTitle, a.descripcion, a.resumen, ...todo]) {
    const mal = REGLAS.prohibido.find((r) => r.test(plano(t)));
    if (mal) errores.push(`guion de inciso o flecha en: «${plano(t).slice(0, 70)}…»`);
  }
  // Enlaces internos: a rutas del sitio. Con dist/ presente se comprueba que la página existe.
  for (const t of todo) {
    for (const m of t.matchAll(MARCAS)) {
      const href = m[2];
      if (!href || !href.startsWith('/')) continue;
      const ruta = href.split('#')[0];
      if (existsSync(join(raiz, 'dist')) && !existsSync(join(raiz, 'dist', ruta === '/' ? 'index.html' : `${ruta.slice(1)}.html`))) {
        // Un artículo de la cola puede enlazar a otro que aún no se publica: eso sí es un error.
        errores.push(`enlace a una página que no existe en dist/: ${href}`);
      }
    }
  }
  if (publicado) {
    if (!FECHA.test(a.fecha ?? '') || !FECHA.test(a.actualizado ?? '')) errores.push('publicado sin «fecha» o «actualizado» (AAAA-MM-DD)');
  }
  return errores;
}

function revisarTodo() {
  const cola = leer(COLA);
  const publicados = leer(PUBLICADOS);
  const problemas = [];
  const slugs = new Map();
  for (const [grupo, lista] of [['publicados', publicados], ['cola', cola]]) {
    for (const { archivo, dato, error } of lista) {
      const donde = `${grupo}/${archivo}`;
      if (error) {
        problemas.push(`${donde}: ${error}`);
        continue;
      }
      for (const e of revisar(dato, { publicado: grupo === 'publicados' })) problemas.push(`${donde}: ${e}`);
      if (slugs.has(dato.slug)) problemas.push(`${donde}: el slug «${dato.slug}» ya está en ${slugs.get(dato.slug)}`);
      else slugs.set(dato.slug, donde);
      if (grupo === 'publicados' && archivo !== `${dato.slug}.json`) problemas.push(`${donde}: el archivo debe llamarse ${dato.slug}.json`);
      if (grupo === 'cola' && !/^\d{2,3}-/.test(archivo)) problemas.push(`${donde}: el archivo debe empezar por su turno (01-, 02-…)`);
    }
  }
  return { cola, publicados, problemas };
}

/** Hoy en Bogotá, AAAA-MM-DD. */
const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());

const [, , orden = 'revisar', ...args] = process.argv;
const opcion = (nombre) => (args.includes(nombre) ? args[args.indexOf(nombre) + 1] : undefined);

if (orden === 'cola') {
  const cola = leer(COLA);
  for (const { archivo, dato } of cola) console.log(`${archivo}  ${dato?.titulo ?? '(no se pudo leer)'}`);
  console.log(`\n${cola.length} en la cola, ${leer(PUBLICADOS).length} publicados.`);
} else if (orden === 'revisar') {
  const { cola, publicados, problemas } = revisarTodo();
  for (const p of problemas) console.error(`  ✗ ${p}`);
  console.log(`${publicados.length} publicados, ${cola.length} en la cola, ${problemas.length} problemas.`);
  process.exit(problemas.length ? 1 : 0);
} else if (orden === 'publicar') {
  const cola = leer(COLA);
  if (cola.length === 0) {
    console.log(JSON.stringify({ publicado: null, enCola: 0, aviso: 'La cola está vacía: no hay artículo para publicar.' }));
    process.exit(3);
  }
  const { archivo, dato, error } = cola[0];
  const fecha = opcion('--fecha') ?? hoy();
  const errores = error ? [error] : revisar(dato, { publicado: false });
  if (!FECHA.test(fecha)) errores.push(`fecha no válida: ${fecha}`);
  if (dato && existsSync(join(PUBLICADOS, `${dato.slug}.json`))) errores.push(`ya hay un artículo publicado con el slug ${dato.slug}`);
  if (errores.length) {
    for (const e of errores) console.error(`  ✗ cola/${archivo}: ${e}`);
    process.exit(1);
  }
  mkdirSync(PUBLICADOS, { recursive: true });
  writeFileSync(join(PUBLICADOS, `${dato.slug}.json`), `${JSON.stringify({ ...dato, fecha, actualizado: fecha }, null, 2)}\n`);
  unlinkSync(join(COLA, archivo));
  console.log(JSON.stringify({ publicado: dato.slug, titulo: dato.titulo, ruta: `/blog/${dato.slug}`, fecha, enCola: cola.length - 1 }));
} else {
  console.error('Uso: node scripts/blog.mjs revisar | cola | publicar [--fecha AAAA-MM-DD]');
  process.exit(1);
}
