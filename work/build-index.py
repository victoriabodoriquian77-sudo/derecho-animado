# -*- coding: utf-8 -*-
"""Genera el index.html: feed vertical con scroll (estilo Reels) + pantalla completa."""
import json, os, sys

BASE = sys.argv[1] if len(sys.argv) > 1 else "out/entrega/modulo-completo"
t = json.load(open("src/temas.generated.json"))
CAPS = {
    "Capítulo 12 · Contratos": "12-Contratos",
    "Capítulo 14 · Títulos valores": "14-Titulos-Valores",
    "Capítulo 15 · Defensa del consumidor": "15-Consumidor",
}

items = []
for cap, carpeta in CAPS.items():
    for i, (k, v) in enumerate([(k, v) for k, v in t.items() if v["capitulo"] == cap], 1):
        items.append({
            "cap": cap, "n": i, "tit": v["titulo"], "dur": v["duracion"],
            "src": f"{carpeta}/{i:02d}-{v['titulo'].replace('/', '-')}.mp4",
        })

total = sum(v["duracion"] for v in t.values()) / 60

slides = []
for idx, it in enumerate(items):
    slides.append(f"""
  <section class="slide" data-i="{idx}" data-src="{it['src']}" data-t="{it['tit']}">
    <div class="meta">
      <div class="cap">{it['cap'].split('· ')[1]}</div>
      <div class="idx">{it['n']:02d} <span>/ {sum(1 for x in items if x['cap']==it['cap'])}</span></div>
    </div>
    <div class="stage">
      <video class="vid" muted loop playsinline preload="none"></video>
      <div class="titulo">{it['tit']}</div>
    </div>
    <div class="acciones">
      <button class="btn ver" title="Ver en grande">⤢ Ver en grande</button>
      <button class="btn sonido" title="Activar sonido">🔇 Activar sonido</button>
    </div>
  </section>""")

