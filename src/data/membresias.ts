/** Membresías BG. Fuente: las láminas que la firma publica en Instagram (dic-2026). */
export interface Membresia {
  slug: string;
  nombre: string;
  para: string;
  /** Precio mensual tal como lo publica la firma. */
  precio: string;
  resumen: string;
  incluye: string[];
  utilPara: string[];
  /** El plan que la portada y /membresias destacan al centro. */
  destacada?: boolean;
  etiqueta?: string;
  unidades?: { unidades: number; servicio: string }[];
}

/** Orden de pantalla decidido con la firma: Corporativo, Familiar (centro) y Personal. */
export const MEMBRESIAS: Membresia[] = [
  {
    slug: 'bg-corporativo',
    nombre: 'BG Corporativo',
    para: 'Para su empresa',
    precio: '$599.900',
    resumen: 'Ocho unidades jurídicas al mes para usar según lo que su empresa necesite.',
    incluye: [
      '8 unidades jurídicas al mes, flexibles',
      'Diagnóstico inicial',
      'Sesión preventiva trimestral',
      'Atención prioritaria',
      '20 % de descuento en otros servicios',
    ],
    utilPara: ['Contratos y operación', 'Relaciones laborales', 'Cartera y reclamaciones', 'Autoridades y trámites'],
    unidades: [
      { unidades: 1, servicio: 'Consulta preventiva de 30 minutos' },
      { unidades: 1, servicio: 'Revisión documental de hasta 15 páginas' },
      { unidades: 2, servicio: 'Consulta de análisis de 60 minutos' },
      { unidades: 2, servicio: 'Documento sencillo' },
    ],
  },
  {
    slug: 'bg-familiar',
    nombre: 'BG Familiar',
    para: 'Para su hogar',
    precio: '$299.900',
    resumen: 'Para el titular y dos familiares, con consultas compartidas.',
    incluye: [
      'Titular y dos familiares',
      '4 consultas preventivas compartidas',
      '1 consulta de análisis de hasta 60 minutos',
      '2 gestiones documentales al mes',
      '15 % de descuento en otros servicios',
    ],
    utilPara: ['Familia', 'Vivienda', 'Sucesiones', 'Pensiones', 'Patrimonio y obligaciones'],
    destacada: true,
    etiqueta: 'Cubre a tres personas',
  },
  {
    slug: 'bg-personal',
    nombre: 'BG Personal',
    para: 'Para usted',
    precio: '$199.900',
    resumen: 'Consultas preventivas y una gestión documental cada mes.',
    incluye: [
      '2 consultas preventivas de hasta 30 minutos',
      '1 gestión documental al mes',
      '10 % de descuento en otros servicios',
    ],
    utilPara: ['Contratos', 'Arriendos', 'Multas', 'Cobros', 'Asuntos laborales', 'Citaciones'],
  },
];

/** Qué es cada cosa que nombran las membresías (definiciones de la firma). */
export const GLOSARIO_MEMBRESIAS = [
  { icono: 'consulta', titulo: 'Consulta preventiva', texto: 'Una conversación de hasta 30 minutos para resolver una duda antes de decidir o firmar.' },
  { icono: 'analisis', titulo: 'Consulta de análisis', texto: 'Hasta 60 minutos para estudiar un asunto con sus documentos.' },
  { icono: 'documento', titulo: 'Gestión documental', texto: 'La revisión jurídica de un documento de hasta 10 páginas, o la elaboración de uno sencillo: una petición, una reclamación o un requerimiento.' },
  { icono: 'descuento', titulo: 'Descuento en otros servicios', texto: 'Si necesita un servicio que la membresía no incluye, lo paga con descuento: 10 %, 15 % o 20 % según el plan.' },
] as const;

export const findMembresia = (slug: string | undefined): Membresia | undefined =>
  MEMBRESIAS.find((m) => m.slug === slug);
