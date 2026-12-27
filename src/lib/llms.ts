/**
 * llms.txt: resumen del sitio en texto plano para motores de IA (ChatGPT,
 * Claude, Perplexity…). Se escribe en el build desde los mismos datos del sitio.
 */
import { AREAS } from '../data/areas';
import { MEMBRESIAS } from '../data/membresias';
import { EQUIPO } from '../data/equipo';
import { FIRMA } from '../data/firma';
import { SITE } from './seo';
import { areaPath, membresiaPath } from './routes';

export function llmsTxt(): string {
  const lineas = [
    `# ${FIRMA.nombre}`,
    '',
    `> Firma de abogados con presencia en Bogotá y Neiva (Colombia) y atención en todo el país. Seis áreas de práctica y tres membresías mensuales. Lema: «${FIRMA.lema}».`,
    '',
    `Sitio oficial: ${SITE}/`,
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
