/**
 * Privacidad del sitio, montada una vez en Layout (misma lógica que el sitio de Axenor):
 *  - Medición: carga cada herramienta solo con su permiso y registra las
 *    páginas y los clics de contacto (WhatsApp, correo, teléfono).
 *  - Aviso de cookies: sale mientras no haya decisión y solo si hay alguna
 *    herramienta configurada (sin identificadores no hay nada que aceptar).
 *  - Centro de privacidad: se abre desde el pie y desde la política.
 */
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LEGAL_FIRMA } from '../../data/firma';
import { AVISO, CENTRO, POLITICA_PATH } from '../../data/legal';
import { privacidad, usePrivacidad, type Consentimiento } from '../../lib/privacidad';
import { applyConsent, hasCookieless, hasTracking, loadCloudflareBeacon, trackContactClick, trackPageView } from '../../lib/tracking';

const BOTON = 'rounded-lg px-5 py-2.5 text-sm font-bold transition';
const DORADO = `${BOTON} bg-dorado text-noche hover:bg-dorado/90`;
const SOBRE_NOCHE = `${BOTON} border-2 border-papel/30 text-papel hover:border-dorado hover:text-dorado`;
const SOBRE_PAPEL = `${BOTON} border-2 border-noche/25 text-noche hover:border-bronce hover:text-bronce`;

function Interruptor({ nombre, texto, activo, bloqueado = false, oscuro = false, alCambiar }: { nombre: string; texto: string; activo: boolean; bloqueado?: boolean; oscuro?: boolean; alCambiar: (valor: boolean) => void }) {
  return (
    <label className={`flex items-start justify-between gap-4 rounded-xl border p-4 ${oscuro ? 'border-papel/15 bg-papel/5' : 'border-noche/15 bg-arena/50'} ${bloqueado ? 'opacity-60' : 'cursor-pointer'}`}>
      <span>
        <span className="block font-bold">{nombre}</span>
        <span className={`mt-1 block text-sm leading-relaxed ${oscuro ? 'text-papel/70' : 'text-noche/70'}`}>{texto}</span>
      </span>
      <span className="relative mt-0.5 inline-flex flex-none">
        <input type="checkbox" className="peer sr-only" checked={activo} disabled={bloqueado} onChange={(e) => alCambiar(e.target.checked)} />
        <span aria-hidden="true" className={`h-6 w-11 rounded-full border-2 transition-colors peer-checked:border-dorado peer-checked:bg-dorado peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronce ${oscuro ? 'border-papel/40' : 'border-noche/40'}`} />
        <span aria-hidden="true" className={`absolute left-[5px] top-[5px] h-3.5 w-3.5 rounded-full transition-transform peer-checked:translate-x-5 peer-checked:bg-noche ${oscuro ? 'bg-papel' : 'bg-noche'}`} />
      </span>
    </label>
  );
}

