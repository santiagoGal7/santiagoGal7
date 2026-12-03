// Piezas pequeñas: cabeceras de sección, enlaces de contacto e índice.
import { C, svg, esc, r2 } from '../lib/svg.mjs';

// Lápiz por sección: naranja, azul, ocre y verde se repiten en orden.
// El orden sale de `n` en data.mjs, que nunca se imprime.
export const sectionTone = (n) => [C.accent, C.blue, C.ochre, C.ok][(Number(n) - 1) % 4];

// Ancho aproximado de un texto en Segoe UI semibold, para arrancar la línea tras el título.
const textW = (s, size) => r2(s.length * size * 0.57);

// Cabecera: el título y, a su derecha, una línea de corte de plano (trazo y punto)
// en el lápiz de la sección, que se dibuja una vez y remata en un cuadro macizo.
export function sectionHeader({ id, n, title }) {
  const W = 900;
  const H = 56;
  const tone = sectionTone(n);
  const size = 26;
  const base = 38;
  const ly = 29.5;
  const lx = Math.min(textW(title, size) + 18, W - 120);
  const body = `
  <defs>
    <clipPath id="cut-${id}">
      <rect x="${lx}" y="${ly - 8}" width="${W - lx}" height="16">
        <animate attributeName="width" values="0;${W - lx}" keyTimes="0;1" dur="1.2s" begin=".15s" calcMode="spline" keySplines=".16 1 .3 1" fill="freeze"/>
      </rect>
    </clipPath>
  </defs>
  <text x="0" y="${base}" font-size="${size}" font-weight="600" letter-spacing="-0.4" fill="${C.ink}">${esc(title)}</text>
  <g clip-path="url(#cut-${id})">
    <path d="M${lx} ${ly} H${W - 14}" stroke="${tone}" stroke-width="1.5" stroke-dasharray="22 5 3 5"/>
    <rect x="${W - 8}" y="${ly - 4}" width="8" height="8" fill="${tone}"/>
  </g>
  `;
  return svg({ w: W, h: H, title, body });
}

// Enlace de contacto: una sola línea de texto con subrayado fino, sin caja ni flecha.
// `gap` deja aire transparente a la derecha para que la fila llegue justa a los bordes.
export function button({ value, title = value, w = 290, gap = 0 }) {
  const H = 40;
  const bw = w - gap;
  const body = `
  <text x="0" y="24" font-size="15" font-weight="600" fill="${C.ink}">${esc(value)}</text>
  <path d="M0 33.5 H${bw}" stroke="${C.rule2}"/>
  `;
  return svg({ w, h: H, title, body });
}

// Índice: etiqueta con subrayado en el lápiz de su sección, sin números ni cápsula.
export function navPill({ label, n, w = Math.round(label.length * 7.3 + 34) }) {
  const H = 30;
  const body = `
  <text x="2" y="18" font-size="13" font-weight="500" fill="${C.ink}">${esc(label)}</text>
  <path d="M2 26.5 H${w - 10}" stroke="${sectionTone(n)}"/>
  `;
  return { w, svg: svg({ w, h: H, title: label, body }) };
}

export { r2 };
