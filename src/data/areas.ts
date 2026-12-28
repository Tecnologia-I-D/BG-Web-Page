import type { GrabadoId } from '../components/ui/Grabado';

export interface Area {
  slug: string;
  nombre: string;
  /** Una línea: qué cubre. Texto de la firma. */
  resumen: string;
  /** BORRADOR de Axenor a partir del resumen y los asuntos: lo revisa un socio. */
  intro: string;
  asuntos: string[];
  grabado: GrabadoId;
  /** slug de quien lleva el área (ver equipo.ts); null mientras la firma no lo confirme. */
  lidera: string | null;
}

export const AREAS: Area[] = [
  {
    slug: 'penal',
    nombre: 'Penal',
    resumen: 'Defensa técnica y representación de víctimas.',
    intro:
      'Lo acompañamos desde la denuncia o la primera citación hasta la ejecución de la pena, sea usted quien se defiende o quien reclama como víctima.',
    asuntos: [
      'Denuncias y querellas',
      'Conciliaciones y diligencias',
      'Audiencias y juicio oral',
      'Medidas de aseguramiento',
      'Recursos y ejecución de penas',
    ],
    grabado: 'mazo',
    lidera: 'kevin-bonilla',
  },
  {
    slug: 'administrativo-y-contratacion-estatal',
    nombre: 'Administrativo y contratación estatal',
    resumen: 'Relaciones con el Estado y controversias.',
    intro:
      'Asesoramos a personas y empresas en sus relaciones con el Estado: desde una licitación hasta la demanda por un daño o contra un acto administrativo.',
    asuntos: [
      'Licitaciones y selección pública',
      'Ejecución y liquidación contractual',
      'Controversias contractuales',
      'Reparación directa',
      'Nulidad y restablecimiento',
      'Procedimientos sancionatorios',
    ],
    grabado: 'tribunal',
    lidera: 'kevin-bonilla',
  },
  {
    slug: 'comercial',
    nombre: 'Comercial',
    resumen: 'Decisiones de empresa, negocios y conflictos comerciales.',
    intro:
      'Acompañamos a empresarios y sociedades cuando constituyen, negocian, cobran o resuelven sus diferencias.',
    asuntos: [
      'Constitución de sociedades',
      'Acuerdos de accionistas',
      'Contratos comerciales',
      'Cobro de cartera y títulos valores',
      'Conflictos entre socios',
      'Protección al consumidor',
    ],
    grabado: 'contrato',
    lidera: 'kevin-bonilla',
  },
  {
    slug: 'familia',
    nombre: 'Familia',
    resumen: 'Decisiones familiares y patrimoniales.',
    intro:
      'Atendemos con reserva los asuntos que tocan a su familia y a su patrimonio, y le explicamos cada paso.',
    asuntos: [
      'Alimentos, custodia y visitas',
      'Divorcios y separación',
      'Unión marital de hecho',
      'Liquidación de sociedades conyugales',
      'Sucesiones',
      'Adjudicación de apoyos',
    ],
    grabado: 'arbol',
    lidera: 'faridy-jimenez',
  },
  {
    slug: 'laboral-y-seguridad-social',
    nombre: 'Laboral y seguridad social',
    resumen: 'Trabajadores y empleadores.',
    intro:
      'Asesoramos a trabajadores y empleadores para prevenir conflictos y reclamar los derechos que nacen del trabajo.',
    asuntos: [
      'Contratos de trabajo',
      'Despidos e indemnizaciones',
      'Salarios y prestaciones',
      'Pensiones y seguridad social',
      'Acoso y procesos disciplinarios',
      'Litigios laborales',
    ],
    grabado: 'libros',
    lidera: 'martin-gonzalez',
  },
  {
    slug: 'civil',
    nombre: 'Civil',
    resumen: 'Patrimonio y conflictos entre particulares.',
    intro:
      'Lo asesoramos y lo representamos en contratos, deudas, arriendos y bienes, antes del conflicto y dentro del proceso.',
    asuntos: [
      'Contratos y obligaciones',
      'Responsabilidad civil',
      'Arrendamientos',
      'Cobro de obligaciones',
      'Propiedad y posesión',
      'Compraventas e inmuebles',
    ],
    grabado: 'llave',
    lidera: 'martin-gonzalez',
  },
];

export const findArea = (slug: string | undefined): Area | undefined =>
  AREAS.find((area) => area.slug === slug);
