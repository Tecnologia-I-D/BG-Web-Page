"""
Imágenes para compartir (Open Graph, 1.200 x 630): public/og/<nombre>.jpg
Una para el inicio, una para el índice de áreas, una para el de membresías,
una por área y una por membresía. Los textos salen de los mismos datos del sitio.
Requiere Python con Playwright y un Chrome/Chromium:  python scripts/og.py
"""
import base64, json, pathlib, re, subprocess, sys
from playwright.sync_api import sync_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
F = RAIZ / "src" / "assets" / "fonts"
b64 = lambda p: base64.b64encode(pathlib.Path(p).read_bytes()).decode()

def datos_ts(archivo, patron):
    """Extrae pares simples de los datos en TypeScript sin ejecutar nada."""
    return re.findall(patron, (RAIZ / "src" / "data" / archivo).read_text(encoding="utf-8"), flags=re.S)

AREAS = datos_ts("areas.ts", r"slug: '([^']+)',\s*nombre: '([^']+)',\s*resumen: '([^']+)'.*?grabado: '([^']+)'")
PLANES = datos_ts("membresias.ts", r"slug: '([^']+)',\s*nombre: '([^']+)',\s*para: '([^']+)',\s*precio: '([^']+)'")
GRABADO_PLAN = {"bg-corporativo": "contrato", "bg-familiar": "arbol", "bg-personal": "llave"}

CSS = f"""
@font-face{{font-family:S;src:url(data:font/woff2;base64,{b64(F/'source-serif-4-latin-wght-normal.woff2')});font-weight:200 900}}
@font-face{{font-family:H;src:url(data:font/woff2;base64,{b64(F/'hanken-grotesk-latin-wght-normal.woff2')});font-weight:100 900}}
*{{box-sizing:border-box;margin:0}} body{{width:1200px;height:630px;background:#0B1D2E;color:#F5F2EA;font-family:H;position:relative;overflow:hidden}}
.marco{{position:absolute;inset:22px;border:1px solid rgba(194,160,99,.45);border-radius:22px}}
.txt{{position:absolute;left:78px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center}}
.k{{font-weight:700;font-size:21px;letter-spacing:.3em;text-transform:uppercase;color:#C2A063}}
h1{{font-family:S;font-weight:600;font-size:78px;line-height:1.04;letter-spacing:-.01em;margin:20px 0 22px}} h1.l{{font-size:62px}} h1 b{{font-weight:600;color:#C2A063}}
p{{font-size:30px;line-height:1.35;color:rgba(245,242,234,.8)}}
.logo{{position:absolute;left:78px;bottom:64px;display:flex;align-items:center;gap:16px}} .logo img{{height:54px}} .logo span{{white-space:nowrap;font-family:S;font-weight:600;font-size:21px;letter-spacing:.13em}} .logo i{{display:block;font-style:normal;font-family:H;font-weight:600;font-size:12px;letter-spacing:.46em;color:#C2A063;margin-top:7px}}
.g{{position:absolute;right:70px;top:95px;width:440px;height:440px;background:#C2A063;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}}
.foto{{position:absolute;right:0;top:0;bottom:0;width:640px;background:var(--f) 58% 18%/cover}} .foto:after{{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0B1D2E 0%,rgba(11,29,46,.55) 38%,rgba(11,29,46,.15) 100%)}}
"""
LOGO = f'<div class="logo"><img src="data:image/svg+xml;base64,{b64(RAIZ/"public/logo/bg-monograma-dorado.svg")}"><span>BONILLA GONZÁLEZ<i>ABOGADOS</i></span></div>'
grabado = lambda g: f'<div class="g" style="--m:url(data:image/webp;base64,{b64(RAIZ/"public/grabados"/(g+".webp"))})"></div>'

def lamina(kicker, titulo, texto, extra, conlogo=True):
    largo = " class=\"l\"" if len(re.sub(r"<[^>]+>", "", titulo)) > 22 else ""
    return f'<!doctype html><meta charset="utf-8"><style>{CSS}</style>{extra}<div class="marco"></div><div class="txt" style="{"padding-bottom:96px" if conlogo else ""}"><div class="k">{kicker}</div><h1{largo}>{titulo}</h1><p>{texto}</p></div>{LOGO if conlogo else ""}'

LAMINAS = {
    # Inicio: la foto de los dos socios a todo el ancho, con el lema abajo (como la portada del sitio).
    "inicio": f'''<!doctype html><meta charset="utf-8"><style>{CSS}
      .fondo{{position:absolute;inset:0;background:url(data:image/webp;base64,{b64(RAIZ/"public/img/hero-socios-1536.webp")}) 50% 20%/cover}}
      .fondo:after{{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#0B1D2E 6%,rgba(11,29,46,.82) 34%,rgba(11,29,46,.12) 72%)}}
      .pie{{position:absolute;left:70px;right:70px;bottom:60px;display:flex;justify-content:space-between;align-items:flex-end}} .pie h1{{margin:14px 0 0;font-size:74px}} .pie .logo{{position:static}}
    </style><div class="fondo"></div><div class="marco"></div><div class="pie"><div><div class="k">Firma de abogados · Bogotá · Neiva</div><h1>Lealtad y <b>contundencia.</b></h1></div>{LOGO}</div>''',
    "areas": lamina("Bonilla González Abogados", "Áreas de práctica", "Penal, administrativo, comercial, familia, laboral y civil.", grabado("balanza")),
    "membresias": lamina("Membresías BG", "Consulte antes de decidir", "Tres planes mensuales: su empresa, su hogar o usted.", grabado("brujula")),
}
for slug, nombre, resumen, g in AREAS:
    LAMINAS[f"area-{slug}"] = lamina("Área de práctica", nombre, resumen, grabado(g))
for slug, nombre, para, precio in PLANES:
    LAMINAS[f"membresia-{slug}"] = lamina(f"Membresía · {para}", nombre, f"{precio} al mes", grabado(GRABADO_PLAN.get(slug, "brujula")))

salida = RAIZ / "public" / "og"; salida.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    chrome = "/usr/bin/google-chrome" if pathlib.Path("/usr/bin/google-chrome").exists() else None
    b = p.chromium.launch(executable_path=chrome, args=["--no-sandbox"]); pg = b.new_page(viewport={"width": 1200, "height": 630})
    for nombre, html in LAMINAS.items():
        pg.set_content(html); pg.wait_for_timeout(250)
        pg.screenshot(path=str(salida / f"{nombre}.jpg"), type="jpeg", quality=84)
        print(f"{nombre:44s} {(salida / f'{nombre}.jpg').stat().st_size // 1024:4d} KB")
    b.close()
