/** Datos de la firma. Fuente: su página actual y su Instagram (dic-2026). */
export const FIRMA = {
  nombre: 'Bonilla González Abogados',
  corto: 'Bonilla González',
  lema: 'Lealtad y contundencia',
  ciudades: 'Bogotá · Neiva',
  correo: 'gonzalezbonillaabogados@gmail.com',
  telefono: '+57 321 839 8730',
  telefonoHref: 'tel:+573218398730',
  whatsapp: 'https://wa.me/573218398730',
  instagram: 'https://www.instagram.com/bg_abogadoss/',
  facebook: 'https://www.facebook.com/share/1HWj4QGYQw/',
  tiktok: 'https://www.tiktok.com/@bonillagonzalez8',
} as const;

/**
 * Datos legales y sedes. Los dio Tomás el 27-dic-2026 (los confirmó con la firma);
 * siguen en docs/REVISION-LEGAL.md hasta cotejarlos con el certificado de Cámara
 * de Comercio. La firma no informó NIT: cuando lo haya, se agrega aquí y sale
 * solo en la política de datos.
 */
export const LEGAL_FIRMA = {
  razonSocial: 'Bonilla Gonzalez Abogados S.A.S',
  nit: '',
  /** Correo para consultas y reclamos sobre datos personales. */
  correoDatos: 'gonzalezbonillaabogados@gmail.com',
  horario: 'Lunes a viernes, de 8:00 a. m. a 5:00 p. m.',
  /** Para los datos estructurados (schema.org). */
  abre: '08:00',
  cierra: '17:00',
} as const;

export const SEDES = [
  { ciudad: 'Bogotá', region: 'Bogotá D.C.', direccion: 'Cra. 30 # 63F-17', principal: true },
  { ciudad: 'Neiva', region: 'Huila', direccion: 'Calle 5 # 9-22', principal: false },
] as const;

/**
 * Envío del formulario por correo (Cloudflare Pages + Resend, functions/api/contacto.ts).
 * APAGADO hasta tener acceso al dominio de la firma para verificar un remitente:
 * mientras tanto el formulario abre WhatsApp con el mensaje ya escrito y no se
 * envía ningún dato al servidor. Para encenderlo: ponga true, configure
 * RESEND_API_KEY y CONTACT_FROM_EMAIL y enlace la política de datos junto a la autorización.
 */
export const ENVIO_POR_CORREO: boolean = false;

/** Enlace de WhatsApp con el mensaje ya escrito. */
export function whatsappLink(texto: string): string {
  return `${FIRMA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export const NAV = [
  { to: '/areas', label: 'Áreas' },
  { to: '/membresias', label: 'Membresías' },
  { to: '/firma', label: 'La firma' },
  { to: '/equipo', label: 'Equipo' },
] as const;

export const CONTACTO_ROUTE = { to: '/contacto', label: 'Cuéntenos su caso' } as const;

/** Respaldo de la firma, tal como lo presenta su página. */
export const RESPALDO = [
  { icono: 'formacion', titulo: 'Formación', texto: 'Abogados de la Universidad de los Andes.' },
  { icono: 'sectores', titulo: 'Experiencia', texto: 'En los sectores público y privado.' },
  { icono: 'socios', titulo: 'Atención directa', texto: 'Su caso lo atienden los socios de la firma.' },
  { icono: 'pais', titulo: 'Cobertura', texto: 'Presencia en Bogotá y Neiva, y atención en toda Colombia.' },
] as const;

export const PARA_QUIEN = [
  { icono: 'empresa', titulo: 'Su empresa', texto: 'Contratos, relaciones laborales, cartera y trámites ante autoridades.' },
  { icono: 'familia', titulo: 'Su familia', texto: 'Vivienda, sucesiones, pensiones y decisiones sobre su patrimonio.' },
  { icono: 'exterior', titulo: 'Colombianos en el exterior', texto: 'Asuntos en Colombia atendidos a distancia, sin que usted tenga que viajar.' },
] as const;

/** BORRADOR: los tres pasos son de la firma; la frase de cada uno la redactó Axenor. */
export const PROCESO = [
  { paso: '01', titulo: 'Escuchar', texto: 'Primero entendemos su situación, sus documentos y lo que usted necesita.' },
  { paso: '02', titulo: 'Definir la estrategia', texto: 'Le explicamos las opciones, los tiempos y el camino que recomendamos.' },
  { paso: '03', titulo: 'Acompañar', texto: 'Lo representamos y le informamos el avance en cada etapa.' },
] as const;

/** Logos que muestra hoy la página de la firma. Antes de publicar, la firma confirma el permiso de cada uno. */
export const MOSTRAR_CLIENTES = true;
export interface Cliente {
  nombre: string;
  logo: string;
  /** Sitio del cliente. Sin enlace mientras no se tenga la dirección confirmada. */
  url?: string;
}
export const CLIENTES: Cliente[] = [
  { nombre: 'Desigual', logo: '/clientes/Desigual.svg' },
  { nombre: 'Luminar Innovations', logo: '/clientes/Luminar_Innovations.svg', url: 'https://luminarinnovations.com/' },
  { nombre: 'CECAD', logo: '/clientes/CECAD.svg' },
  { nombre: 'Axenor Corporations', logo: '/clientes/AXENOR.svg', url: 'https://web.axenorcorporations.com/' },
];
