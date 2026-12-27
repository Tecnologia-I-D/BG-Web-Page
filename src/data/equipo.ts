export interface Foto {
  src: string;
  small: string;
  /** Punto focal horizontal (0 a 100) para el recorte. */
  focusX: number;
}

export interface Abogado {
  slug: string;
  nombre: string;
  cargo: string;
  iniciales: string;
  /** Texto de la página actual de la firma. */
  bio: string;
  /** Primer plano, para la tarjeta que se voltea. */
  foto: Foto | null;
  /** Plano medio, para la ficha del área y la página del equipo. */
  fotoPerfil: Foto | null;
}

/**
 * Solo los socios que la firma ya presenta en su página. La abogada asociada
 * entra cuando la firma lo confirme y entregue su foto.
 * Qué retrato es de quién lo confirmó Tomás el 26-dic-2026.
 */
export const EQUIPO: Abogado[] = [
  {
    slug: 'kevin-bonilla',
    nombre: 'Kevin Alejandro Bonilla Moreno',
    cargo: 'Socio fundador',
    iniciales: 'KB',
    bio: 'Abogado de la Universidad de los Andes, con formación complementaria en psicología social y especialización en contratos estatales.',
    foto: { src: '/img/equipo-kevin-bonilla-900.webp', small: '/img/equipo-kevin-bonilla-450.webp', focusX: 50 },
    fotoPerfil: { src: '/img/perfil-kevin-bonilla-900.webp', small: '/img/perfil-kevin-bonilla-450.webp', focusX: 50 },
  },
  {
    slug: 'martin-gonzalez',
    nombre: 'Martín Esteban González Núñez',
    cargo: 'Socio fundador',
    iniciales: 'MG',
    bio: 'Abogado de la Universidad de los Andes, con minor en patentes.',
    foto: { src: '/img/equipo-martin-gonzalez-900.webp', small: '/img/equipo-martin-gonzalez-450.webp', focusX: 50 },
    fotoPerfil: { src: '/img/perfil-martin-gonzalez-900.webp', small: '/img/perfil-martin-gonzalez-450.webp', focusX: 50 },
  },
];

export const findAbogado = (slug: string | null): Abogado | undefined =>
  EQUIPO.find((abogado) => abogado.slug === slug);
