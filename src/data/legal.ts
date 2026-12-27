/**
 * Política de tratamiento de datos personales, aviso de cookies y Centro de
 * privacidad. Base: la política del sitio de Axenor, ajustada a lo que hace
 * este sitio y a una firma de abogados.
 *
 * REVISAR (lo aprueba la firma; ver docs/REVISION-LEGAL.md): escrita para
 * cumplir la Ley 1581 de 2012 y el Decreto 1377 de 2013 (Colombia), el GDPR
 * (Unión Europea) y la CCPA/CPRA (California).
 */
import { FIRMA, LEGAL_FIRMA, SEDES } from './firma';

/** Clave del almacenamiento local donde queda la decisión (lib/privacidad.ts). */
export const CLAVE_LOCAL = 'bg_privacidad';
export const POLITICA_PATH = '/politica-de-datos';
/** AAAA-MM-DD */
export const VIGENCIA = '2026-12-27';

export interface FilaCookie {
  nombre: string;
  proveedor: string;
  finalidad: string;
  cuando: string;
}

export interface SeccionLegal {
  titulo: string;
  parrafos?: string[];
  lista?: string[];
  cookies?: boolean;
  centro?: boolean;
  cierre?: string[];
}

const sedes = SEDES.map((s) => `${s.direccion}, ${s.ciudad}`).join(' y ');
const identificacion = LEGAL_FIRMA.nit ? `${LEGAL_FIRMA.razonSocial}, NIT ${LEGAL_FIRMA.nit}` : LEGAL_FIRMA.razonSocial;

export const AVISO = {
  etiqueta: 'Aviso de cookies',
  texto: 'Este sitio usa cookies de medición y de publicidad solo si usted las acepta. Sirven para saber qué páginas se visitan y si un anuncio trajo visitas.',
  /** Fuera de Europa: seguir navegando autoriza la medición (lib/region.ts). */
  textoFuera: 'Este sitio usa cookies de medición para saber qué páginas se visitan. Si usted sigue navegando, entendemos que las acepta. Las de publicidad solo se activan si las acepta aquí.',
  politica: 'Política de datos',
  preferencias: 'Preferencias',
  rechazar: 'Rechazar todo',
  aceptar: 'Aceptar todo',
  titulo: 'Preferencias de privacidad',
  volver: 'Volver',
  guardar: 'Guardar preferencias',
} as const;

export const CENTRO = {
  titulo: 'Centro de privacidad',
  cerrar: 'Cerrar',
  medicion: 'Medición',
  medicionTexto: 'Estadísticas de uso del sitio con cookies (Google Analytics y Google Tag Manager). El conteo de visitas sin cookies no lo identifica y, fuera de Europa, no depende de este permiso.',
  publicidad: 'Publicidad',
  publicidadTexto: 'Medición de campañas y anuncios (Google Ads y Meta).',
  noVender: 'No vender ni compartir mi información personal',
  noVenderTexto: 'Apaga la publicidad basada en cookies. Es lo mismo que desactivar «Publicidad».',
  gpc: 'Su navegador envía la señal Global Privacy Control: la respetamos y la publicidad queda desactivada.',
  borrarTitulo: 'Borrar los datos de este navegador',
  borrarTexto: 'Borra su decisión y las cookies de medición y de publicidad que este sitio guardó en este navegador. No afecta a otros navegadores ni dispositivos.',
  borrar: 'Borrar los datos de este navegador',
  confirmar: 'Sí, borrar',
  cancelar: 'Cancelar',
  borrado: 'Listo: se borraron la decisión y las cookies guardadas en este navegador.',
  escritoTitulo: 'Lo que nos escribió',
  escritoTexto: 'Lo que nos envía por WhatsApp, por correo o por el formulario no se guarda en su navegador. Para consultarlo, corregirlo o eliminarlo, escríbanos a',
  sinMedicion: 'Hoy este sitio no tiene activa ninguna herramienta de medición ni de publicidad. Si se activa alguna, aquí decide usted.',
} as const;

export const TABLA = {
  titulo: 'Cookies y almacenamiento local del sitio',
  columnas: ['Nombre', 'Proveedor', 'Finalidad', 'Cuándo se usa'] as const,
  filas: [
    { nombre: '_ga', proveedor: 'Google Analytics', finalidad: 'Distinguir a los visitantes para elaborar estadísticas de uso.', cuando: 'Con su permiso de medición. Fuera de Europa, también si usted sigue navegando después del aviso.' },
    { nombre: '_ga_<id>', proveedor: 'Google Analytics', finalidad: 'Mantener el estado de la sesión para esas estadísticas.', cuando: 'Con su permiso de medición. Fuera de Europa, también si usted sigue navegando después del aviso.' },
    { nombre: 'Sin cookie', proveedor: 'Cloudflare Web Analytics', finalidad: 'Contar visitas y medir la velocidad del sitio de forma agregada. No guarda ni lee nada en su navegador y no lo identifica.', cuando: 'Fuera de Europa, siempre. En Europa, solo con su permiso de medición.' },
    { nombre: '_gcl_au', proveedor: 'Google Ads', finalidad: 'Medir las conversiones de los anuncios.', cuando: 'Solo con su permiso de publicidad.' },
    { nombre: '_fbp', proveedor: 'Meta (Meta Pixel)', finalidad: 'Medir y atribuir las visitas que llegan desde anuncios en Meta.', cuando: 'Solo con su permiso de publicidad.' },
    { nombre: CLAVE_LOCAL, proveedor: 'Este sitio', finalidad: 'Recordar su decisión sobre las cookies. No es una cookie: se guarda en el almacenamiento local de su navegador y no se envía a ningún servidor.', cuando: 'Cuando usted elige una opción en el aviso de cookies o en el Centro de privacidad.' },
  ] satisfies FilaCookie[],
};

