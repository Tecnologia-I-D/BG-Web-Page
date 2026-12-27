/**
 * llms.txt: resumen del sitio en texto plano para motores de IA (ChatGPT,
 * Claude, Perplexity…). Se escribe en el build desde los mismos datos del sitio.
 */
import { AREAS } from '../data/areas';
import { GLOSARIO_MEMBRESIAS, MEMBRESIAS } from '../data/membresias';
import { EQUIPO } from '../data/equipo';
import { FIRMA, PARA_QUIEN, PROCESO, RESPALDO } from '../data/firma';
import { SITE } from './seo';
import { areaPath, membresiaPath } from './routes';

export function llmsTxt(): string {
  const lineas = [
    `# ${FIRMA.nombre}`,
    '',
    `> Firma de abogados con presencia en Bogotá y Neiva (Colombia) y atención en todo el país. Seis áreas de práctica y tres membresías mensuales. Lema: «${FIRMA.lema}».`,
    '',
    `Sitio oficial: ${SITE}/`,
    `Versión completa de este resumen: ${SITE}/llms-full.txt`,
    '',
    '## Áreas de práctica',
    ...AREAS.map((area) => `- [${area.nombre}](${SITE}${areaPath(area.slug)}): ${area.resumen} Asuntos: ${area.asuntos.join('; ').toLowerCase()}.`),
    '',
    '## Membresías BG',
    'Valores mensuales publicados por la firma. No son niveles de protección: cada una responde a un destinatario distinto.',
    ...MEMBRESIAS.map((m) => `- [${m.nombre}](${SITE}${membresiaPath(m.slug)}): ${m.para.toLowerCase()}. ${m.precio} al mes. Incluye: ${m.incluye.join('; ').toLowerCase()}.`),
    '',
    '## Equipo',
    ...EQUIPO.map((abogado) => `- ${abogado.nombre}, ${abogado.cargo.toLowerCase()}. ${abogado.bio}`),
    '',
    '## Contacto',
    `- Teléfono y WhatsApp: ${FIRMA.telefono}`,
    `- Correo: ${FIRMA.correo}`,
    `- Instagram: ${FIRMA.instagram}`,
    `- Facebook: ${FIRMA.facebook}`,
    `- TikTok: ${FIRMA.tiktok}`,
    '',
    '## Páginas',
    `- [Inicio](${SITE}/)`,
    `- [Áreas de práctica](${SITE}/areas)`,
    `- [Membresías](${SITE}/membresias)`,
    `- [La firma](${SITE}/firma)`,
    `- [Equipo](${SITE}/equipo)`,
    `- [Contacto](${SITE}/contacto)`,
    '',
  ];
  return lineas.join('\n');
}

/**
 * llms-full.txt: todo el contenido del sitio en un solo texto, para que un motor
 * de IA pueda responder sobre la firma sin recorrer página por página.
 */
export function llmsFullTxt(): string {
  const nombreDe = (slug: string | null) => EQUIPO.find((abogado) => abogado.slug === slug)?.nombre;
  const lineas = [
    `# ${FIRMA.nombre}`,
    '',
    `> Firma de abogados con presencia en Bogotá y Neiva (Colombia) y atención en todo el país. Lema: «${FIRMA.lema}».`,
    '',
    `Sitio oficial: ${SITE}/`,
    '',
    '## La firma',
    ...RESPALDO.map((item) => `- ${item.titulo}: ${item.texto}`),
    '',
    '### A quién atiende',
    ...PARA_QUIEN.map((item) => `- ${item.titulo}: ${item.texto}`),
    '',
    '### Cómo trabaja',
    ...PROCESO.map((item) => `${Number(item.paso)}. ${item.titulo}: ${item.texto}`),
    '',
    '## Áreas de práctica',
    ...AREAS.flatMap((area) => {
      const lidera = nombreDe(area.lidera);
      return [
        '',
        `### ${area.nombre}`,
        `Página: ${SITE}${areaPath(area.slug)}`,
        `${area.resumen} ${area.intro}`,
        ...(lidera ? [`A cargo: ${lidera}.`] : []),
        'Asuntos que atiende:',
        ...area.asuntos.map((asunto) => `- ${asunto}`),
      ];
    }),
    '',
    '## Membresías BG',
    'Planes mensuales para consultar con un abogado antes de decidir. Los valores son los que publica la firma, en pesos colombianos. Cada membresía responde a un destinatario distinto.',
    ...MEMBRESIAS.flatMap((m) => [
      '',
      `### ${m.nombre}`,
      `Página: ${SITE}${membresiaPath(m.slug)}`,
      `${m.para}. ${m.precio} al mes. ${m.resumen}`,
      'Incluye:',
      ...m.incluye.map((item) => `- ${item}`),
      `Útil para: ${m.utilPara.join(', ').toLowerCase()}.`,
      ...(m.unidades
        ? ['Cómo se usan las unidades jurídicas:', ...m.unidades.map((u) => `- ${u.servicio}: ${u.unidades} ${u.unidades === 1 ? 'unidad' : 'unidades'}`)]
        : []),
    ]),
    '',
    '### Qué significa cada término',
    ...GLOSARIO_MEMBRESIAS.map((item) => `- ${item.titulo}: ${item.texto}`),
    '',
    '## Equipo',
    ...EQUIPO.map((abogado) => `- ${abogado.nombre}, ${abogado.cargo.toLowerCase()}. ${abogado.bio}`),
    '',
    '## Contacto',
    `- Teléfono y WhatsApp: ${FIRMA.telefono}`,
    `- Correo: ${FIRMA.correo}`,
    `- Ciudades: ${FIRMA.ciudades}, Colombia`,
    `- Formulario: ${SITE}/contacto`,
    `- Instagram: ${FIRMA.instagram}`,
    `- Facebook: ${FIRMA.facebook}`,
    `- TikTok: ${FIRMA.tiktok}`,
    '',
  ];
  return lineas.join('\n');
}
