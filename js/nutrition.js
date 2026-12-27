/* =========================================================
   MyFitString · Nutrición
   Registro diario de comidas con calorías y macros.
   - Foto del plato → estimación con la API de Claude (visión).
   - Descripción en texto → misma estimación sin foto.
   - Entrada manual, siempre disponible y sin conexión.
   La clave de la API se guarda solo en este navegador y
   NO se incluye en las copias de seguridad.
   Usa utilidades globales de app.js ($, esc, header, modal…),
   que ya existen cuando se pinta cualquier vista.
   ========================================================= */

const Nutri = (() => {
  /* ---------------- Constantes ---------------- */
  const MEAL_TYPES = {
    desayuno: { label: 'Desayuno', icon: '☕' },
    comida: { label: 'Comida', icon: '🍽️' },
    merienda: { label: 'Merienda', icon: '🍎' },
    cena: { label: 'Cena', icon: '🌙' },
    snack: { label: 'Picoteo', icon: '🥜' }
  };
  const MODELS = {
    'claude-opus-5-5': 'Opus 5.5 · más precisa (~0,03 $/foto)',
    'claude-sonnet-5-5': 'Sonnet 5.5 · equilibrada (~0,015 $/foto)',
    'claude-haiku-5-5': 'Haiku 5.5 · barata y rápida (~0,001 $/foto)'
  };
  const DEFAULT_MODEL = 'claude-opus-5-5';
  const KEY_LS = 'mfs_ai_key';       // clave de la API (fuera de la copia de seguridad)
  const MODEL_LS = 'mfs_ai_model';
  const THUMB_DAYS = 60;             // días que se conservan las miniaturas de las fotos

  const aiKey = () => localStorage.getItem(KEY_LS) || '';
  const aiModel = () => { const m = localStorage.getItem(MODEL_LS); return MODELS[m] ? m : DEFAULT_MODEL; };

  const r0 = (n) => Math.round(+n || 0);
  const r1 = (n) => Math.round((+n || 0) * 10) / 10;
  const nowHM = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  function typeByHour(h = new Date().getHours() + new Date().getMinutes() / 60) {
    if (h < 11) return 'desayuno'; if (h < 16) return 'comida'; if (h < 19.5) return 'merienda'; if (h < 23) return 'cena'; return 'snack';
  }
  const shiftISO = (iso, days) => { const d = new Date(isoToMs(iso)); d.setDate(d.getDate() + days); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const totals = (list) => list.reduce((t, m) => ({ kcal: t.kcal + (+m.kcal || 0), p: t.p + (+m.p || 0), c: t.c + (+m.c || 0), f: t.f + (+m.f || 0) }), { kcal: 0, p: 0, c: 0, f: 0 });

  /* Guarda una comida; si el navegador se queda sin espacio, la guarda sin miniatura.
     Además quita las miniaturas de comidas antiguas para no llenar el almacenamiento. */
  function persistMeal(m) {
    const limit = shiftISO(todayISO(), -THUMB_DAYS);
    for (const x of Store.meals()) if (x.thumb && x.date < limit) delete x.thumb;
    try { return Store.saveMeal(m); }
    catch (e) {
      delete m.thumb;
      try { Store.save(); } catch (e2) { toast('No queda espacio en el navegador'); }
      return m;
    }
  }

  /* ======================================================
     IMÁGENES: se reducen antes de enviarlas (más rápido y barato)
     ====================================================== */
  function loadImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('No se pudo leer la imagen')); };
      img.src = url;
    });
  }
  function toJpeg(img, maxSide, quality, square = false) {
    let w = img.naturalWidth, h = img.naturalHeight, sx = 0, sy = 0, sw = w, sh = h;
    if (square) { const s = Math.min(w, h); sx = (w - s) / 2; sy = (h - s) / 2; sw = sh = s; w = h = s; }
    const k = Math.min(1, maxSide / Math.max(w, h));
    const c = document.createElement('canvas');
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', quality);
  }

  /* ======================================================
     API DE CLAUDE (llamada directa desde el navegador)
     ====================================================== */
  const SYSTEM = `Eres un nutricionista experto en estimar raciones a partir de fotos y descripciones de comida, con especial conocimiento de la cocina española.
Tu tarea: identificar cada alimento del plato, estimar su cantidad en gramos (o ml) y calcular calorías y macronutrientes (proteínas, hidratos de carbono y grasas, en gramos) de la cantidad estimada.
Pautas:
- Usa referencias visuales (tamaño del plato, cubiertos, manos, envases) para estimar las raciones. Si no hay referencias, asume un plato llano de 26 cm.
- Ten en cuenta el aceite, salsas, rebozados y aliños visibles o habituales en esa preparación; añádelos como alimento aparte cuando aporten calorías relevantes.
- Si el usuario da información (cantidades, ingredientes, marca, "sin aceite"…), prevalece sobre lo que veas.
- Separa los alimentos de forma útil para editarlos después (p. ej. "Arroz blanco cocido", "Pechuga de pollo a la plancha", "Aceite de oliva").
- Los valores deben ser coherentes: kcal ≈ 4·proteínas + 4·hidratos + 9·grasas (+7·alcohol si lo hay).
- Si la imagen no muestra comida o bebida, devuelve es_comida = false y la lista de alimentos vacía.
- Escribe los nombres y las notas en español. En "notas" indica en una frase breve qué has supuesto y qué conviene revisar.`;

  const SCHEMA = {
    type: 'object', additionalProperties: false,
    required: ['es_comida', 'plato', 'items', 'confianza', 'notas'],
    properties: {
      es_comida: { type: 'boolean' },
      plato: { type: 'string', description: 'Nombre corto del plato o comida' },
      items: {
        type: 'array',
        items: {
          type: 'object', additionalProperties: false,
          required: ['nombre', 'gramos', 'kcal', 'proteinas', 'carbohidratos', 'grasas'],
          properties: {
            nombre: { type: 'string' }, gramos: { type: 'number' }, kcal: { type: 'number' },
            proteinas: { type: 'number' }, carbohidratos: { type: 'number' }, grasas: { type: 'number' }
          }
        }
      },
      confianza: { type: 'string', enum: ['alta', 'media', 'baja'] },
      notas: { type: 'string' }
    }
  };

  class AIError extends Error { constructor(msg, code) { super(msg); this.code = code; } }

  async function analyze({ image, text }) {
    const key = aiKey();
    if (!key) throw new AIError('Falta la clave de la API de Claude. Añádela en Ajustes.', 'nokey');
    if (!navigator.onLine) throw new AIError('Sin conexión. Puedes apuntar la comida a mano.', 'offline');
    const model = aiModel();
    const content = [];
    if (image) content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: image.split(',')[1] } });
    content.push({
      type: 'text',
      text: image
        ? `Estima las calorías y macros de esta comida.${text ? `\nInformación del usuario: ${text}` : ''}`
        : `Estima las calorías y macros de esta comida descrita por el usuario: ${text}`
    });
    const body = {
      model, max_tokens: 8000, system: SYSTEM,
      messages: [{ role: 'user', content }],
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } }
    };
    const headers = {
      'content-type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2026-10-21',
      'anthropic-dangerous-direct-browser-access': 'true'
    };
    // Si el modelo rechaza la petición por sus filtros de seguridad, el servidor reintenta con otro modelo.
    if (model !== 'claude-haiku-5-5') { body.fallbacks = 'default'; headers['anthropic-beta'] = 'server-side-fallback-2026-07-01'; }

    let res;
    try { res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers, body: JSON.stringify(body) }); }
    catch (e) { throw new AIError('No se pudo conectar con la API de Claude. Revisa la conexión.', 'network'); }
    let data = null;
    try { data = await res.json(); } catch (e) { /* respuesta sin JSON */ }
    if (!res.ok) {
      const msg = data && data.error && data.error.message || '';
      if (res.status === 401) throw new AIError('La clave de la API no es válida. Revísala en Ajustes.', 'auth');
      if (res.status === 403) throw new AIError('Tu clave no tiene permiso para usar este modelo.', 'perm');
      if (res.status === 429) throw new AIError('Demasiadas peticiones o sin saldo en la cuenta de la API. Prueba en un rato.', 'rate');
      if (res.status === 529 || res.status >= 500) throw new AIError('La API de Claude está saturada ahora mismo. Inténtalo de nuevo.', 'server');
      throw new AIError('Error de la API: ' + (msg || res.status), 'api');
    }
    if (data.stop_reason === 'refusal') throw new AIError('Claude no ha podido analizar esta imagen.', 'refusal');
    if (data.stop_reason === 'max_tokens') throw new AIError('La respuesta se cortó. Inténtalo de nuevo.', 'cut');
    const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    let out;
    try { out = JSON.parse(txt); } catch (e) { throw new AIError('Respuesta inesperada de la API.', 'parse'); }
    if (!out.es_comida || !out.items || !out.items.length) throw new AIError('No se ha reconocido comida en la imagen.', 'nofood');
    return out;
  }

  /* Comprueba la clave sin gastar tokens (lista de modelos) */
  async function testKey(key) {
    const res = await fetch('https://api.anthropic.com/v1/models?limit=1', {
      headers: { 'x-api-key': key, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' }
    });
    return res.ok;
  }

  /* ======================================================
     BORRADOR que se edita en la pantalla de comida
     ====================================================== */
  let draft = null;
  const newItem = (o = {}) => ({ nombre: '', gramos: 0, kcal: 0, p: 0, c: 0, f: 0, ...o });
  function draftFromAI(out, extra) {
    return {
      date: extra.date, time: nowHM(), type: extra.type, name: out.plato || 'Comida',
      items: out.items.map(i => 'p' in i ? i : newItem({ nombre: i.nombre, gramos: r0(i.gramos), kcal: +i.kcal || 0, p: +i.proteinas || 0, c: +i.carbohidratos || 0, f: +i.grasas || 0 })),
      source: extra.image ? 'foto' : 'texto', thumb: extra.thumb || null, confidence: out.confianza || null, note: out.notas || '', hint: extra.text || ''
    };
  }

  /* ======================================================
     VISTA: DÍA DE NUTRICIÓN
     ====================================================== */
  function viewNutrition(dateArg) {
    const date = /^\d{4}-\d{2}-\d{2}$/.test(dateArg || '') ? dateArg : todayISO();
    const today = todayISO(), isToday = date === today;
    header('Nutrición');
    const st = Store.settings();
    const list = Store.meals(date), t = totals(list);
    const goal = st.kcalGoal;
    const dayLabel = isToday ? 'Hoy' : date === shiftISO(today, -1) ? 'Ayer' : fmtDate(isoToMs(date), { weekday: 'long', day: 'numeric', month: 'long' });

    const pct = goal ? Math.min(1, t.kcal / goal) : 0, R = 52, C = 2 * Math.PI * R;
    const over = goal && t.kcal > goal;
    const ring = `<svg class="kcal-ring ${over ? 'over' : ''}" viewBox="0 0 128 128" aria-hidden="true">
      <circle cx="64" cy="64" r="${R}" class="rg-bg"/>
      <circle cx="64" cy="64" r="${R}" class="rg-fg" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}" transform="rotate(-90 64 64)"/></svg>`;
    const macro = (k, label, val, g) => `<div class="macro m-${k}"><div class="macro-top"><span>${label}</span><span class="mono">${r0(val)}${g ? ` / ${r0(g)}` : ''} g</span></div>
      <div class="bar"><div style="width:${g ? Math.min(100, val / g * 100) : 0}%"></div></div></div>`;

    const groups = Object.keys(MEAL_TYPES).map(type => {
      const ms = list.filter(m => m.type === type); if (!ms.length) return '';
      const gt = totals(ms);
      return `<div class="sec-title meal-head"><span>${MEAL_TYPES[type].icon} ${MEAL_TYPES[type].label}</span><span class="mono">${r0(gt.kcal)} kcal</span></div>
        <div class="list">${ms.map(m => `<a class="row meal-row" href="#/comida/${m.id}">
          ${m.thumb ? `<img class="meal-thumb" src="${m.thumb}" alt="">` : `<span class="meal-thumb ph">${MEAL_TYPES[m.type]?.icon || '🍽️'}</span>`}
          <span class="grow"><strong>${esc(m.name)}</strong><small>${esc(m.time)} · P ${r0(m.p)} · H ${r0(m.c)} · G ${r0(m.f)}${m.source === 'foto' ? ' · 📷' : ''}</small></span>
          <span class="meal-kcal mono">${r0(m.kcal)}<small>kcal</small></span></a>`).join('')}</div>`;
    }).join('');

    // Comidas recientes para repetir con un toque
    const seen = new Set(), recent = [];
    for (const m of Store.meals().reverse()) {
      const k = m.name.trim().toLowerCase(); if (seen.has(k)) continue; seen.add(k); recent.push(m); if (recent.length >= 8) break;
    }

    app.innerHTML = `
      <div class="day-nav">
        <button class="icon-btn" data-day="-1" aria-label="Día anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <label class="day-label"><span class="cap">${esc(dayLabel)}</span><input type="date" id="nDate" value="${date}" max="${today}"></label>
        <button class="icon-btn" data-day="1" aria-label="Día siguiente" ${isToday ? 'disabled' : ''}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
      <div class="card kcal-card">
        <div class="kcal-top">
          <div class="ring-wrap">${ring}<div class="ring-txt"><strong class="mono">${r0(t.kcal)}</strong><small>kcal</small></div></div>
          <div class="kcal-info">
            ${goal ? `<small class="muted">Objetivo ${r0(goal)} kcal</small><strong class="${over ? 'danger-text' : ''}">${over ? `${r0(t.kcal - goal)} kcal de más` : `Te quedan ${r0(goal - t.kcal)} kcal`}</strong>`
              : `<small class="muted">Sin objetivo diario</small><strong>${list.length} comida${list.length === 1 ? '' : 's'}</strong>`}
            <button class="btn sm ghost" id="goalsBtn">${goal ? 'Cambiar objetivos' : 'Fijar objetivos'}</button>
          </div>
        </div>
        ${macro('p', 'Proteínas', t.p, st.proteinGoal)}${macro('c', 'Hidratos', t.c, st.carbsGoal)}${macro('f', 'Grasas', t.f, st.fatGoal)}
      </div>
      <div class="add-meal">
        <label class="btn primary lg add-photo">📷 Foto del plato<input type="file" id="nPhoto" accept="image/*" hidden></label>
        <div class="btn-row">
          <button class="btn ghost" id="nText">✍️ Describir</button>
          <button class="btn ghost" id="nManual">➕ A mano</button>
          <button class="btn ghost" id="nPaste">📋 Pegar de Claude</button>
        </div>
        ${aiKey() ? '' : '<p class="muted small center">Sin clave de la API: la foto se analiza en la app de Claude y aquí pegas su respuesta. <a class="link" href="#/ajustes">Más opciones</a></p>'}
      </div>
      ${recent.length ? `<div class="sec-title">Repetir</div><div class="chips scroll" id="nRecent">${recent.map(m => `<button class="chip" data-rep="${m.id}">${esc(m.name)} · ${r0(m.kcal)}</button>`).join('')}</div>` : ''}
      ${groups || '<div class="empty small">Aún no has apuntado nada este día.</div>'}
      <div class="card">
        <div class="section-head"><h3>Últimos 7 días</h3><span class="muted small" id="wkAvg"></span></div>
        <div id="nWeek"></div>
      </div>`;

    drawWeek($('#nWeek'), date, goal);
    app.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { location.hash = '#/nutricion/' + shiftISO(date, +b.dataset.day); });
    $('#nDate').onchange = (e) => { if (e.target.value) location.hash = '#/nutricion/' + e.target.value; };
    $('#goalsBtn').onclick = editGoals;
    $('#nPhoto').onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) photoFlow(f, date); };
    $('#nText').onclick = () => textFlow(date);
    $('#nPaste').onclick = () => pasteFlow(date);
    $('#nManual').onclick = () => { draft = { date, time: isToday ? nowHM() : '14:00', type: isToday ? typeByHour() : 'comida', name: '', items: [newItem()], source: 'manual' }; location.hash = '#/comida/nueva'; };
    if ($('#nRecent')) $('#nRecent').onclick = (e) => {
      const b = e.target.closest('[data-rep]'); if (!b) return;
      const src = Store.meal(b.dataset.rep); if (!src) return;
      const copy = JSON.parse(JSON.stringify(src)); delete copy.id; delete copy.thumb;
      Object.assign(copy, { date, time: isToday ? nowHM() : src.time, type: isToday ? typeByHour() : src.type });
      persistMeal(copy); toast(`${src.name} añadido`); router();
    };
  }

  /* Barras de los últimos 7 días (SVG sencillo) */
  function drawWeek(el, endDate, goal) {
    const days = Array.from({ length: 7 }, (_, i) => shiftISO(endDate, i - 6));
    const vals = days.map(d => totals(Store.meals(d)).kcal);
    const logged = vals.filter(v => v > 0);
    $('#wkAvg').textContent = logged.length ? `Media ${r0(logged.reduce((a, b) => a + b, 0) / logged.length)} kcal/día` : '';
    const W = 320, H = 150, m = { t: 12, b: 22, l: 6, r: 6 };
    const max = Math.max(goal || 0, ...vals, 500) * 1.1;
    const bw = (W - m.l - m.r) / 7;
    const y = (v) => H - m.b - v / max * (H - m.t - m.b);
    const bars = vals.map((v, i) => {
      const x = m.l + i * bw + bw * .18, w = bw * .64, h = H - m.b - y(v);
      const cls = goal && v > goal * 1.05 ? 'over' : days[i] === endDate ? 'sel' : '';
      return `<rect class="wk-bar ${cls}" x="${x}" y="${y(v)}" width="${w}" height="${Math.max(h, v ? 2 : 0)}" rx="4"/>
        ${v ? `<text class="c-axis" x="${x + w / 2}" y="${y(v) - 3}" text-anchor="middle">${r0(v)}</text>` : ''}
        <text class="c-axis" x="${x + w / 2}" y="${H - 6}" text-anchor="middle">${new Date(isoToMs(days[i])).toLocaleDateString('es-ES', { weekday: 'narrow' })}</text>`;
    }).join('');
    const gl = goal ? `<line class="c-goal" x1="${m.l}" x2="${W - m.r}" y1="${y(goal)}" y2="${y(goal)}"/>` : '';
    el.innerHTML = `<svg class="chart wk-chart" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Calorías de los últimos 7 días">${gl}${bars}</svg>`;
  }

  async function editGoals() {
    const st = Store.settings();
    const w = Store.weights(), lastKg = w.length ? w[w.length - 1].kg : null;
    const v = await modal({
      title: 'Objetivos diarios',
      body: `<label>Calorías (kcal)<input class="input" id="gK" inputmode="numeric" value="${st.kcalGoal || ''}" placeholder="p. ej. 2200"></label>
        <div class="ed-grid">
          <label>Proteínas (g)<input class="input" id="gP" inputmode="numeric" value="${st.proteinGoal || ''}" placeholder="${lastKg ? r0(lastKg * 1.8) : '140'}"></label>
          <label>Hidratos (g)<input class="input" id="gC" inputmode="numeric" value="${st.carbsGoal || ''}"></label>
          <label>Grasas (g)<input class="input" id="gF" inputmode="numeric" value="${st.fatGoal || ''}"></label>
        </div>
        <p class="muted small">Deja vacío lo que no quieras controlar.${lastKg ? ` Para entrenar fuerza se suele recomendar 1,6–2,2 g de proteína por kg (con ${fmtNum(lastKg)} kg: ${r0(lastKg * 1.6)}–${r0(lastKg * 2.2)} g).` : ''}</p>`,
      actions: [{ label: 'Cancelar', value: null, cls: 'ghost' }, { label: 'Guardar', cls: 'primary', value: (r) => ({ k: num($('#gK', r).value), p: num($('#gP', r).value), c: num($('#gC', r).value), f: num($('#gF', r).value) }) }]
    });
    if (!v) return;
    Store.setSetting('kcalGoal', v.k || null); Store.setSetting('proteinGoal', v.p || null);
    Store.setSetting('carbsGoal', v.c || null); Store.setSetting('fatGoal', v.f || null);
    router();
  }

  /* ======================================================
     FLUJOS: foto y descripción
     ====================================================== */
  function typeChips(sel) {
    return `<div class="chips" id="mType">${Object.entries(MEAL_TYPES).map(([k, v]) => `<button type="button" class="chip ${k === sel ? 'on' : ''}" data-t="${k}">${v.icon} ${v.label}</button>`).join('')}</div>`;
  }
  function bindTypeChips(root, onPick) {
    $('#mType', root).addEventListener('click', e => {
      const b = e.target.closest('[data-t]'); if (!b) return;
      $$('#mType .chip', root).forEach(c => c.classList.toggle('on', c === b)); onPick(b.dataset.t);
    });
  }

  async function photoFlow(file, date) {
    if (!aiKey()) return claudeAppPhoto(file, date);
    let img;
    try { img = await loadImage(file); } catch (e) { toast('No se pudo abrir la foto'); return; }
    const image = toJpeg(img, 1024, .82), thumb = toJpeg(img, 112, .6, true);
    let type = date === todayISO() ? typeByHour() : 'comida';
    const text = await modal({
      title: 'Analizar plato',
      body: `<img class="meal-preview" src="${image}" alt="Foto del plato">${typeChips(type)}
        <label>Detalles opcionales<textarea class="input" id="mHint" rows="2" placeholder="p. ej. 150 g de pollo, poco aceite, pan integral"></textarea></label>`,
      actions: [{ label: 'Cancelar', value: null, cls: 'ghost' }, { label: 'Calcular calorías', cls: 'primary', value: (r) => $('#mHint', r).value.trim() }],
      onOpen: (root) => bindTypeChips(root, t => type = t)
    });
    if (text == null) return;
    runAnalysis({ image, thumb, text, date, type });
  }

  async function textFlow(date) {
    const noKey = !aiKey();
    let type = date === todayISO() ? typeByHour() : 'comida';
    const text = await modal({
      title: 'Describe lo que has comido',
      body: `${typeChips(type)}<textarea class="input" id="mDesc" rows="4" placeholder="p. ej. Un plato de lentejas con chorizo, una barra de pan pequeña y una manzana"></textarea>`,
      actions: [{ label: 'Cancelar', value: null, cls: 'ghost' }, {
        label: noKey ? 'Copiar y abrir Claude' : 'Calcular calorías', cls: 'primary',
        value: (r) => { const v = $('#mDesc', r).value.trim(); if (noKey) sendToClaudeApp({ text: v, date, type }); return v; },
        validate: (r) => { if (!$('#mDesc', r).value.trim()) { toast('Escribe qué has comido'); return false; } return true; }
      }],
      onOpen: (root) => { bindTypeChips(root, t => type = t); setTimeout(() => $('#mDesc', root).focus(), 50); }
    });
    if (!text || noKey) return;
    runAnalysis({ text, date, type });
  }

  async function runAnalysis(opts) {
    const root = $('#modalRoot');
    root.innerHTML = `<div class="modal-back"><div class="modal analyzing" role="status">
      ${opts.image ? `<img class="meal-preview" src="${opts.image}" alt="">` : ''}
      <div class="spinner"></div><p>Calculando calorías…</p><p class="muted small">Suele tardar unos segundos.</p></div></div>`;
    try {
      const out = await analyze(opts);
      root.innerHTML = '';
      draft = draftFromAI(out, opts);
      if (location.hash === '#/comida/nueva') router(); else location.hash = '#/comida/nueva';
    } catch (err) {
      root.innerHTML = '';
      const v = await modal({
        title: 'No se pudo calcular',
        body: `<p>${esc(err.message)}</p>`,
        actions: [{ label: 'A mano', value: 'manual', cls: 'ghost' }].concat(
          ['auth', 'nokey', 'perm'].includes(err.code) ? [{ label: 'Ir a Ajustes', value: 'settings', cls: 'primary' }]
            : ['nofood', 'refusal'].includes(err.code) ? [{ label: 'Cerrar', value: null, cls: 'primary' }]
              : [{ label: 'Reintentar', value: 'retry', cls: 'primary' }])
      });
      if (v === 'retry') runAnalysis(opts);
      else if (v === 'settings') location.hash = '#/ajustes';
      else if (v === 'manual') {
        draft = { date: opts.date, time: nowHM(), type: opts.type, name: '', items: [newItem({ nombre: opts.image ? '' : opts.text.slice(0, 60) })], source: 'manual', thumb: opts.thumb || null };
        location.hash = '#/comida/nueva';
      }
    }
  }

  /* ======================================================
     SIN CLAVE: con la app de Claude (incluida en la suscripción)
     1) Se comparte la foto (o se copian las instrucciones) a Claude.
     2) Claude responde con un JSON.
     3) Se copia su respuesta y se pega aquí → formulario relleno.
     ====================================================== */
  const APP_PROMPT = `Eres mi nutricionista. Analiza la foto (o la descripción) de mi comida y estima cada alimento: cantidad en gramos, calorías y macros (proteínas, hidratos y grasas, en gramos). Usa el tamaño del plato y los cubiertos como referencia, y cuenta el aceite, las salsas y los aliños como alimentos aparte. Si te doy detalles, prevalecen sobre lo que veas.
Responde SOLO con este JSON, sin texto antes ni después:
{"plato":"nombre corto","items":[{"nombre":"Arroz blanco cocido","gramos":200,"kcal":260,"proteinas":5.4,"carbohidratos":56,"grasas":0.6}],"confianza":"alta | media | baja","notas":"qué has supuesto"}`;
  const PENDING_LS = 'mfs_pending_meal';

  function copyText(t) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(() => true, () => legacyCopy(t)); } catch (e) { /* sigue */ }
    return Promise.resolve(legacyCopy(t));
  }
  function legacyCopy(t) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* nada */ }
    ta.remove(); return ok;
  }
  const promptWith = (text) => APP_PROMPT + (text ? `\n\nDetalles: ${text}` : '');
  function dataURLtoFile(dataURL, name) {
    const [head, b64] = dataURL.split(','), bin = atob(b64), arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new File([arr], name, { type: head.match(/:(.*?);/)[1] });
  }
  function openClaude() { window.open('https://claude.ai/new', '_blank', 'noopener'); }

  /* Se llama dentro del clic del usuario (requisito de compartir y del portapapeles) */
  function sendToClaudeApp({ text, date, type, thumb = null, file = null, share = false }) {
    localStorage.setItem(PENDING_LS, JSON.stringify({ date, type, thumb, text: text || '', at: Date.now() }));
    const prompt = promptWith(text);
    copyText(prompt);
    if (share && file) {
      navigator.share({ files: [file], text: prompt }).catch(err => { if (err && err.name !== 'AbortError') { toast('No se pudo compartir. Abre Claude y adjunta la foto.'); openClaude(); } });
    } else openClaude();
    setTimeout(() => toast('Instrucciones copiadas. Cuando Claude responda, copia su respuesta y pulsa 📋 Pegar de Claude'), 300);
  }

  async function claudeAppPhoto(file, date) {
    let img;
    try { img = await loadImage(file); } catch (e) { toast('No se pudo abrir la foto'); return; }
    const image = toJpeg(img, 1280, .85), thumb = toJpeg(img, 112, .6, true);
    const shareFile = dataURLtoFile(image, 'plato.jpg');
    const canShare = !!(navigator.canShare && navigator.canShare({ files: [shareFile] }));
    let type = date === todayISO() ? typeByHour() : 'comida';
    const get = (r) => ({ text: $('#mHint', r).value.trim(), date, type, thumb, file: shareFile });
    await modal({
      title: 'Analizar con la app de Claude',
      body: `<img class="meal-preview" src="${image}" alt="Foto del plato">${typeChips(type)}
        <label>Detalles opcionales<textarea class="input" id="mHint" rows="2" placeholder="p. ej. 150 g de pollo, poco aceite"></textarea></label>
        <ol class="steps small">
          ${canShare ? '<li><strong>Compartir con Claude</strong> y elige la app de Claude. Las instrucciones también se copian: si no aparecen en el chat, pégalas.</li>'
            : '<li><strong>Copiar y abrir Claude</strong>: se copian las instrucciones. En Claude, adjunta esta foto y pega el texto.</li>'}
          <li>Cuando responda, mantén pulsada su respuesta y cópiala.</li>
          <li>Vuelve aquí y pulsa <strong>📋 Pegar de Claude</strong>.</li>
        </ol>
        <p class="muted small">Sin clave de la API: usa tu suscripción de Claude.${aiKey() ? '' : ' Para que se haga solo, añade una clave en <a class="link" href="#/ajustes">Ajustes</a>.'}</p>`,
      actions: [{ label: 'Cancelar', value: null, cls: 'ghost' }].concat(canShare
        ? [{ label: 'Copiar y abrir', cls: 'ghost', value: (r) => { sendToClaudeApp(get(r)); return 1; } }, { label: 'Compartir con Claude', cls: 'primary', value: (r) => { sendToClaudeApp({ ...get(r), share: true }); return 1; } }]
        : [{ label: 'Copiar y abrir Claude', cls: 'primary', value: (r) => { sendToClaudeApp(get(r)); return 1; } }]),
      onOpen: (root) => bindTypeChips(root, t => type = t)
    });
  }

  /* Lee la respuesta de Claude: JSON (con o sin ```), o líneas con kcal y macros */
  function parseClaudeText(txt) {
    let s = String(txt || '').trim();
    const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i); if (fence) s = fence[1].trim();
    let obj = null;
    for (const [a, b] of [['{', '}'], ['[', ']']]) {
      const i = s.indexOf(a), j = s.lastIndexOf(b);
      if (i >= 0 && j > i) { try { obj = JSON.parse(s.slice(i, j + 1)); break; } catch (e) { /* prueba lo siguiente */ } }
    }
    const pick = (o, keys) => { for (const k of Object.keys(o)) if (keys.includes(k.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''))) return o[k]; };
    const n = (v) => num(typeof v === 'string' ? v.replace(/[^\d.,-]/g, '') : v) || 0;
    if (obj) {
      const list = Array.isArray(obj) ? obj : pick(obj, ['items', 'alimentos', 'foods', 'ingredientes']) || [];
      const items = (Array.isArray(list) ? list : []).filter(x => x && typeof x === 'object').map(x => newItem({
        nombre: String(pick(x, ['nombre', 'name', 'alimento', 'food']) || 'Alimento'),
        gramos: n(pick(x, ['gramos', 'g', 'cantidad_g', 'grams', 'cantidad', 'peso', 'ml'])),
        kcal: n(pick(x, ['kcal', 'calorias', 'calories', 'energia'])),
        p: n(pick(x, ['proteinas', 'proteina', 'protein', 'proteins', 'p'])),
        c: n(pick(x, ['carbohidratos', 'hidratos', 'carbs', 'carbohydrates', 'hc', 'c'])),
        f: n(pick(x, ['grasas', 'grasa', 'fat', 'fats', 'lipidos', 'g_grasa', 'f']))
      })).filter(it => it.kcal || it.p || it.c || it.f);
      if (items.length) {
        const conf = String(pick(obj, ['confianza', 'confidence']) || '').toLowerCase();
        return { plato: String(pick(obj, ['plato', 'nombre', 'name', 'dish', 'comida']) || ''), items, confianza: ['alta', 'media', 'baja'].includes(conf) ? conf : null, notas: String(pick(obj, ['notas', 'nota', 'notes']) || '') };
      }
    }
    // Texto libre: una línea por alimento con sus kcal
    const NUM = '(\\d+(?:[.,]\\d+)?)';
    const grab = (line, re) => { const m = line.match(re); return m ? num(m[m.length - 1]) || 0 : 0; };
    const items = [];
    for (let line of String(txt || '').split(/\n/)) {
      line = line.replace(/^[\s*•·\-–\d.)|]+(?=\D)/, '').replace(/\*\*/g, '').trim();
      if (!/kcal|calor/i.test(line) || /^total/i.test(line)) continue;
      const kcal = grab(line, new RegExp(NUM + '\\s*(?:kcal|calor[ií]as)', 'i')) || grab(line, new RegExp('(?:kcal|calor[ií]as)\\s*[:=]?\\s*' + NUM, 'i'));
      if (!kcal) continue;
      const nombre = line.split(/[:(|–—]|\s-\s|\d/)[0].trim() || 'Alimento';
      items.push(newItem({
        nombre, kcal,
        gramos: grab(line, new RegExp(NUM + '\\s*(?:g|gr|gramos|ml)\\b', 'i')),
        p: grab(line, new RegExp('(?:[Pp]rote[ií]nas?|[Pp]rot\\.?|\\bP)\\s*[:=]?\\s*' + NUM)) || grab(line, new RegExp(NUM + '\\s*g\\s*(?:de\\s*)?prote', 'i')),
        c: grab(line, new RegExp('(?:[Hh]idratos|[Cc]arbohidratos|[Cc]arbs|\\bHC?\\b|\\bC)\\s*[:=]?\\s*' + NUM)) || grab(line, new RegExp(NUM + '\\s*g\\s*(?:de\\s*)?(?:hidratos|carbo)', 'i')),
        f: grab(line, new RegExp('(?:[Gg]rasas?|[Ff]at|\\bG|\\bF)\\s*[:=]?\\s*' + NUM)) || grab(line, new RegExp(NUM + '\\s*g\\s*(?:de\\s*)?grasa', 'i'))
      }));
    }
    return items.length ? { plato: '', items, confianza: null, notas: '' } : null;
  }

  async function pasteFlow(date) {
    let pending = null;
    try { pending = JSON.parse(localStorage.getItem(PENDING_LS)); } catch (e) { /* nada */ }
    if (pending && Date.now() - pending.at > 6 * 3600 * 1000) pending = null;
    let parsed = null;
    const v = await modal({
      title: 'Pegar respuesta de Claude',
      body: `${pending && pending.thumb ? `<div class="paste-top"><img class="meal-thumb" src="${pending.thumb}" alt=""><span class="muted small">Se guardará con la foto que mandaste a Claude.</span></div>` : ''}
        <button class="btn ghost block" id="pBtn" type="button">📋 Pegar del portapapeles</button>
        <textarea class="input mono" id="pTxt" rows="7" placeholder='Pega aquí la respuesta, p. ej. {"plato":"…","items":[…]}'></textarea>`,
      actions: [{ label: 'Cancelar', value: null, cls: 'ghost' }, {
        label: 'Rellenar comida', cls: 'primary', value: () => parsed,
        validate: (r) => { parsed = parseClaudeText($('#pTxt', r).value); if (!parsed) toast('No encuentro alimentos con calorías en ese texto'); return !!parsed; }
      }],
      onOpen: (root) => {
        $('#pBtn', root).onclick = async () => {
          try { $('#pTxt', root).value = await navigator.clipboard.readText(); }
          catch (e) { toast('Mantén pulsado el cuadro y elige Pegar'); $('#pTxt', root).focus(); }
        };
      }
    });
    if (!v) return;
    const useP = pending && pending.date === date;
    draft = draftFromAI(v, { date, type: useP ? pending.type : (date === todayISO() ? typeByHour() : 'comida'), thumb: useP ? pending.thumb : null, text: useP ? pending.text : '' });
    draft.source = useP && pending.thumb ? 'foto' : 'claude-app';
    if (!draft.name || draft.name === 'Comida') draft.name = draft.items.length === 1 ? draft.items[0].nombre : '';
    localStorage.removeItem(PENDING_LS);
    if (location.hash === '#/comida/nueva') router(); else location.hash = '#/comida/nueva';
  }

  /* ======================================================
     VISTA: EDITAR COMIDA (nueva o existente)
     ====================================================== */
  function viewMealEditor(id) {
    if (id) {
      const m = Store.meal(id);
      if (!m) { location.hash = '#/nutricion'; return; }
      draft = JSON.parse(JSON.stringify(m));
      if (!draft.items || !draft.items.length) draft.items = [newItem({ nombre: m.name, kcal: m.kcal, p: m.p, c: m.c, f: m.f })];
    }
    if (!draft) { location.hash = '#/nutricion'; return; }
    const d = draft, isNew = !d.id;
    header(isNew ? 'Nueva comida' : 'Editar comida', true);
    const conf = { alta: 'Confianza alta', media: 'Confianza media', baja: 'Confianza baja: revisa las cantidades' };

    app.innerHTML = `
      ${d.thumb || d.confidence ? `<div class="card ai-card">
        ${d.thumb ? `<img class="meal-thumb lg" src="${d.thumb}" alt="">` : ''}
        <div class="grow">${d.confidence ? `<span class="tag conf-${d.confidence}">${conf[d.confidence] || ''}</span>` : ''}
          ${d.note ? `<p class="small muted">${esc(d.note)}</p>` : ''}
          ${isNew && d.source !== 'manual' ? '<p class="small">Es una estimación: ajusta los gramos y se recalcula todo.</p>' : ''}</div>
      </div>` : ''}
      <form class="card form" id="mForm">
        <label>Nombre<input class="input" id="mName" value="${esc(d.name)}" placeholder="p. ej. Arroz con pollo" autocomplete="off"></label>
        ${typeChips(d.type)}
        <div class="ed-grid two">
          <label>Fecha<input class="input" type="date" id="mDate" value="${d.date}" max="${todayISO()}"></label>
          <label>Hora<input class="input" type="time" id="mTime" value="${d.time}"></label>
        </div>
      </form>
      <div class="sec-title">Alimentos</div>
      <div id="mItems" class="list"></div>
      <button class="btn ghost block" id="mAdd">➕ Añadir alimento</button>
      <div class="card totals-card" id="mTot"></div>
      <button class="btn primary block lg" id="mSave">Guardar comida</button>
      ${isNew ? '' : '<button class="btn ghost block danger-text" id="mDel">Borrar comida</button>'}`;

    const itemsEl = $('#mItems');
    const field = (i, k, label, v, step = 'any') => `<label>${label}<input class="input mono" inputmode="decimal" data-i="${i}" data-k="${k}" value="${v ? fmtNum(k === 'kcal' || k === 'gramos' ? r0(v) : r1(v)) : ''}" placeholder="0" step="${step}"></label>`;
    const drawItems = () => {
      itemsEl.innerHTML = d.items.map((it, i) => `<div class="card item-card">
        <div class="item-top"><input class="input" data-i="${i}" data-k="nombre" value="${esc(it.nombre)}" placeholder="Alimento"><button class="icon-btn sm" data-rm="${i}" aria-label="Quitar alimento">✕</button></div>
        <div class="item-grid">${field(i, 'gramos', 'Gramos', it.gramos)}${field(i, 'kcal', 'Kcal', it.kcal)}${field(i, 'p', 'Prot.', it.p)}${field(i, 'c', 'Hidr.', it.c)}${field(i, 'f', 'Grasa', it.f)}</div>
      </div>`).join('') || '<p class="muted small">Añade al menos un alimento.</p>';
      drawTotals();
    };
    const drawTotals = () => {
      const t = totals(d.items);
      $('#mTot').innerHTML = `<div class="tot-row"><span>Total</span><strong class="mono">${r0(t.kcal)} kcal</strong></div>
        <div class="tot-macros mono"><span>P ${fmtNum(r1(t.p))} g</span><span>H ${fmtNum(r1(t.c))} g</span><span>G ${fmtNum(r1(t.f))} g</span></div>`;
    };
    drawItems();

    itemsEl.addEventListener('input', (e) => {
      const el = e.target, i = +el.dataset.i, k = el.dataset.k; if (!k) return;
      const it = d.items[i];
      if (k === 'nombre') { it.nombre = el.value; return; }
      const v = num(el.value) || 0;
      if (k === 'gramos' && it.gramos > 0 && v > 0) {
        // Al cambiar la cantidad, se escalan calorías y macros en proporción
        const f = v / it.gramos;
        for (const kk of ['kcal', 'p', 'c', 'f']) {
          it[kk] *= f;
          const inp = itemsEl.querySelector(`[data-i="${i}"][data-k="${kk}"]`);
          if (inp && it[kk]) inp.value = fmtNum(kk === 'kcal' ? r0(it[kk]) : r1(it[kk]));
        }
      }
      it[k] = v;
      drawTotals();
    });
    itemsEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rm]'); if (!b) return;
      d.items.splice(+b.dataset.rm, 1); drawItems();
    });
    $('#mAdd').onclick = () => { d.items.push(newItem()); drawItems(); itemsEl.querySelector(`[data-i="${d.items.length - 1}"][data-k="nombre"]`)?.focus(); };
    bindTypeChips(app, t => d.type = t);
    $('#mName').oninput = (e) => d.name = e.target.value;
    $('#mDate').onchange = (e) => d.date = e.target.value || d.date;
    $('#mTime').onchange = (e) => d.time = e.target.value || d.time;
    $('#mForm').onsubmit = (e) => e.preventDefault();

    $('#mSave').onclick = () => {
      d.items = d.items.filter(it => it.nombre.trim() || it.kcal);
      if (!d.items.length) { toast('Añade al menos un alimento con calorías'); drawItems(); return; }
      d.items.forEach(it => { it.nombre = it.nombre.trim() || 'Alimento'; });
      const t = totals(d.items);
      const meal = {
        id: d.id, date: d.date, time: d.time, type: d.type,
        name: d.name.trim() || (d.items.length === 1 ? d.items[0].nombre : 'Comida'),
        kcal: r0(t.kcal), p: r1(t.p), c: r1(t.c), f: r1(t.f),
        items: d.items.map(it => ({ nombre: it.nombre, gramos: r0(it.gramos), kcal: r0(it.kcal), p: r1(it.p), c: r1(it.c), f: r1(it.f) })),
        source: d.source || 'manual'
      };
      for (const k of ['thumb', 'confidence', 'note', 'hint']) if (d[k]) meal[k] = d[k];
      persistMeal(meal);
      draft = null;
      toast(isNew ? 'Comida guardada' : 'Cambios guardados');
      location.hash = '#/nutricion/' + meal.date;
    };
    if ($('#mDel')) $('#mDel').onclick = async () => {
      if (await confirmModal('Borrar comida', `¿Borrar «${esc(d.name)}»?`, 'Borrar', true)) {
        Store.deleteMeal(d.id); draft = null; toast('Comida borrada'); location.hash = '#/nutricion/' + d.date;
      }
    };
  }

  /* ======================================================
     AJUSTES: tarjeta de la API de Claude
     ====================================================== */
  function settingsCardHTML() {
    const key = aiKey(), model = aiModel();
    return `<div class="card form" id="aiCard">
      <h3>Nutrición · cálculo con foto</h3>
      <p class="muted small">Las fotos y descripciones se envían a la API de Claude (Anthropic) con tu propia clave, que se paga por uso. La clave se guarda solo en este navegador y no se incluye en las copias de seguridad.</p>
      <label>Clave de la API de Claude
        <div class="key-row"><input class="input mono" id="aiKey" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" value="${esc(key)}">
        <button class="btn sm ghost" id="aiShow" type="button">Ver</button></div></label>
      <label>Modelo<select class="input" id="aiModel">${Object.entries(MODELS).map(([k, v]) => `<option value="${k}" ${k === model ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <div class="btn-row"><button class="btn sm ghost" id="aiTest" type="button">Comprobar clave</button>${key ? '<button class="btn sm ghost danger-text" id="aiDel" type="button">Quitar clave</button>' : ''}</div>
      <p class="muted small"><strong>Sin clave</strong> (con tu suscripción de Claude): la foto se comparte con la app de Claude y luego pegas su respuesta con <em>📋 Pegar de Claude</em>. Truco: crea un proyecto en Claude llamado «MyFitString» con estas instrucciones y así solo tendrás que mandarle la foto.</p>
      <button class="btn sm ghost" id="aiPrompt" type="button">Copiar instrucciones para Claude</button>
      <p class="muted small">Con clave se hace solo, sin salir de la app. Consigue una clave en <a class="link" href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener">platform.claude.com</a> → API Keys (necesitas añadir algo de saldo). Los precios por foto son aproximados.</p>
    </div>`;
  }
  function bindSettings() {
    const inp = $('#aiKey'); if (!inp) return;
    inp.onchange = () => { const v = inp.value.trim(); if (v) localStorage.setItem(KEY_LS, v); else localStorage.removeItem(KEY_LS); toast(v ? 'Clave guardada' : 'Clave quitada'); };
    $('#aiShow').onclick = (e) => { const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; e.target.textContent = show ? 'Ocultar' : 'Ver'; };
    $('#aiModel').onchange = (e) => localStorage.setItem(MODEL_LS, e.target.value);
    $('#aiTest').onclick = async (e) => {
      const v = inp.value.trim(); if (!v) { toast('Escribe primero la clave'); return; }
      localStorage.setItem(KEY_LS, v);
      e.target.disabled = true; e.target.textContent = 'Comprobando…';
      let ok = false; try { ok = await testKey(v); } catch (err) { /* sin conexión */ }
      e.target.disabled = false; e.target.textContent = 'Comprobar clave';
      toast(ok ? '✅ La clave funciona' : '❌ La clave no funciona o no hay conexión');
    };
    $('#aiPrompt').onclick = async () => { await copyText(APP_PROMPT); toast('Instrucciones copiadas'); };
    if ($('#aiDel')) $('#aiDel').onclick = () => { localStorage.removeItem(KEY_LS); toast('Clave quitada'); router(); };
  }

  return { viewNutrition, viewMealEditor, settingsCardHTML, bindSettings, parseClaudeText, MEAL_TYPES };
})();