function Aviso({ europa }: { europa: boolean }) {
  const [preferencias, setPreferencias] = useState(false);
  const [eleccion, setEleccion] = useState<Consentimiento>({ analytics: false, ads: false });
  return (
    <div role="dialog" aria-label={AVISO.etiqueta} data-privacidad className="fixed inset-x-0 bottom-0 z-[65] border-t border-papel/10 bg-noche/95 p-4 text-papel shadow-2xl backdrop-blur-md md:p-6">
      <div className="mx-auto max-w-6xl">
        {!preferencias ? (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm leading-relaxed text-papel/85 lg:max-w-2xl">
              {europa ? AVISO.texto : AVISO.textoFuera}{' '}
              <Link to={POLITICA_PATH} className="font-bold text-dorado underline underline-offset-4">
                {AVISO.politica}
              </Link>
            </p>
            <div className="flex flex-none flex-wrap gap-3">
              <button type="button" className={SOBRE_NOCHE} onClick={() => setPreferencias(true)}>
                {AVISO.preferencias}
              </button>
              <button type="button" className={SOBRE_NOCHE} onClick={() => privacidad.decidir({ analytics: false, ads: false })}>
                {AVISO.rechazar}
              </button>
              <button type="button" className={DORADO} onClick={() => privacidad.decidir({ analytics: true, ads: true })}>
                {AVISO.aceptar}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-xl">{AVISO.titulo}</h2>
              <button type="button" className="text-sm font-bold text-papel/70 hover:text-papel" onClick={() => setPreferencias(false)}>
                {AVISO.volver}
              </button>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <Interruptor oscuro nombre={CENTRO.medicion} texto={CENTRO.medicionTexto} activo={eleccion.analytics} alCambiar={(v) => setEleccion({ ...eleccion, analytics: v })} />
              <Interruptor oscuro nombre={CENTRO.publicidad} texto={CENTRO.publicidadTexto} activo={eleccion.ads} alCambiar={(v) => setEleccion({ ...eleccion, ads: v })} />
            </div>
            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <button type="button" className={SOBRE_NOCHE} onClick={() => privacidad.decidir({ analytics: false, ads: false })}>
                {AVISO.rechazar}
              </button>
              <button type="button" className={DORADO} onClick={() => privacidad.decidir(eleccion)}>
                {AVISO.guardar}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Centro() {
  const { consent, gpc } = usePrivacidad();
  const [confirmando, setConfirmando] = useState(false);
  const [borrado, setBorrado] = useState(false);
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const actual: Consentimiento = consent ?? { analytics: false, ads: false };

  // Al abrir, el foco va al botón de cerrar; Escape cierra.
  useEffect(() => {
    cerrarRef.current?.focus();
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') privacidad.cerrar();
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, []);

  const decidir = (parcial: Partial<Consentimiento>) => {
    setBorrado(false);
    privacidad.decidir({ ...actual, ...parcial });
  };

  return (
    <div data-privacidad className="fixed inset-0 z-[70] grid place-items-center bg-noche/75 p-4" onClick={() => privacidad.cerrar()}>
      <div role="dialog" aria-modal="true" aria-labelledby="centro-privacidad" className="max-h-[88svh] w-full max-w-xl overflow-y-auto rounded-3xl bg-papel p-6 text-noche shadow-2xl md:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <h2 id="centro-privacidad" className="font-serif text-2xl">
            {CENTRO.titulo}
          </h2>
          <button ref={cerrarRef} type="button" className="text-sm font-bold text-bronce hover:text-noche" onClick={() => privacidad.cerrar()}>
            {CENTRO.cerrar}
          </button>
        </div>

        {!hasTracking && !hasCookieless && <p className="mt-4 text-sm leading-relaxed text-noche/75">{CENTRO.sinMedicion}</p>}
        {gpc && <p className="mt-4 rounded-xl border-2 border-dorado p-4 text-sm leading-relaxed">{CENTRO.gpc}</p>}

        <div className="mt-5 grid gap-3">
          <Interruptor nombre={CENTRO.medicion} texto={CENTRO.medicionTexto} activo={actual.analytics} alCambiar={(v) => decidir({ analytics: v })} />
          <Interruptor nombre={CENTRO.publicidad} texto={CENTRO.publicidadTexto} activo={actual.ads} bloqueado={gpc} alCambiar={(v) => decidir({ ads: v })} />
          <Interruptor nombre={CENTRO.noVender} texto={CENTRO.noVenderTexto} activo={!actual.ads} bloqueado={gpc} alCambiar={(v) => decidir({ ads: !v })} />
        </div>

        <div className="mt-6 rounded-xl border border-noche/15 p-4">
          <h3 className="font-sans text-base font-bold">{CENTRO.borrarTitulo}</h3>
          <p className="mt-1 text-sm leading-relaxed text-noche/70">{CENTRO.borrarTexto}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {!confirmando ? (
              <button type="button" className={SOBRE_PAPEL} onClick={() => setConfirmando(true)}>
                {CENTRO.borrar}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className={`${BOTON} bg-noche text-papel hover:bg-noche-soft`}
                  onClick={() => {
                    privacidad.borrar();
                    setConfirmando(false);
                    setBorrado(true);
                  }}
                >
                  {CENTRO.confirmar}
                </button>
                <button type="button" className={SOBRE_PAPEL} onClick={() => setConfirmando(false)}>
                  {CENTRO.cancelar}
                </button>
              </>
            )}
          </div>
          <p aria-live="polite" className="mt-3 text-sm font-bold">
            {borrado ? CENTRO.borrado : ''}
          </p>
        </div>

        <div className="mt-6">
          <h3 className="font-sans text-base font-bold">{CENTRO.escritoTitulo}</h3>
          <p className="mt-1 text-sm leading-relaxed text-noche/70">
            {CENTRO.escritoTexto}{' '}
            <a href={`mailto:${LEGAL_FIRMA.correoDatos}`} className="break-all font-bold text-bronce underline underline-offset-4">
              {LEGAL_FIRMA.correoDatos}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Privacidad() {
  const { consent, abierto, listo, europa, gpc, avisoALaVista } = usePrivacidad();
  const { pathname } = useLocation();
  const analytics = Boolean(consent?.analytics);
  const ads = Boolean(consent?.ads);

  // Cada herramienta se carga solo con su permiso y se apaga si se retira.
  useEffect(() => {
    applyConsent({ analytics, ads });
  }, [analytics, ads]);

  // Una vista por página; al conceder un permiso se registra la página actual.
  useEffect(() => {
    if (analytics || ads) trackPageView(pathname);
  }, [analytics, ads, pathname]);

  // Conteo de visitas sin cookies: siempre fuera de Europa; en Europa, solo con permiso.
  useEffect(() => {
    if (listo && hasCookieless && (!europa || analytics)) loadCloudflareBeacon();
  }, [listo, europa, analytics]);

  // Fuera de Europa, seguir navegando después de ver el aviso autoriza la
  // medición (nunca la publicidad). El aviso debe llevar un momento a la vista,
  // y un clic dentro del propio aviso o del Centro de privacidad no cuenta.
  useEffect(() => {
    if (!listo || !hasTracking || consent !== null || europa || gpc) return;
    let visto = false;
    const espera = window.setTimeout(() => {
      visto = true;
    }, 1500);
    const alDesplazar = () => {
      if (visto && window.scrollY > 300) privacidad.continuar();
    };
    const alClic = (e: MouseEvent) => {
      if (visto && !(e.target instanceof Element && e.target.closest('[data-privacidad]'))) privacidad.continuar();
    };
    window.addEventListener('scroll', alDesplazar, { passive: true });
    document.addEventListener('click', alClic);
    return () => {
      window.clearTimeout(espera);
      window.removeEventListener('scroll', alDesplazar);
      document.removeEventListener('click', alClic);
    };
  }, [listo, consent, europa, gpc]);

  // El aviso que quedó a la vista tras aceptar al navegar se retira al cambiar de página.
  useEffect(() => {
    privacidad.avisoVisto();
  }, [pathname]);

  // Clics de contacto en cualquier parte del sitio. Sin permiso, tracking no envía nada.
  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      const enlace = e.target instanceof Element ? e.target.closest('a[href]') : null;
      const href = enlace?.getAttribute('href') ?? '';
      if (href.startsWith('https://wa.me/')) trackContactClick('whatsapp');
      else if (href.startsWith('mailto:')) trackContactClick('email');
      else if (href.startsWith('tel:')) trackContactClick('phone');
    };
    document.addEventListener('click', alClic);
    return () => document.removeEventListener('click', alClic);
  }, []);

  if (!listo) return null;
  return (
    <>
      {(hasTracking || (hasCookieless && europa)) && (consent === null || avisoALaVista) && !abierto && <Aviso europa={europa} />}
      {abierto && <Centro />}
    </>
  );
}
