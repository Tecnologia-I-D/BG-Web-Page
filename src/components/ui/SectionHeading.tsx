interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  /** Etiqueta corta en mayúsculas sobre el título. */
  kicker?: string;
  /** Invierte los colores para secciones con fondo oscuro. */
  dark?: boolean;
  id?: string;
}

export default function SectionHeading({ title, subtitle, kicker, dark = false, id }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="mx-auto mb-5 block h-1 w-12 rounded-full bg-dorado" aria-hidden="true" />
      {kicker && (
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.3em] ${dark ? 'text-dorado' : 'text-bronce'}`}>
          {kicker}
        </p>
      )}
      <h2 id={id} className={`text-balance text-3xl tracking-tight md:text-[2.6rem] md:leading-[1.1] ${dark ? 'text-papel' : 'text-noche'}`}>
        {title}
      </h2>
      {subtitle && <p className={`mt-4 text-lg ${dark ? 'text-papel/70' : 'text-noche/70'}`}>{subtitle}</p>}
    </div>
  );
}
