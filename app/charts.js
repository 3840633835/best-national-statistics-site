// Canvas charts for StatAtlas. One job: draw line, bar and donut charts
// from plain data arrays. No library, no network: every pixel is drawn here,
// so the site's first load stays small and the charts work offline.
//
// Every chart draws on a <canvas> whose CSS size is set by the page and
// whose pixel size is scaled by devicePixelRatio for crisp lines. Each chart
// draws its own axes, gridlines and labels, and shows the value of the
// nearest point in a tooltip that follows the mouse.

const INK = '#1c2b33';
const GRID = '#e3ddd2';
const AXIS = '#8a8378';
const ACCENT = '#c2410c';
const ACCENT_SOFT = '#e86a33';
const BLUE = '#1d5c7a';
const GREEN = '#2e7d5b';

function setup(canvas) {
  // Pin the canvas's displayed height to its height attribute: with
  // width:100% in CSS the height would otherwise scale with the width and
  // vary by layout, pushing a chart's axis labels below the fold.
  canvas.style.height = canvas.getAttribute('height') + 'px';
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = '12px system-ui, sans-serif';
  return { ctx, w, h };
}

// Nice round axis steps: pick a step from 1/2/5 x 10^k that gives ~4 ticks.
function niceStep(range) {
  const raw = range / 4;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  return step * mag;
}

function axes(ctx, box, yMin, yMax, yLabel) {
  const step = niceStep(yMax - yMin);
  ctx.strokeStyle = GRID;
  ctx.fillStyle = AXIS;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let v = Math.ceil(yMin / step) * step; v <= yMax; v += step) {
    const y = box.y + box.h - ((v - yMin) / (yMax - yMin)) * box.h;
    ctx.beginPath();
    ctx.moveTo(box.x, y);
    ctx.lineTo(box.x + box.w, y);
    ctx.stroke();
    ctx.fillText(yLabel(v), box.x - 8, y);
  }
  ctx.strokeStyle = AXIS;
  ctx.beginPath();
  ctx.moveTo(box.x, box.y + box.h);
  ctx.lineTo(box.x + box.w, box.y + box.h);
  ctx.stroke();
}

// A line chart with points. `points` is [{x: label, y: number, tip: string}].
// `opts` may carry color, yMin, yMax and yLabel (a formatter for tick text).
export function lineChart(canvas, points, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const color = opts.color || ACCENT;
  const ys = points.map((p) => p.y);
  const yMin = opts.yMin ?? Math.min(0, ...ys);
  const yMax = opts.yMax ?? Math.max(...ys) * 1.08;
  const box = { x: 52, y: 12, w: w - 64, h: h - 44 };
  axes(ctx, box, yMin, yMax, opts.yLabel || ((v) => String(v)));
  const xAt = (i) => box.x + (i / (points.length - 1)) * box.w;
  const yAt = (v) => box.y + box.h - ((v - yMin) / (yMax - yMin)) * box.h;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.y));
    else ctx.lineTo(xAt(i), yAt(p.y));
  });
  ctx.stroke();
  ctx.fillStyle = color;
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.y), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = AXIS;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  points.forEach((p, i) => {
    if (i % 2 === 0 || i === points.length - 1) ctx.fillText(p.x, xAt(i), box.y + box.h + 8);
  });
  // Last value, labelled at the end of the line.
  const last = points[points.length - 1];
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(last.tip, Math.min(xAt(points.length - 1) - 60, box.x + box.w - 90), yAt(last.y) - 20);
  ctx.font = '12px system-ui, sans-serif';
  hoverTip(canvas, points, xAt, yAt);
}

// A vertical bar chart. `bars` is [{x: label, y: number, tip: string}].
export function barChart(canvas, bars, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const color = opts.color || BLUE;
  const ys = bars.map((b) => b.y);
  const yMin = 0;
  const yMax = Math.max(...ys) * 1.1;
  const box = { x: 52, y: 12, w: w - 64, h: h - 44 };
  axes(ctx, box, yMin, yMax, opts.yLabel || ((v) => String(v)));
  const slot = box.w / bars.length;
  const barW = Math.min(46, slot * 0.62);
  bars.forEach((b, i) => {
    const x = box.x + i * slot + (slot - barW) / 2;
    const y = box.y + box.h - ((b.y - yMin) / (yMax - yMin)) * box.h;
    ctx.fillStyle = i === bars.length - 1 ? ACCENT : color;
    ctx.fillRect(x, y, barW, box.y + box.h - y);
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.fillText(b.tip, x + barW / 2, y - 4);
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillStyle = AXIS;
    ctx.textBaseline = 'top';
    ctx.fillText(b.x, x + barW / 2, box.y + box.h + 8);
  });
}

// A donut chart. `slices` is [{name, value, color}]; the centre shows the total.
export function donutChart(canvas, slices, centerLabel) {
  const { ctx, w, h } = setup(canvas);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const inner = r * 0.62;
  const total = slices.reduce((s, x) => s + x.value, 0);
  let a = -Math.PI / 2;
  slices.forEach((s) => {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(centerLabel, cx, cy - 8);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = AXIS;
  ctx.fillText('of GDP', cx, cy + 10);
}

// A horizontal bar list, used for age structure and trade partners.
export function hbarList(canvas, rows, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const color = opts.color || GREEN;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const rowH = h / rows.length;
  rows.forEach((r, i) => {
    const y = i * rowH + rowH * 0.28;
    const barW = (r.value / max) * (w - 190);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '13px system-ui, sans-serif';
    ctx.fillText(r.name, 0, y + 9);
    ctx.fillStyle = color;
    ctx.fillRect(150, y, barW, 18);
    // The value label goes after the bar; when the bar is so long that the
    // label would run past the canvas edge, it goes inside the bar's right
    // end in white instead, so it is never clipped.
    ctx.font = 'bold 13px system-ui, sans-serif';
    const tw = ctx.measureText(r.tip).width;
    if (156 + barW + tw > w) {
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'right';
      ctx.fillText(r.tip, 150 + barW - 6, y + 9);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = INK;
      ctx.fillText(r.tip, 156 + barW, y + 9);
    }
    ctx.font = '13px system-ui, sans-serif';
  });
}

// A tooltip that follows the mouse over a line chart's points.
function hoverTip(canvas, points, xAt, yAt) {
  const tip = document.createElement('div');
  tip.className = 'chart-tip';
  tip.hidden = true;
  canvas.parentElement.style.position = 'relative';
  canvas.parentElement.appendChild(tip);
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    let best = 0;
    let bestD = Infinity;
    points.forEach((p, i) => {
      const d = Math.abs(xAt(i) - mx);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    if (bestD > 30) {
      tip.hidden = true;
      return;
    }
    tip.textContent = points[best].tip;
    tip.hidden = false;
    tip.style.left = Math.min(Math.max(xAt(best) - 40, 0), rect.width - 110) + 'px';
    tip.style.top = Math.max(yAt(points[best].y) - 34, 0) + 'px';
  });
  canvas.addEventListener('mouseleave', () => {
    tip.hidden = true;
  });
}
