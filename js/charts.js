/* =========================================================
   Gráfica de línea sencilla en SVG con tooltip al pasar
   el dedo o el ratón. Sin librerías externas.
   ========================================================= */

const Charts = (() => {
  const fmtDate = (ms) => new Date(ms).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });

  function niceRange(min, max) {
    if (min === max) { min -= 1; max += 1; }
    const pad = (max - min) * 0.12;
    min -= pad; max += pad;
    const span = max - min;
    const step = [0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100].find(s => span / s <= 5) || 100;
    return { min: Math.floor(min / step) * step, max: Math.ceil(max / step) * step, step };
  }

  /**
   * points: [{x: ms, y: número}] ordenados por x
   * opts: { unit: 'kg', goal: número|null, decimals: 1, label: 'Peso' }
   */
  function line(el, points, opts = {}) {
    const unit = opts.unit || '';
    const dec = opts.decimals ?? 1;
    if (!points.length) { el.innerHTML = `<div class="chart-empty">${opts.empty || 'Aún no hay datos para la gráfica.'}</div>`; return; }

    const W = Math.max(280, el.clientWidth || 320), H = opts.height || 200;
    const m = { t: 14, r: 14, b: 26, l: 40 };
    const ys = points.map(p => p.y).concat(opts.goal ? [opts.goal] : []);
    const r = niceRange(Math.min(...ys), Math.max(...ys));
    const x0 = points[0].x, x1 = points[points.length - 1].x;
    const sx = (x) => x1 === x0 ? (m.l + (W - m.r)) / 2 : m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r);
    const sy = (y) => m.t + (r.max - y) / (r.max - r.min) * (H - m.t - m.b);

    let grid = '';
    for (let v = r.min; v <= r.max + 1e-9; v += r.step) {
      grid += `<line class="c-grid" x1="${m.l}" x2="${W - m.r}" y1="${sy(v)}" y2="${sy(v)}"/>` +
        `<text class="c-axis" x="${m.l - 6}" y="${sy(v) + 4}" text-anchor="end">${+v.toFixed(1)}</text>`;
    }
    const ticks = points.length === 1 ? [points[0]] : [points[0], points[points.length - 1]];
    const xlab = ticks.map((p, i) => `<text class="c-axis" x="${sx(p.x)}" y="${H - 6}" text-anchor="${points.length === 1 ? 'middle' : i ? 'end' : 'start'}">${fmtDate(p.x)}</text>`).join('');
    const goal = opts.goal ? `<line class="c-goal" x1="${m.l}" x2="${W - m.r}" y1="${sy(opts.goal)}" y2="${sy(opts.goal)}"/><text class="c-axis" x="${W - m.r}" y="${sy(opts.goal) - 5}" text-anchor="end">Objetivo ${opts.goal} ${unit}</text>` : '';
    const path = points.map((p, i) => `${i ? 'L' : 'M'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');
    const area = points.length > 1 ? `<path class="c-area" d="${path} L${sx(x1)},${H - m.b} L${sx(x0)},${H - m.b} Z"/>` : '';
    const dots = points.length <= 40 ? points.map(p => `<circle class="c-dot" cx="${sx(p.x)}" cy="${sy(p.y)}" r="4"/>`).join('') : '';
    const last = points[points.length - 1];

    el.innerHTML = `<div class="chart-wrap">
      <svg class="chart" viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${opts.label || 'Gráfica'}">
        ${grid}${goal}${area}<path class="c-line" d="${path}"/>${dots}
        <circle class="c-dot c-last" cx="${sx(last.x)}" cy="${sy(last.y)}" r="5"/>
        ${xlab}
        <g class="c-hover" visibility="hidden"><line class="c-cross" y1="${m.t}" y2="${H - m.b}"/><circle class="c-dot c-focus" r="6"/></g>
        <rect class="c-hit" x="${m.l}" y="0" width="${W - m.l - m.r}" height="${H}" fill="transparent"/>
      </svg>
      <div class="c-tip" hidden></div>
    </div>`;

    const svg = el.querySelector('svg'), hover = el.querySelector('.c-hover'), tip = el.querySelector('.c-tip');
    const cross = hover.querySelector('line'), focus = hover.querySelector('circle');
    const move = (ev) => {
      const rect = svg.getBoundingClientRect();
      const px = (ev.clientX - rect.left) * (W / rect.width);
      let best = points[0], bd = Infinity;
      for (const p of points) { const d = Math.abs(sx(p.x) - px); if (d < bd) { bd = d; best = p; } }
      const cx = sx(best.x), cy = sy(best.y);
      cross.setAttribute('x1', cx); cross.setAttribute('x2', cx);
      focus.setAttribute('cx', cx); focus.setAttribute('cy', cy);
      hover.setAttribute('visibility', 'visible');
      tip.hidden = false;
      tip.innerHTML = `<strong>${best.y.toFixed(dec)} ${unit}</strong><span>${fmtDate(best.x)}${best.note ? ' · ' + best.note : ''}</span>`;
      const left = cx / W * rect.width;
      tip.style.left = Math.min(Math.max(left, 60), rect.width - 60) + 'px';
      tip.style.top = Math.max(cy / H * rect.height - 52, 0) + 'px';
    };
    const leave = () => { hover.setAttribute('visibility', 'hidden'); tip.hidden = true; };
    const hit = el.querySelector('.c-hit');
    hit.addEventListener('pointermove', move);
    hit.addEventListener('pointerdown', move);
    hit.addEventListener('pointerleave', leave);
  }

  return { line };
})();
