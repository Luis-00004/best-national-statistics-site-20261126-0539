// Nusantara Data — hand-rolled SVG charts. No libraries, no network: every
// chart is built from plain numbers into an inline SVG string.

const PALETTE = ['#0e3b2e', '#2e8a6a', '#e8a33d', '#2f6f8f', '#b23a2e', '#7a5ea3', '#c97b4a', '#5a7d2a', '#8a6d3b', '#4a6fa5'];
const INK = '#1d2622';
const GRID = '#e2dccb';

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

// Horizontal bar chart. items: [{label, value}], valueLabel formats a value.
export function barChart(items, valueLabel, opts = {}) {
  const width = opts.width || 560;
  const rowH = opts.rowH || 30;
  const labelW = opts.labelW || 150;
  const valW = 64;
  const max = Math.max(...items.map((i) => i.value), 1);
  const height = items.length * rowH + 8;
  const plotW = width - labelW - valW - 12;
  let rows = '';
  items.forEach((item, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, (item.value / max) * plotW);
    const color = PALETTE[i % PALETTE.length];
    rows += `<text x="${labelW - 8}" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${esc(item.label)}</text>`
      + `<rect x="${labelW}" y="${y + 3}" width="${w.toFixed(1)}" height="16" rx="3" fill="${color}"/>`
      + `<text x="${labelW + w + 6}" y="${y + 15}" font-size="12" fill="${INK}">${esc(valueLabel(item.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Bar chart">${rows}</svg>`;
}

// Line chart with dots and value labels. points: [{x (label), y (number)}].
export function lineChart(points, opts = {}) {
  const width = opts.width || 560;
  const height = opts.height || 260;
  const padL = 44, padR = 16, padT = 22, padB = 30;
  const ys = points.map((p) => p.y);
  let min = Math.min(...ys), max = Math.max(...ys);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min || 1;
  min -= span * 0.15; max += span * 0.15;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const xAt = (i) => padL + (points.length === 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
  const yAt = (v) => padT + (1 - (v - min) / (max - min)) * plotH;
  const color = opts.color || '#0e3b2e';
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const y = yAt(v);
    grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#4c5a53">${opts.tick ? opts.tick(v) : v.toFixed(1)}</text>`;
  }
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  let dots = '';
  points.forEach((p, i) => {
    dots += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1.5"/>`
      + `<text x="${xAt(i).toFixed(1)}" y="${(yAt(p.y) - 9).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="bold" fill="${INK}">${opts.tick ? opts.tick(p.y) : p.y}</text>`
      + `<text x="${xAt(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#4c5a53">${esc(p.x)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Line chart">${grid}<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}</svg>`;
}

// Donut chart with a centre label. items: [{label, value}].
export function donutChart(items, centreLabel, opts = {}) {
  const size = opts.size || 240;
  const thick = opts.thick || 34;
  const r = size / 2 - thick / 2 - 4;
  const cx = size / 2, cy = size / 2;
  const total = items.reduce((s, i) => s + i.value, 0) || 1;
  let offset = 0.25; // start at the top
  let arcs = '';
  items.forEach((item, i) => {
    const frac = item.value / total;
    const a0 = offset * Math.PI * 2;
    const a1 = (offset + frac) * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    if (frac > 0.001) {
      arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="${thick}"/>`;
    }
    offset += frac;
  });
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart">${arcs}`
    + `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="bold" fill="${INK}">${esc(centreLabel)}</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#4c5a53">100% total</text></svg>`;
}

// Legend list for a chart, using the same palette order as the charts above.
export function legend(items, valueLabel) {
  return '<div class="legend">' + items.map((item, i) =>
    `<span style="color:${PALETTE[i % PALETTE.length]}">${esc(item.label)} — ${esc(valueLabel(item.value))}</span>`).join('') + '</div>';
}