export const POLITICA = {
  kicker: 'Privacidad',
  titulo: 'Política de tratamiento de datos personales',
  resumen: 'Qué datos trata la firma, para qué, con quién los comparte y cómo puede usted ejercer sus derechos. Incluye la política de cookies.',
  secciones: [
    {
      titulo: '1. Quién responde por sus datos',
      parrafos: [
        `El responsable del tratamiento es ${identificacion}, firma de abogados con sedes en ${sedes}, Colombia. Correo para todo lo relacionado con sus datos: ${LEGAL_FIRMA.correoDatos}. Teléfono: ${FIRMA.telefono}. Horario de atención: ${LEGAL_FIRMA.horario.toLowerCase()}.`,
        'Esta política aplica a este sitio web y a los canales de contacto que aparecen en él. Está escrita para cumplir la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia, el Reglamento General de Protección de Datos de la Unión Europea (GDPR) y la Ley de Privacidad del Consumidor de California (CCPA, modificada por la CPRA), según el lugar donde usted viva.',
      ],
    },
    {
      titulo: '2. Qué datos tratamos y para qué',
      lista: [
        'Lo que usted nos escribe. Cuando nos contacta por el formulario «Cuéntenos su caso», por WhatsApp, por correo o por redes sociales, recibimos su nombre, su teléfono o su correo y lo que nos cuente de su caso. Lo usamos para responderle, estudiar su situación y, si nos contrata, prestarle el servicio jurídico.',
        'Datos técnicos de la visita. La dirección IP, el tipo de navegador y la página solicitada. Los procesa el proveedor que aloja el sitio para entregarlo y protegerlo de ataques.',
        'Medición y publicidad. La publicidad, solo si usted la permite en el aviso de cookies. La medición, con su permiso o, fuera de Europa, si usted sigue navegando después de ver el aviso. Sirven para saber qué páginas se visitan y si un anuncio trajo visitas.',
      ],
      cierre: [
        'Hoy el formulario abre WhatsApp con su mensaje ya escrito: el sitio no guarda lo que usted escribe en él.',
        'Si para estudiar su caso nos comparte datos sensibles, como información de salud, de menores de edad o de procesos judiciales, los tratamos únicamente para ese fin, con su autorización expresa y bajo el secreto profesional del abogado. Usted no está obligado a entregarlos por este sitio.',
      ],
    },
    {
      titulo: '3. Con qué fundamento',
      lista: [
        'Su autorización previa, expresa e informada, como exige la Ley 1581: usted la da al escribirnos y al aceptar la medición o la publicidad en el aviso de cookies. Para las cookies de medición también vale seguir navegando después de ver ese aviso, que es una conducta inequívoca según el artículo 7 del Decreto 1377 de 2013. Esa forma de autorizar no aplica en Europa ni a la publicidad.',
        'Si usted está en la Unión Europea, las bases del GDPR son su consentimiento (medición y publicidad), las gestiones previas a un contrato o su ejecución (cuando nos consulta o nos contrata) y nuestro interés legítimo en mantener el sitio seguro y en funcionamiento.',
      ],
    },
    {
      titulo: '4. Cookies y almacenamiento local',
      parrafos: [
        'Las cookies de publicidad no se instalan hasta que usted las acepta. Las de medición dependen del lugar donde usted se encuentre. En el Espacio Económico Europeo, el Reino Unido y Suiza tampoco se instalan sin su sí expreso. En el resto del mundo, el aviso le informa y, si usted sigue navegando, entendemos que las acepta: puede rechazarlas en el mismo aviso o después, en el Centro de privacidad, y en ese caso se borran. El sitio sabe dónde se encuentra por la zona horaria de su navegador, sin consultar su dirección IP.',
        'Además, el sitio puede contar visitas con una herramienta que no usa cookies ni guarda nada en su navegador (Cloudflare Web Analytics). Como no lo identifica, fuera de Europa está siempre activa.',
        'Según lo que esté configurado, pueden estar activos Google Analytics, Google Tag Manager, Google Ads y Meta Pixel. Estas son las cookies que suelen usar y el dato que guarda el propio sitio:',
      ],
      cookies: true,
      centro: true,
      cierre: [
        'Usted puede cambiar o retirar su decisión cuando quiera en el Centro de privacidad, que también está en el pie de cada página. El cambio se aplica de inmediato en ese navegador. Si su navegador envía la señal Global Privacy Control, la publicidad queda desactivada sin que usted tenga que hacer nada.',
      ],
    },
    {
      titulo: '5. Con quién se comparten y a dónde viajan',
      lista: [
        'Alojamiento y entrega del sitio: Cloudflare.',
        'Medición, con su permiso: Google (Analytics y Tag Manager).',
        'Publicidad, con su permiso: Google Ads y Meta.',
        'Mensajería y correo: el servicio que usted use para escribirnos, por ejemplo WhatsApp, y nuestro proveedor de correo.',
        'Autoridades judiciales o administrativas, cuando la ley lo ordene o cuando sea necesario para adelantar el encargo que usted nos confía.',
      ],
      cierre: [
        'Estos proveedores pueden procesar los datos fuera de Colombia, entre otros lugares en Estados Unidos. No vendemos sus datos ni los entregamos a terceros para sus propios fines. Para quien reside en el Espacio Económico Europeo, las transferencias fuera de él se apoyan en las garantías que ofrecen esos proveedores, como las cláusulas contractuales tipo aprobadas por la Comisión Europea.',
      ],
    },
    {
      titulo: '6. Cuánto tiempo los conservamos',
      lista: [
        'Consultas que no terminan en un encargo: el tiempo necesario para responderle y hacer seguimiento.',
        'Clientes: mientras dure el encargo y, después, el tiempo que exijan las obligaciones legales, contables, tributarias y profesionales que apliquen.',
        'Medición y publicidad: el plazo configurado en cada herramienta, que no supera los 14 meses.',
        'Su decisión sobre las cookies: queda en su navegador hasta que usted la borre.',
      ],
    },
    {
      titulo: '7. Sus derechos',
      lista: [
        'En Colombia: conocer, actualizar y rectificar sus datos; pedir prueba de la autorización; saber qué uso se les ha dado; revocar la autorización o pedir que se supriman; acceder a ellos sin costo, y presentar quejas ante la Superintendencia de Industria y Comercio.',
        'En la Unión Europea: acceso, rectificación, supresión, limitación, portabilidad y oposición; retirar su consentimiento en cualquier momento, y reclamar ante la autoridad de protección de datos de su país.',
        'En California: saber qué datos se recogen y pedir copia, corregirlos, eliminarlos y oponerse a que se vendan o se compartan con fines publicitarios, sin recibir un trato distinto por hacerlo.',
      ],
      cierre: [
        'La firma no vende datos personales. La publicidad basada en cookies, que solo se activa con su permiso, puede considerarse «compartir» según la ley de California: usted la desactiva en el Centro de privacidad o con la señal Global Privacy Control.',
        'La supresión no procede cuando exista un deber legal o contractual de conservar la información.',
      ],
    },
    {
      titulo: '8. Cómo ejercerlos',
      parrafos: [
        `Escriba a ${LEGAL_FIRMA.correoDatos} con su nombre, lo que solicita y un dato de contacto para responderle. La firma, por medio de sus socios, atiende estas solicitudes y puede pedirle que confirme su identidad antes de entregar o borrar información. Los plazos de respuesta son:`,
      ],
      lista: [
        'Consultas (Colombia): máximo 10 días hábiles, prorrogables 5 más.',
        'Reclamos (Colombia): máximo 15 días hábiles, prorrogables 8 más. Si el reclamo llega incompleto, se le informará dentro de los 5 días hábiles siguientes para que lo complete.',
        'Solicitudes bajo el GDPR: un mes.',
        'Solicitudes bajo la CCPA: 45 días.',
      ],
      cierre: [
        'En Colombia, primero debe presentar la consulta o el reclamo ante la firma. Si no queda conforme, puede acudir a la Superintendencia de Industria y Comercio (www.sic.gov.co).',
      ],
    },
    {
      titulo: '9. Menores de edad',
      parrafos: ['El sitio está dirigido a personas adultas y a empresas. Los datos de niños, niñas y adolescentes solo se tratan cuando un asunto lo exige, por medio de su representante legal y respetando sus derechos prevalentes.'],
    },
    {
      titulo: '10. Seguridad',
      parrafos: ['El sitio se entrega por conexión cifrada (HTTPS), con cabeceras de seguridad estrictas y sin base de datos propia. La firma aplica medidas razonables para proteger la información que recibe, aunque ningún sistema es infalible.'],
    },
    {
      titulo: '11. Vigencia y cambios',
      parrafos: ['Las bases de datos se mantienen mientras exista la finalidad para la que se recogieron los datos. Si esta política cambia de forma importante, se anunciará en esta página con la nueva fecha.'],
    },
  ] satisfies SeccionLegal[],
};
