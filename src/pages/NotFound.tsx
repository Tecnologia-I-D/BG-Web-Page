import Boton from '../components/ui/Boton';
import Grabado from '../components/ui/Grabado';

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-noche px-6 text-center text-papel">
      <Grabado id="columna" animado={false} entrada className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 text-dorado/10" />
      <div className="relative">
        <p className="font-serif text-8xl font-semibold text-dorado">404</p>
        <h1 className="mt-4 text-3xl md:text-4xl">Página no encontrada</h1>
        <p className="mx-auto mt-4 max-w-md text-papel/75">La página que busca no existe o cambió de dirección.</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Boton to="/">Ir al inicio</Boton>
          <Boton to="/areas" variante="claro">
            Ver áreas de práctica
          </Boton>
        </div>
      </div>
    </section>
  );
}
