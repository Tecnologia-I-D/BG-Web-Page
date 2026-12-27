"""
Convierte la lámina de grabados generada en Gemini Web (raw-assets/grabados-ia.png,
5 x 2 imágenes de 1.024 px, tinta negra sobre blanco) en las máscaras que usa el
sitio: public/grabados/<id>.webp, con la tinta en el canal alfa.
Uso: python scripts/grabados.py            (desde la carpeta web/)
"""
import pathlib
import numpy as np
from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ORDEN = ["balanza", "mazo", "tribunal", "contrato", "arbol", "llave", "pluma", "brujula", "libros", "columna"]
LADO, COLUMNAS, SALIDA = 1024, 5, 640

lamina = Image.open(RAIZ / "raw-assets" / "grabados-ia.png").convert("L")
destino = RAIZ / "public" / "grabados"
destino.mkdir(parents=True, exist_ok=True)

for i, nombre in enumerate(ORDEN):
    x, y = (i % COLUMNAS) * LADO, (i // COLUMNAS) * LADO
    gris = np.asarray(lamina.crop((x, y, x + LADO, y + LADO)), dtype=np.float32) / 255.0
    # Tinta = 1 - luminancia, con el papel llevado a transparente del todo y los negros a opacos.
    alfa = np.clip((0.93 - gris) / 0.70, 0.0, 1.0)
    # Recorte al objeto, con margen, y de nuevo a cuadrado para que todos pesen igual en pantalla.
    filas, cols = np.where(alfa > 0.25)
    x0, x1, y0, y1 = cols.min(), cols.max(), filas.min(), filas.max()
    lado = int(max(x1 - x0, y1 - y0) * 1.08)
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    lienzo = np.zeros((lado, lado), dtype=np.float32)
    sx0, sy0 = cx - lado // 2, cy - lado // 2
    ax0, ay0 = max(sx0, 0), max(sy0, 0)
    ax1, ay1 = min(sx0 + lado, LADO), min(sy0 + lado, LADO)
    lienzo[ay0 - sy0 : ay1 - sy0, ax0 - sx0 : ax1 - sx0] = alfa[ay0:ay1, ax0:ax1]
    a8 = Image.fromarray((lienzo * 255).astype(np.uint8)).resize((SALIDA, SALIDA), Image.LANCZOS)
    rgba = Image.merge("RGBA", (Image.new("L", a8.size, 0),) * 3 + (a8,))
    rgba.save(destino / f"{nombre}.webp", lossless=False, quality=70, alpha_quality=88, method=6, exact=False)
    peso = (destino / f"{nombre}.webp").stat().st_size // 1024
    if nombre == "balanza":
        # Medidas para Grabado.tsx: franja de la columna, altura de la base y posición del fiel.
        m = np.asarray(a8, dtype=np.float32) / 255.0 > 0.3
        perfil = m.sum(axis=1)
        print("balanza: ancho de tinta por franja de 5 % de alto ->", [int(v) for v in perfil.reshape(20, -1).mean(axis=1)])
        for pct in (10, 20, 30, 40, 50, 60, 70, 80, 85, 90, 95):
            fila = m[int(SALIDA * pct / 100)]
            xs = np.where(fila)[0]
            print(f"  y={pct:3d} %  tinta x de {xs.min() * 100 // SALIDA if len(xs) else '-'} a {xs.max() * 100 // SALIDA if len(xs) else '-'} %")
    print(f"{nombre:10s} {peso:4d} KB")
