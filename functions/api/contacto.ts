// Cloudflare Pages Function — POST /api/contacto
// Recibe el formulario «Cuéntenos su caso» y envía el correo a la firma usando Resend.
// Adaptada de la función /api/apply de la web de Axenor.
// Seguridad: la API key es un secret cifrado de Cloudflare (nunca en el cliente);
// los datos viajan por HTTPS y NO se almacenan en ninguna base de datos.

interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  // Uno o varios orígenes permitidos, separados por coma. Acepta el nombre en
  // singular o plural por comodidad.
  ALLOWED_ORIGIN?: string;
  ALLOWED_ORIGINS?: string;
}

interface RequestContext {
  request: Request;
  env: Env;
}

interface ContactBody {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  topic?: unknown;
  message?: unknown;
  consent?: unknown; // autorización de tratamiento de datos (Ley 1581 de 2012)
  website?: unknown; // honeypot
}

// Límite de tamaño del cuerpo: el formulario más grande posible cabe de sobra en
// 16 KB (nombre 120 + email 160 + teléfono 40 + tema 120 + mensaje 5000 + overhead JSON).
const MAX_BODY_BYTES = 16 * 1024;

const json = (data: unknown, status: number): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const asString = (v: unknown): string => (typeof v === 'string' ? v : '');
const clamp = (v: string, max: number): string => v.trim().slice(0, max);
const isEmail = (v: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Colapsa saltos de línea y control chars a un espacio: campos de una sola línea
// (asunto/nombre) no pueden traer caracteres de control aunque Resend ya serializa
// por JSON (defensa en profundidad, CWE-93).
const oneLine = (v: string): string => v.replace(/\p{Cc}/gu, ' ').trim();

const escapeHtml = (v: string): string =>
  v.replace(/[&<>"']/g, (c) =>
    c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;',
  );

export const onRequestPost = async (context: RequestContext): Promise<Response> => {
  const { request, env } = context;

  // 1) Verificación estricta de origen (CWE-346), FAIL-CLOSED: si la allow-list no
  //    está configurada, se rechaza con 500 en vez de aceptar cualquier origen.
  const allowed = (env.ALLOWED_ORIGIN ?? env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  if (allowed.length === 0) {
    return json({ error: 'not_configured' }, 500);
  }
  const origin = request.headers.get('origin');
  if (!origin || !allowed.includes(origin)) {
    return json({ error: 'forbidden' }, 403);
  }

  // 2) Guardas baratas anti-DoS antes de parsear (CWE-770): tipo y tamaño.
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'unsupported_media_type' }, 415);
  }
  const declaredLen = Number(request.headers.get('content-length') ?? '0');
  if (declaredLen > MAX_BODY_BYTES) {
    return json({ error: 'too_large' }, 413);
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }
  // JSON válido pero no objeto (p. ej. `null` o un número): sin esta guarda,
  // leer body.website lanzaría un TypeError y la Function respondería 500.
  if (!body || typeof body !== 'object') {
    return json({ error: 'invalid_json' }, 400);
  }

  // 3) Honeypot: si viene con valor, lo llenó un bot. Fingimos éxito y descartamos.
  if (asString(body.website).length > 0) {
    return json({ ok: true }, 200);
  }

  const name = clamp(asString(body.name), 120);
  const email = clamp(asString(body.email), 160);
  const phone = clamp(asString(body.phone), 40);
  const topic = clamp(asString(body.topic), 120);
  const message = clamp(asString(body.message), 5000);

  // 4) Validación en servidor (no se confía en el cliente).
  if (!name || !isEmail(email) || !message) {
    return json({ error: 'validation' }, 422);
  }
  // Sin autorización previa y expresa (Ley 1581 de 2012, Decreto 1377 de 2013)
  // no se tratan los datos: se exige el booleano true, no un valor "truthy".
  if (body.consent !== true) {
    return json({ error: 'consent_required' }, 422);
  }
  // Fecha/hora del servidor como constancia de la autorización (va en el correo).
  const consentAt = new Date().toISOString();

  // 5) Configuración del remitente: fallar fuerte si falta (sin caer al sandbox
  //    onboarding@resend.dev, que bypassa SPF/DKIM/DMARC del dominio real).
  const to = env.CONTACT_TO_EMAIL;
  const from = env.CONTACT_FROM_EMAIL;
  if (!env.RESEND_API_KEY || !to || !from) {
    return json({ error: 'not_configured' }, 500);
  }

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #0b1d2e; background-color: #f5f2ea; border-radius: 8px; border: 1px solid #e4dfd2;">
      <div style="text-align: center; margin-bottom: 24px;">
        <h2 style="color: #7a5c22; margin: 0; font-size: 24px; font-family: Georgia, serif;">Nuevo caso desde la web</h2>
        <p style="color: #515d66; margin-top: 4px; font-size: 14px;">bonillagonzalezabogados.com</p>
      </div>
      <div style="background-color: #ffffff; padding: 24px; border-radius: 6px; border: 1px solid #e5e5e5;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; width: 190px;"><strong style="color: #444;">Nombre:</strong></td>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #111;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; width: 190px;"><strong style="color: #444;">Correo:</strong></td>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #111;"><a href="mailto:${escapeHtml(email)}" style="color: #7a5c22; text-decoration: none;">${escapeHtml(email)}</a></td>
          </tr>
          ${phone ? `
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; width: 190px;"><strong style="color: #444;">Teléfono:</strong></td>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #111;">${escapeHtml(phone)}</td>
          </tr>` : ''}
          ${topic ? `
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; width: 190px;"><strong style="color: #444;">Tema:</strong></td>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #111;">${escapeHtml(topic)}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; width: 190px;"><strong style="color: #444;">Autorización de tratamiento de datos:</strong></td>
            <td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #111;">Sí (${consentAt})</td>
          </tr>
        </table>
        <div style="margin-top: 24px;">
          <strong style="color: #444; display: block; margin-bottom: 8px;">Mensaje:</strong>
          <div style="background-color: #f5f5f5; padding: 16px; border-radius: 4px; color: #222; font-size: 15px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      </div>
    </div>
  `;

  const resend = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      subject: `Nuevo caso desde la web: ${oneLine(name)}`,
      html,
      reply_to: email,
    }),
  });

  if (!resend.ok) {
    console.error('resend_error', resend.status);
    return json({ error: 'send_failed' }, 502);
  }

  return json({ ok: true }, 200);
};