html = f"""<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Módulo Derecho · Video animado</title>
<style>
:root{{--bg:#060B14;--panel:#111C2E;--teal:#1BA89B;--amber:#F2A03D;--tx:#E8EEF7}}
*{{box-sizing:border-box;-webkit-tap-highlight-color:transparent}}
html,body{{margin:0;height:100%;background:var(--bg);color:var(--tx);
  font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}}

/* ---------- feed con scroll ---------- */
#feed{{height:100vh;overflow-y:scroll;scroll-snap-type:y mandatory;
  scroll-behavior:smooth;overscroll-behavior:contain}}
.slide{{height:100vh;scroll-snap-align:center;display:flex;flex-direction:column;
  align-items:center;justify-content:center;position:relative;padding:20px 20px 26px}}

.meta{{position:absolute;top:max(18px,env(safe-area-inset-top));left:20px;right:20px;
  display:flex;justify-content:space-between;align-items:center;
  font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#8FA3BF;font-weight:800}}
.idx span{{color:#4C5F7A;font-weight:600}}

.stage{{display:flex;flex-direction:column;align-items:center;gap:14px}}
.vid{{height:auto;max-height:min(74vh,calc(100vh - 250px));max-width:100%;
  border-radius:16px;background:#000;box-shadow:0 24px 70px rgba(0,0,0,.75);
  opacity:.45;transition:opacity .3s}}
.slide.activo .vid{{opacity:1}}
.titulo{{font-size:19px;font-weight:800;letter-spacing:-.2px;text-align:center;
  max-width:min(92vw,460px);line-height:1.25}}

.acciones{{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;justify-content:center}}
.btn{{background:#16233A;color:#DCE6F4;border:1px solid #2A3B55;border-radius:999px;
  padding:10px 18px;font-size:13px;font-weight:700;cursor:pointer;transition:.15s;
  font-family:inherit}}
.btn:hover{{background:var(--teal);border-color:var(--teal);color:#04120F}}
.btn.on{{background:var(--amber);border-color:var(--amber);color:#0B1220}}

/* barra de progreso del feed */
#barra{{position:fixed;left:0;right:0;bottom:0;height:3px;background:#16233A;z-index:30}}
#barra i{{display:block;height:100%;width:0;background:var(--amber);transition:width .15s}}
#pista{{position:fixed;right:10px;top:50%;transform:translateY(-50%);z-index:20;
  display:flex;flex-direction:column;gap:5px;max-height:70vh;overflow:hidden}}
#pista b{{width:3px;height:100%;border-radius:2px;background:#22304A;display:block;
  width:3px;min-height:5px;transition:.2s}}
#pista b.on{{background:var(--amber)}}

/* ---------- pantalla completa ---------- */
#grande{{position:fixed;inset:0;z-index:60;background:#000;display:none;
  flex-direction:column;align-items:center;justify-content:center;padding:20px}}
#grande.on{{display:flex}}
#grande video{{width:auto;height:auto;max-width:100%;max-height:82vh;border-radius:12px}}
#grandeTit{{margin-top:14px;color:var(--amber);font-weight:800;font-size:16px;text-align:center}}
#cerrar{{position:absolute;top:max(16px,env(safe-area-inset-top));right:18px;
  background:#1B2A42;color:#E8EEF7;border:1px solid #33445F;border-radius:999px;
  padding:11px 20px;font-size:14px;font-weight:700;cursor:pointer;z-index:2}}
#cerrar:hover{{background:var(--amber);border-color:var(--amber);color:#0B1220}}

#ayuda{{position:fixed;left:50%;transform:translateX(-50%);bottom:22px;z-index:25;
  background:#101B2D;border:1px solid #22304A;border-radius:999px;padding:9px 18px;
  font-size:12.5px;color:#8FA3BF;transition:opacity .5s;pointer-events:none}}
@media (max-width:640px){{
  .titulo{{font-size:16px}}
  .btn{{padding:9px 14px;font-size:12px}}
  #ayuda{{font-size:11px}}
}}
</style></head><body>

<div id="feed">
{''.join(slides)}
</div>

<div id="pista"></div>
<div id="barra"><i></i></div>
<div id="ayuda">Scrolleá para pasar de tema · espacio para sonido</div>

<div id="grande" role="dialog" aria-modal="true">
  <button id="cerrar" title="Cerrar (Esc)">✕ Salir</button>
  <video id="gvid" controls playsinline></video>
  <div id="grandeTit"></div>
</div>

<script>
const feed = document.getElementById('feed');
const slides = [...document.querySelectorAll('.slide')];
const barra = document.querySelector('#barra i');
const pista = document.getElementById('pista');
const ayuda = document.getElementById('ayuda');
const grande = document.getElementById('grande');
const gvid = document.getElementById('gvid');
const grandeTit = document.getElementById('grandeTit');
let sonidoGlobal = false;

/* puntitos de la pista lateral */
slides.forEach(() => pista.appendChild(document.createElement('b')));
const puntos = [...pista.children];

/* carga diferida: solo el slide actual y sus vecinos tienen src */
function gestionar() {{
  const h = feed.clientHeight;
  const pos = feed.scrollTop;
  let activo = 0;
  slides.forEach((s, i) => {{
    const d = Math.abs(i * h - pos);
    if (d < h / 2) activo = i;
  }});

  slides.forEach((s, i) => {{
    const v = s.querySelector('.vid');
    const cerca = Math.abs(i - activo) <= 1;
    if (cerca && !v.src) {{
      v.src = encodeURI(s.dataset.src);
      v.muted = !sonidoGlobal;
    }}
    if (!cerca && v.src) {{
      v.pause();
      v.removeAttribute('src');
      v.load();
    }}
    s.classList.toggle('activo', i === activo);
  }});

  const v = slides[activo].querySelector('.vid');
  if (v.src) v.play().catch(() => {{}});

  puntos.forEach((p, i) => p.classList.toggle('on', i === activo));
  barra.style.width = ((activo + 1) / slides.length * 100) + '%';
  ayuda.style.opacity = activo === 0 ? 1 : 0;
  return activo;
}}

feed.addEventListener('scroll', gestionar, {{ passive: true }});
window.addEventListener('resize', gestionar);
gestionar();

/* teclado: flechas, espacio para sonido */
document.addEventListener('keydown', e => {{
  if (grande.classList.contains('on')) {{
    if (e.key === 'Escape') cerrarGrande();
    return;
  }}
  const h = feed.clientHeight;
  const i = Math.round(feed.scrollTop / h);
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {{
    e.preventDefault(); feed.scrollTo({{ top: (i + 1) * h, behavior: 'smooth' }});
  }}
  if (e.key === 'ArrowUp' || e.key === 'PageUp') {{
    e.preventDefault(); feed.scrollTo({{ top: (i - 1) * h, behavior: 'smooth' }});
  }}
  if (e.key === ' ') {{
    e.preventDefault(); alternarSonido();
  }}
}});

/* boton de sonido: desmutea el video activo y recuerda la eleccion */
function alternarSonido() {{
  sonidoGlobal = !sonidoGlobal;
  slides.forEach(s => {{
    const v = s.querySelector('.vid');
    v.muted = !sonidoGlobal;
    const b = s.querySelector('.sonido');
    b.textContent = sonidoGlobal ? '🔊 Sonido activo' : '🔇 Activar sonido';
    b.classList.toggle('on', sonidoGlobal);
  }});
  const a = slides.find(s => s.classList.contains('activo'));
  if (a) a.querySelector('.vid').play().catch(() => {{}});
}}
slides.forEach(s => s.querySelector('.sonido').onclick = alternarSonido);

/* ver en grande */
slides.forEach(s => {{
  s.querySelector('.ver').onclick = () => {{
    const v = s.querySelector('.vid');
    gvid.src = v.src;
    gvid.muted = !sonidoGlobal;
    grandeTit.textContent = s.dataset.t;
    grande.classList.add('on');
    document.body.style.overflow = 'hidden';
    gvid.play().catch(() => {{}});
  }};
}});

function cerrarGrande() {{
  grande.classList.remove('on');
  gvid.pause();
  gvid.removeAttribute('src');
  gvid.load();
  gestionar();
}}
document.getElementById('cerrar').onclick = cerrarGrande;
grande.addEventListener('click', e => {{ if (e.target === grande) cerrarGrande(); }});
</script></body></html>"""

open(os.path.join(BASE, "index.html"), "w").write(html)
print("feed generado:", len(html), "bytes |", len(items), "slides")
