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
  /** Socio fundador de la firma: es quien figura como fundador en los datos estructurados. */
  fundador: boolean;
  iniciales: string;
  /** Texto de la página actual de la firma. */
  bio: string;
  /** Primer plano, para la tarjeta que se voltea. */
  foto: Foto | null;
  /** Plano medio, para la ficha del área y la página del equipo. */
  fotoPerfil: Foto | null;
}

/**
 * El equipo que la firma presenta: los dos socios fundadores y quien lidera el
 * área de Familia. Qué retrato es de quién lo confirmó Tomás (26 y 28-dic-2026).
 * El perfil de Faridy Jiménez es el que la firma publicó en su Instagram; sus
 * retratos son fotos reales, con el fondo suavizado.
 */
export const EQUIPO: Abogado[] = [
  {
    slug: 'kevin-bonilla',
    nombre: 'Kevin Alejandro Bonilla Moreno',
    cargo: 'Socio fundador',
    fundador: true,
    iniciales: 'KB',
    bio: 'Abogado de la Universidad de los Andes, con formación complementaria en psicología social y especialización en contratos estatales.',
    foto: { src: '/img/equipo-kevin-bonilla-oficina-900.webp', small: '/img/equipo-kevin-bonilla-oficina-450.webp', focusX: 50 },
    fotoPerfil: { src: '/img/perfil-kevin-bonilla-900.webp', small: '/img/perfil-kevin-bonilla-450.webp', focusX: 50 },
  },
  {
    slug: 'martin-gonzalez',
    nombre: 'Martín Esteban González Núñez',
    cargo: 'Socio fundador',
    fundador: true,
    iniciales: 'MG',
    bio: 'Abogado de la Universidad de los Andes, con minor en patentes.',
    foto: { src: '/img/equipo-martin-gonzalez-900.webp', small: '/img/equipo-martin-gonzalez-450.webp', focusX: 50 },
    fotoPerfil: { src: '/img/perfil-martin-gonzalez-900.webp', small: '/img/perfil-martin-gonzalez-450.webp', focusX: 50 },
  },
  {
    slug: 'faridy-jimenez',
    nombre: 'Faridy Jiménez',
    cargo: 'Líder del área de Familia',
    fundador: false,
    iniciales: 'FJ',
    bio: 'Abogada de la Universidad Santo Tomás, licenciada en Filosofía de la Universidad del Rosario, magíster en Derecho de Familia de la Universidad de Zaragoza y doctora en Derecho Canónico.',
    foto: { src: '/img/equipo-faridy-jimenez-900.webp', small: '/img/equipo-faridy-jimenez-450.webp', focusX: 50 },
    fotoPerfil: { src: '/img/perfil-faridy-jimenez-900.webp', small: '/img/perfil-faridy-jimenez-450.webp', focusX: 35 },
  },
];

export const findAbogado = (slug: string | null): Abogado | undefined =>
  EQUIPO.find((abogado) => abogado.slug === slug);
