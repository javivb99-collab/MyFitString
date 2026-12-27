/* =========================================================
   MyFitString · lógica de la aplicación
   Router por hash (#/ruta), vistas y entreno en directo.
   ========================================================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Texto para buscar: minúsculas y sin tildes ("jalon" encuentra "Jalón") */
const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const num = (v) => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
const fmtNum = (n) => n == null ? '' : (Math.round(n * 100) / 100).toString().replace('.', ',');
const app = $('#app');
let cleanups = [];

/* ---------------- Utilidades de formato ---------------- */
const pad = (n) => String(n).padStart(2, '0');
function fmtClock(ms) {
  const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`;
}
const fmtRest = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const fmtDate = (ms, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(ms).toLocaleDateString('es-ES', o);
function fmtRelative(ms) {
  const d0 = new Date(); d0.setHours(0, 0, 0, 0);
  const d1 = new Date(ms); d1.setHours(0, 0, 0, 0);
  const days = Math.round((d0 - d1) / 86400000);
  if (days <= 0) return 'hoy'; if (days === 1) return 'ayer'; if (days < 7) return `hace ${days} días`;
  if (days < 14) return 'hace 1 semana'; if (days < 60) return `hace ${Math.floor(days / 7)} semanas`;
  return fmtDate(ms, { day: 'numeric', month: 'short', year: 'numeric' });
}
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const isoToMs = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };

function fmtSet(type, s) {
  const kg = num(s.kg), reps = num(s.reps);
  switch (type) {
    case 'weight': return `${fmtNum(kg ?? 0)} kg × ${fmtNum(reps ?? 0)}`;
    case 'bodyweight': return kg ? `${kg > 0 ? '+' : ''}${fmtNum(kg)} kg × ${fmtNum(reps ?? 0)}` : `${fmtNum(reps ?? 0)} reps`;
    case 'reps': return `${fmtNum(reps ?? 0)} reps`;
    case 'time': return `${fmtNum(num(s.seg) ?? 0)} s`;
    case 'bike': return `${fmtNum(num(s.seg) ?? 0)} s${num(s.w) ? ' · ' + fmtNum(num(s.w)) + ' W' : ''}`;
    case 'carry': return `${fmtNum(kg ?? 0)} kg · ${fmtNum(num(s.pasos) ?? 0)} pasos`;
  }
  return '';
}
const setVolume = (s) => (num(s.kg) || 0) * (num(s.reps) || 0);

/* ---------------- Toast y modales ---------------- */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600);
}

function modal({ title, body = '', actions = [{ label: 'Aceptar', value: true, cls: 'primary' }], onOpen }) {
  return new Promise(resolve => {
    const root = $('#modalRoot');
    root.innerHTML = `<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">
      ${title ? `<h2>${esc(title)}</h2>` : ''}<div class="modal-body">${body}</div>
      <div class="modal-actions">${actions.map((a, i) => `<button class="btn ${a.cls || ''}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div>
    </div></div>`;
    const close = (v) => { root.innerHTML = ''; resolve(v); };
    root.querySelector('.modal-back').addEventListener('click', e => { if (e.target.classList.contains('modal-back')) close(null); });
    $$('.modal-actions button', root).forEach(b => b.addEventListener('click', () => {
      const a = actions[+b.dataset.i];
      if (a.validate && !a.validate(root)) return;
      close(typeof a.value === 'function' ? a.value(root) : a.value);
    }));
    if (onOpen) onOpen(root, close);
  });
}
const confirmModal = (title, text, okLabel = 'Aceptar', danger = false) =>
  modal({ title, body: `<p>${text}</p>`, actions: [{ label: 'Cancelar', value: false, cls: 'ghost' }, { label: okLabel, value: true, cls: danger ? 'danger' : 'primary' }] });

/* Selector de ejercicios (para rutinas y entreno) */
function pickExercise() {
  let q = '', muscle = '';
  return modal({
    title: 'Añadir ejercicio',
    body: `<input class="input" id="pkQ" placeholder="Buscar ejercicio…" autocomplete="off">
      <div class="chips scroll" id="pkM"><button class="chip on" data-m="">Todos</button>${Object.keys(MUSCLES).map(m => `<button class="chip" data-m="${m}">${MUSCLES[m]}</button>`).join('')}</div>
      <div class="picker-list" id="pkL"></div>`,
    actions: [{ label: 'Cancelar', value: null, cls: 'ghost' }],
    onOpen: (root, close) => {
      const draw = () => {
        const list = Store.exercises().filter(e => (!muscle || e.muscle === muscle || (e.secondary || []).includes(muscle)) && [e.name, e.equipment || ''].some(t => norm(t).includes(norm(q))))
          .sort((a, b) => a.name.localeCompare(b.name, 'es'));
        $('#pkL', root).innerHTML = list.map(e => `<button class="row" data-id="${e.id}">${Illus.thumb(e.pattern)}<span><strong>${esc(e.name)}</strong><small>${MUSCLES[e.muscle]}</small></span></button>`).join('') || '<p class="muted">Sin resultados</p>';
      };
      $('#pkQ', root).addEventListener('input', e => { q = e.target.value; draw(); });
      $('#pkM', root).addEventListener('click', e => {
        const b = e.target.closest('[data-m]'); if (!b) return;
        muscle = b.dataset.m; $$('#pkM .chip', root).forEach(c => c.classList.toggle('on', c === b)); draw();
      });
      $('#pkL', root).addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) close(b.dataset.id); });
      draw();
    }
  });
}

/* ---------------- Router ---------------- */
const routes = [
  [/^#\/rutinas$/, viewRoutines, 'rutinas'],
  [/^#\/rutina\/nueva$/, () => viewRoutineEditor(null), 'rutinas'],
  [/^#\/rutina\/([^/]+)\/editar$/, (id) => viewRoutineEditor(id), 'rutinas'],
  [/^#\/rutina\/([^/]+)$/, viewRoutine, 'rutinas'],
  [/^#\/entreno$/, viewWorkout, 'rutinas'],
  [/^#\/ejercicios$/, viewExercises, 'ejercicios'],
  [/^#\/ejercicio\/nuevo$/, () => viewExerciseForm(null), 'ejercicios'],
  [/^#\/ejercicio\/([^/]+)\/editar$/, (id) => viewExerciseForm(id), 'ejercicios'],
  [/^#\/ejercicio\/([^/]+)$/, viewExercise, 'ejercicios'],
  [/^#\/historial$/, viewHistory, 'historial'],
  [/^#\/sesion\/([^/]+)$/, viewSession, 'historial'],
  [/^#\/peso$/, viewWeight, 'peso'],
  [/^#\/nutricion(?:\/(\d{4}-\d{2}-\d{2}))?$/, (d) => Nutri.viewNutrition(d), 'nutricion'],
  [/^#\/comida\/nueva$/, () => Nutri.viewMealEditor(null), 'nutricion'],
  [/^#\/comida\/([^/]+)$/, (id) => Nutri.viewMealEditor(id), 'nutricion'],
  [/^#\/ajustes$/, viewSettings, '']
];

function header(title, back = false) {
  $('#pageTitle').textContent = title;
  $('#backBtn').hidden = !back;
  document.title = title === 'MyFitString' ? title : `${title} · MyFitString`;
}
$('#backBtn').addEventListener('click', () => history.length > 1 ? history.back() : (location.hash = '#/rutinas'));

function router() {
  cleanups.forEach(f => f()); cleanups = [];
  const hash = location.hash || '#/rutinas';
  for (const [re, fn, tab] of routes) {
    const m = hash.match(re);
    if (m) {
      $$('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
      app.innerHTML = ''; window.scrollTo(0, 0);
      fn(...m.slice(1).map(decodeURIComponent));
      updateActiveBar();
      return;
    }
  }
  location.hash = '#/rutinas';
}
window.addEventListener('hashchange', router);

/* ======================================================
   RUTINAS
   ====================================================== */
function viewRoutines() {
  header('Mis rutinas');
  const sessions = Store.sessions();
  const weekStart = (() => { const d = new Date(); const day = (d.getDay() + 6) % 7; d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - day); return d.getTime(); })();
  const thisWeek = sessions.filter(s => s.start >= weekStart).length;
  const active = Store.active();

  app.innerHTML = `
    ${active ? `<a class="banner" href="#/entreno"><strong>Tienes un entreno en curso</strong><span>${esc(active.name)} · Continuar →</span></a>` : ''}
    <div class="stats3">
      <div class="stat"><small>Esta semana</small><strong>${thisWeek}</strong><span>entrenos</span></div>
      <div class="stat"><small>Total</small><strong>${sessions.length}</strong><span>entrenos</span></div>
      <div class="stat"><small>Último</small><strong class="sm">${sessions[0] ? fmtRelative(sessions[0].start) : '—'}</strong><span>${sessions[0] ? esc(sessions[0].name.split('·')[0]) : 'sin datos'}</span></div>
    </div>
    <div class="section-head"><h2>Rutinas</h2><a class="btn sm" href="#/rutina/nueva">+ Nueva</a></div>
    <div class="cards">
      ${Store.routines().map(r => {
        const last = Store.lastSessionOf(r.id);
        const n = r.items.length;
        return `<article class="card routine-card">
          <a class="card-link" href="#/rutina/${r.id}">
            <div class="rc-top">${r.tag ? `<span class="tag">${esc(r.tag)}</span>` : ''}<span class="muted">${last ? 'Último: ' + fmtRelative(last.start) : 'Sin hacer todavía'}</span></div>
            <h3>${esc(r.name)}</h3>
            <p class="muted small">${n} ejercicio${n === 1 ? '' : 's'} · ${r.items.map(it => esc(Store.exercise(it.exerciseId).name)).slice(0, 3).join(', ')}${n > 3 ? '…' : ''}</p>
          </a>
          <button class="btn primary block" data-start="${r.id}">Empezar entreno</button>
        </article>`;
      }).join('') || '<p class="muted">No tienes rutinas. Crea una nueva.</p>'}
    </div>`;
  app.addEventListener('click', onStartClick);
  cleanups.push(() => app.removeEventListener('click', onStartClick));
}
function onStartClick(e) { const b = e.target.closest('[data-start]'); if (b) startWorkout(b.dataset.start); }

function routineItemsHTML(r, withLast = true) {
  let html = '', section = null;
  r.items.forEach((it, i) => {
    const ex = Store.exercise(it.exerciseId);
    if ((it.section || '') !== section) {
      if (section !== null) html += '</div>';
      section = it.section || '';
      html += `${section ? `<h3 class="sec-title">${esc(section)}</h3>` : ''}<div class="list">`;
    }
    const prevPair = i > 0 && it.pair && r.items[i - 1].pair === it.pair;
    const nextPair = it.pair && r.items[i + 1] && r.items[i + 1].pair === it.pair;
    const occ = r.items.slice(0, i).filter(x => x.exerciseId === it.exerciseId).length;
    const prev = withLast ? Store.previousSets(it.exerciseId, r.id, occ) : null;
    html += `<a class="row ex-row ${it.pair ? 'paired' : ''} ${prevPair ? 'pair-mid' : ''} ${nextPair ? 'pair-start' : ''}" href="#/ejercicio/${ex.id}">
      ${Illus.thumb(ex.pattern)}
      <span class="grow">
        ${it.pair && !prevPair ? '<span class="pair-tag">Contraste</span>' : ''}
        <strong>${esc(ex.name)}</strong>
        <small>${it.sets} × ${esc(it.target || '—')} · descanso ${fmtRest(it.rest ?? 90)}</small>
        ${it.note ? `<small class="note">${esc(it.note)}</small>` : ''}
        ${prev ? `<small class="last">Última vez: ${prev.sets.map(s => fmtSet(ex.type, s)).join(' · ')}</small>` : ''}
      </span>
    </a>`;
  });
  if (section !== null) html += '</div>';
  return html;
}

function viewRoutine(id) {
  const r = Store.routine(id);
  if (!r) { app.innerHTML = '<p class="muted pad">Rutina no encontrada.</p>'; header('Rutina', true); return; }
  header(r.name.split('·')[0].trim(), true);
  const last = Store.lastSessionOf(r.id);
  app.innerHTML = `
    <div class="hero">
      ${r.tag ? `<span class="tag">${esc(r.tag)}</span>` : ''}
      <h2>${esc(r.name)}</h2>
      ${r.notes ? `<p class="notes">${esc(r.notes)}</p>` : ''}
      ${last ? `<a class="muted small" href="#/sesion/${last.id}">Último entreno: ${fmtRelative(last.start)} · ${fmtClock(last.end - last.start)} → ver resultados</a>` : '<p class="muted small">Aún no has hecho esta rutina.</p>'}
      <button class="btn primary block lg" id="startBtn">Empezar entreno</button>
      <div class="btn-row">
        <a class="btn ghost" href="#/rutina/${r.id}/editar">Editar</a>
        <button class="btn ghost" id="dupBtn">Duplicar</button>
        <button class="btn ghost danger-text" id="delBtn">Eliminar</button>
      </div>
    </div>
    ${routineItemsHTML(r)}`;
  $('#startBtn').onclick = () => startWorkout(r.id);
  $('#dupBtn').onclick = () => {
    const copy = JSON.parse(JSON.stringify(r)); delete copy.id; copy.name = r.name + ' (copia)';
    const saved = Store.saveRoutine(copy); toast('Rutina duplicada'); location.hash = `#/rutina/${saved.id}/editar`;
  };
  $('#delBtn').onclick = async () => {
    if (await confirmModal('Eliminar rutina', `¿Seguro que quieres eliminar "${esc(r.name)}"? Tu historial de entrenos se mantiene.`, 'Eliminar', true)) {
      Store.deleteRoutine(r.id); toast('Rutina eliminada'); location.hash = '#/rutinas';
    }
  };
}

/* ---------- Editor de rutinas ---------- */
let draft = null;
function viewRoutineEditor(id) {
  const src = id ? Store.routine(id) : null;
  if (id && !src) { location.hash = '#/rutinas'; return; }
  if (!draft || draft._for !== (id || 'new')) {
    draft = src ? JSON.parse(JSON.stringify(src)) : { name: '', tag: '', notes: '', items: [] };
    draft._for = id || 'new';
    draft.items.forEach((it, i) => it.linkNext = !!(it.pair && draft.items[i + 1] && draft.items[i + 1].pair === it.pair));
  }
  header(id ? 'Editar rutina' : 'Nueva rutina', true);
  const d = draft;
  app.innerHTML = `
    <div class="form">
      <label>Nombre<input class="input" data-f="name" value="${esc(d.name)}" placeholder="Ej.: Día A · Pierna"></label>
      <label>Etiqueta<input class="input" data-f="tag" value="${esc(d.tag || '')}" placeholder="Fuerza, Resistencia…"></label>
      <label>Notas<textarea class="input" data-f="notes" rows="3" placeholder="Indicaciones generales">${esc(d.notes || '')}</textarea></label>
    </div>
    <div class="section-head"><h2>Ejercicios (${d.items.length})</h2></div>
    <div class="editor-list">
      ${d.items.map((it, i) => {
        const ex = Store.exercise(it.exerciseId);
        return `<div class="card ed-item" data-i="${i}">
          <div class="ed-head">${Illus.thumb(ex.pattern)}<strong class="grow">${i + 1}. ${esc(ex.name)}</strong>
            <button class="icon-btn sm" data-act="up" ${i === 0 ? 'disabled' : ''} aria-label="Subir">▲</button>
            <button class="icon-btn sm" data-act="down" ${i === d.items.length - 1 ? 'disabled' : ''} aria-label="Bajar">▼</button>
            <button class="icon-btn sm danger-text" data-act="del" aria-label="Quitar">✕</button>
          </div>
          <div class="ed-grid">
            <label>Series<input class="input" type="number" min="1" max="20" data-k="sets" value="${it.sets}"></label>
            <label>Objetivo<input class="input" data-k="target" value="${esc(it.target || '')}" placeholder="8-10"></label>
            <label>Descanso (s)<input class="input" type="number" min="0" step="5" data-k="rest" value="${it.rest ?? 90}"></label>
          </div>
          <label>Bloque / sección<input class="input" data-k="section" value="${esc(it.section || '')}" placeholder="Calentamiento, Fuerza principal…"></label>
          <label>Nota<input class="input" data-k="note" value="${esc(it.note || '')}" placeholder="Indicación técnica"></label>
          ${i < d.items.length - 1 ? `<label class="check"><input type="checkbox" data-k="linkNext" ${it.linkNext ? 'checked' : ''}> Contraste / superserie con el siguiente</label>` : ''}
        </div>`;
      }).join('') || '<p class="muted">Añade ejercicios desde la biblioteca.</p>'}
    </div>
    <button class="btn ghost block" id="addEx">+ Añadir ejercicio</button>
    <div class="btn-row sticky-actions">
      <button class="btn ghost" id="cancelEd">Cancelar</button>
      <button class="btn primary grow" id="saveEd">Guardar rutina</button>
    </div>`;

  app.addEventListener('input', onEdInput);
  app.addEventListener('change', onEdInput);
  cleanups.push(() => { app.removeEventListener('input', onEdInput); app.removeEventListener('change', onEdInput); });

  $$('.ed-item [data-act]').forEach(b => b.onclick = () => {
    const i = +b.closest('.ed-item').dataset.i, a = b.dataset.act;
    if (a === 'up') [d.items[i - 1], d.items[i]] = [d.items[i], d.items[i - 1]];
    if (a === 'down') [d.items[i + 1], d.items[i]] = [d.items[i], d.items[i + 1]];
    if (a === 'del') d.items.splice(i, 1);
    router();
  });
  $('#addEx').onclick = async () => {
    const exId = await pickExercise(); if (!exId) return;
    const lastSec = d.items.length ? d.items[d.items.length - 1].section : '';
    d.items.push({ exerciseId: exId, sets: 3, target: '8-10', rest: Store.settings().defaultRest, section: lastSec, note: '' });
    router();
  };
  $('#cancelEd').onclick = () => { draft = null; history.back(); };
  $('#saveEd').onclick = () => {
    if (!d.name.trim()) { toast('Ponle un nombre a la rutina'); return; }
    let pid = 0;
    d.items.forEach((it, i) => {
      const prevLinked = i > 0 && d.items[i - 1].linkNext;
      if (it.linkNext && !prevLinked) pid++;
      it.pair = (it.linkNext || prevLinked) ? 'c' + pid : undefined;
      it.sets = Math.max(1, Math.min(20, parseInt(it.sets) || 1));
      it.rest = Math.max(0, parseInt(it.rest) || 0);
    });
    const out = JSON.parse(JSON.stringify(d)); delete out._for; out.items.forEach(it => delete it.linkNext);
    if (id) out.id = id;
    const saved = Store.saveRoutine(out); draft = null;
    toast('Rutina guardada'); location.hash = `#/rutina/${saved.id}`;
  };
}
function onEdInput(e) {
  if (!draft) return;
  const t = e.target;
  if (t.dataset.f) draft[t.dataset.f] = t.value;
  if (t.dataset.k) {
    const i = +t.closest('.ed-item').dataset.i;
    draft.items[i][t.dataset.k] = t.type === 'checkbox' ? t.checked : t.value;
  }
}

/* ======================================================
   ENTRENO EN DIRECTO
   ====================================================== */
async function startWorkout(routineId) {
  const r = Store.routine(routineId); if (!r) return;
  const cur = Store.active();
  if (cur) {
    const ok = await confirmModal('Ya hay un entreno en curso', `Tienes "${esc(cur.name)}" sin terminar. Si empiezas otro, se descartará.`, 'Descartar y empezar', true);
    if (!ok) return;
  }
  const items = r.items.map((it, i) => ({
    exerciseId: it.exerciseId, section: it.section || '', pair: it.pair, target: it.target, rest: it.rest ?? Store.settings().defaultRest, note: it.note || '',
    occurrence: r.items.slice(0, i).filter(x => x.exerciseId === it.exerciseId).length,
    sets: Array.from({ length: it.sets }, () => ({ done: false }))
  }));
  Store.setActive({ id: Store.uid(), routineId: r.id, name: r.name, start: Date.now(), items });
  draft = null;
  location.hash = '#/entreno';
}

function viewWorkout() {
  const a = Store.active();
  header('Entreno', true);
  if (!a) {
    app.innerHTML = `<div class="empty"><p>No hay ningún entreno en curso.</p><a class="btn primary" href="#/rutinas">Elegir rutina</a></div>`;
    return;
  }
  const done = a.items.reduce((n, it) => n + it.sets.filter(s => s.done).length, 0);
  const total = a.items.reduce((n, it) => n + it.sets.length, 0);
  const vol = a.items.reduce((v, it) => v + it.sets.filter(s => s.done).reduce((x, s) => x + setVolume(s), 0), 0);

  let html = `<div class="wk-head card">
      <h2>${esc(a.name)}</h2>
      <div class="stats3 compact">
        <div class="stat"><small>Duración</small><strong class="mono" id="wkClock">${fmtClock(Date.now() - a.start)}</strong></div>
        <div class="stat"><small>Series</small><strong id="wkSets">${done}/${total}</strong></div>
        <div class="stat"><small>Volumen</small><strong id="wkVol">${fmtNum(Math.round(vol))} kg</strong></div>
      </div>
      <div class="progress"><div style="width:${total ? done / total * 100 : 0}%" id="wkBar"></div></div>
    </div>`;

  let section = null;
  a.items.forEach((it, i) => {
    const ex = Store.exercise(it.exerciseId);
    const fields = TYPES[ex.type].fields;
    if (it.section !== section) { section = it.section; if (section) html += `<h3 class="sec-title">${esc(section)}</h3>`; }
    const prev = Store.previousSets(it.exerciseId, a.routineId, it.occurrence);
    const best = ex.type === 'weight' ? Store.bestE1rm(ex.id) : 0;
    const prevPair = i > 0 && it.pair && a.items[i - 1].pair === it.pair;
    const nextPair = it.pair && a.items[i + 1] && a.items[i + 1].pair === it.pair;
    html += `<section class="card wk-ex ${it.pair ? 'paired' : ''} ${prevPair ? 'pair-mid' : ''} ${nextPair ? 'pair-start' : ''}" data-i="${i}">
      ${it.pair && !prevPair ? '<span class="pair-tag">Contraste · alterna las series</span>' : ''}
      <div class="wk-ex-head">
        <a href="#/ejercicio/${ex.id}" class="wk-ex-title">${Illus.thumb(ex.pattern)}<span><strong>${esc(ex.name)}</strong><small>${MUSCLES[ex.muscle]}</small></span></a>
        <button class="icon-btn sm" data-act="menu" aria-label="Opciones">⋯</button>
      </div>
      <div class="wk-meta">
        ${it.target ? `<span class="chip static">Objetivo: ${it.sets.length} × ${esc(it.target)}</span>` : ''}
        <span class="chip static">Descanso ${fmtRest(it.rest)}</span>
        ${best ? `<span class="chip static accent" title="80% de tu 1RM estimado">80% 1RM ≈ ${fmtNum(Math.round(best * 0.8 * 2) / 2)} kg</span>` : ''}
      </div>
      ${it.note ? `<p class="note">${esc(it.note)}</p>` : ''}
      <table class="sets">
        <thead><tr><th>Serie</th><th>Anterior</th>${fields.map(f => `<th>${f.l}</th>`).join('')}<th aria-label="Hecha"></th></tr></thead>
        <tbody>
          ${it.sets.map((s, j) => {
            const p = prev && prev.sets[j];
            return `<tr class="${s.done ? 'done' : ''}" data-j="${j}">
              <td class="setn">${j + 1}</td>
              <td class="prev">${p ? fmtSet(ex.type, p) : '—'}</td>
              ${fields.map(f => `<td><input class="set-in" inputmode="decimal" autocomplete="off" data-k="${f.k}" value="${esc(s[f.k] ?? '')}" placeholder="${p && p[f.k] != null ? esc(fmtNum(num(p[f.k]))) : ''}" aria-label="${f.l} serie ${j + 1}"></td>`).join('')}
              <td><button class="check-btn" data-act="done" aria-label="Marcar serie hecha">✓</button></td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
      <div class="btn-row">
        <button class="btn ghost sm grow" data-act="addSet">+ Serie</button>
        <button class="btn ghost sm" data-act="delSet" ${it.sets.length <= 1 ? 'disabled' : ''}>− Serie</button>
      </div>
    </section>`;
  });

  html += `<button class="btn ghost block" id="wkAdd">+ Añadir ejercicio</button>
    <div class="btn-row sticky-actions">
      <button class="btn ghost danger-text" id="wkDiscard">Descartar</button>
      <button class="btn primary grow" id="wkFinish">Terminar entreno</button>
    </div>`;
  app.innerHTML = html;

  const tick = setInterval(() => { const c = $('#wkClock'); if (c) c.textContent = fmtClock(Date.now() - a.start); }, 1000);
  cleanups.push(() => clearInterval(tick));
  keepAwake(true);
  cleanups.push(() => keepAwake(false));

  app.addEventListener('input', onWkInput);
  app.addEventListener('click', onWkClick);
  cleanups.push(() => { app.removeEventListener('input', onWkInput); app.removeEventListener('click', onWkClick); });

  $('#wkAdd').onclick = async () => {
    const exId = await pickExercise(); if (!exId) return;
    const act = Store.active();
    act.items.push({ exerciseId: exId, section: 'Añadidos', target: '', rest: Store.settings().defaultRest, note: '', occurrence: act.items.filter(x => x.exerciseId === exId).length, sets: [{ done: false }, { done: false }, { done: false }] });
    Store.setActive(act); router();
  };
  $('#wkDiscard').onclick = async () => {
    if (await confirmModal('Descartar entreno', 'Se perderán las series registradas en esta sesión.', 'Descartar', true)) {
      Store.setActive(null); Rest.stop(); toast('Entreno descartado'); location.hash = '#/rutinas';
    }
  };
  $('#wkFinish').onclick = finishWorkout;
}

function refreshWkStats() {
  const a = Store.active(); if (!a) return;
  const done = a.items.reduce((n, it) => n + it.sets.filter(s => s.done).length, 0);
  const total = a.items.reduce((n, it) => n + it.sets.length, 0);
  const vol = a.items.reduce((v, it) => v + it.sets.filter(s => s.done).reduce((x, s) => x + setVolume(s), 0), 0);
  $('#wkSets').textContent = `${done}/${total}`;
  $('#wkVol').textContent = `${fmtNum(Math.round(vol))} kg`;
  $('#wkBar').style.width = (total ? done / total * 100 : 0) + '%';
}

function onWkInput(e) {
  const inp = e.target.closest('.set-in'); if (!inp) return;
  const a = Store.active();
  const i = +inp.closest('[data-i]').dataset.i, j = +inp.closest('[data-j]').dataset.j;
  a.items[i].sets[j][inp.dataset.k] = inp.value.trim();
  Store.setActive(a);
}

async function onWkClick(e) {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const card = b.closest('[data-i]'); if (!card) return;
  const a = Store.active(), i = +card.dataset.i, it = a.items[i];
  const ex = Store.exercise(it.exerciseId);
  const act = b.dataset.act;

  if (act === 'done') {
    const tr = b.closest('tr'), j = +tr.dataset.j, s = it.sets[j];
    if (!s.done) {
      // Si un campo está vacío, usa el valor de la vez anterior (placeholder)
      $$('.set-in', tr).forEach(inp => { if (!inp.value && inp.placeholder) { inp.value = inp.placeholder; s[inp.dataset.k] = inp.placeholder; } });
      const fields = TYPES[ex.type].fields;
      if (!fields.some(f => num(s[f.k]) != null)) { toast('Apunta al menos un valor en la serie'); return; }
      s.done = true; tr.classList.add('done');
      Rest.start(it.rest);
      if (navigator.vibrate) navigator.vibrate(30);
    } else { s.done = false; tr.classList.remove('done'); }
    Store.setActive(a); refreshWkStats();
    return;
  }
  if (act === 'addSet') {
    const last = it.sets[it.sets.length - 1] || {};
    const ns = { done: false }; TYPES[ex.type].fields.forEach(f => { if (last[f.k]) ns[f.k] = last[f.k]; });
    it.sets.push(ns); Store.setActive(a); router(); return;
  }
  if (act === 'delSet') { if (it.sets.length > 1) { it.sets.pop(); Store.setActive(a); router(); } return; }
  if (act === 'menu') {
    const choice = await modal({
      title: ex.name,
      body: `<label>Descanso para este ejercicio (segundos)<input class="input" id="mRest" type="number" min="0" step="5" value="${it.rest}"></label>`,
      actions: [
        { label: 'Quitar ejercicio', value: 'remove', cls: 'ghost danger-text' },
        { label: 'Guardar', value: (root) => 'rest:' + $('#mRest', root).value, cls: 'primary' }
      ]
    });
    if (choice === 'remove') { a.items.splice(i, 1); Store.setActive(a); router(); }
    else if (choice && choice.startsWith('rest:')) { it.rest = Math.max(0, parseInt(choice.slice(5)) || 0); Store.setActive(a); router(); }
  }
}

async function finishWorkout() {
  const a = Store.active(); if (!a) return;
  const doneSets = a.items.reduce((n, it) => n + it.sets.filter(s => s.done).length, 0);
  const pending = a.items.reduce((n, it) => n + it.sets.filter(s => !s.done).length, 0);
  if (!doneSets) {
    if (await confirmModal('Sin series completadas', 'No has marcado ninguna serie como hecha. ¿Quieres descartar el entreno?', 'Descartar', true)) {
      Store.setActive(null); Rest.stop(); location.hash = '#/rutinas';
    }
    return;
  }
  const ok = await confirmModal('Terminar entreno', `Has completado ${doneSets} series${pending ? ` (quedan ${pending} sin marcar, no se guardarán)` : ''}. ¿Guardar el entreno?`, 'Guardar');
  if (!ok) return;

  const end = Date.now();
  const items = a.items.map(it => ({
    exerciseId: it.exerciseId, section: it.section,
    sets: it.sets.filter(s => s.done).map(s => { const o = {}; for (const k of ['kg', 'reps', 'seg', 'w', 'pasos']) if (num(s[k]) != null) o[k] = num(s[k]); return o; })
  })).filter(it => it.sets.length);

  // Récords: mejor 1RM estimado frente al histórico anterior
  const prs = [];
  const seen = new Set();
  for (const it of items) {
    if (seen.has(it.exerciseId)) continue; seen.add(it.exerciseId);
    const ex = Store.exercise(it.exerciseId); if (ex.type !== 'weight') continue;
    const prevBest = Store.bestE1rm(ex.id);
    const sets = items.filter(x => x.exerciseId === ex.id).flatMap(x => x.sets);
    const best = sets.reduce((m, s) => { const v = Store.e1rm(s.kg, s.reps); return v > m.v ? { v, s } : m; }, { v: 0, s: null });
    if (best.v > prevBest && prevBest > 0) prs.push({ exerciseId: ex.id, text: `${fmtSet('weight', best.s)} (1RM est. ${fmtNum(Math.round(best.v * 10) / 10)} kg)` });
  }
  const vol = items.reduce((v, it) => v + it.sets.reduce((x, s) => x + setVolume(s), 0), 0);
  const session = { id: a.id, routineId: a.routineId, name: a.name, start: a.start, end, items, volume: vol, prs };
  Store.addSession(session);
  Store.setActive(null); Rest.stop();
  location.hash = `#/sesion/${session.id}`;
  setTimeout(() => toast(prs.length ? `¡Entreno guardado! ${prs.length} récord${prs.length > 1 ? 's' : ''} nuevo${prs.length > 1 ? 's' : ''} 🏆` : '¡Entreno guardado! 💪'), 50);
}

/* Mantener la pantalla encendida durante el entreno (si el navegador lo permite) */
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => wakeLock = null); }
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) { /* no disponible */ }
}

/* ---------------- Temporizador de descanso ---------------- */
const Rest = (() => {
  let end = 0, total = 0, iv = null, audio = null;
  const el = $('#restTimer');
  function beep() {
    if (!Store.settings().sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25, 0.5].forEach(t => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = t === 0.5 ? 1046 : 784; o.connect(g); g.connect(audio.destination);
        g.gain.setValueAtTime(0.25, audio.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + t + 0.2);
        o.start(audio.currentTime + t); o.stop(audio.currentTime + t + 0.22);
      });
    } catch (e) { }
  }
  function draw() {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    $('#restLeft').textContent = fmtRest(left);
    $('#restFill').style.width = (total ? (left / total) * 100 : 0) + '%';
    if (left <= 0) {
      clearInterval(iv); iv = null; beep(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      el.classList.add('finished'); $('#restLeft').textContent = '¡A por ello!';
      setTimeout(() => { if (!iv) { el.hidden = true; el.classList.remove('finished'); document.body.classList.remove('resting'); } }, 2500);
    }
  }
  function start(sec) {
    if (!sec) return;
    total = sec; end = Date.now() + sec * 1000;
    el.hidden = false; el.classList.remove('finished'); document.body.classList.add('resting');
    if (audio && audio.state === 'suspended') audio.resume();
    clearInterval(iv); iv = setInterval(draw, 250); draw();
  }
  function stop() { clearInterval(iv); iv = null; el.hidden = true; document.body.classList.remove('resting'); }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-rest]'); if (!b) return;
    const v = b.dataset.rest;
    if (v === 'skip') return stop();
    end += (+v) * 1000; total = Math.max(total + (+v), 1); draw();
  });
  return { start, stop };
})();

/* Barra de entreno activo cuando estás en otra pantalla */
let barIv = null;
function updateActiveBar() {
  const a = Store.active(), bar = $('#activeBar');
  const show = !!a && location.hash !== '#/entreno';
  bar.hidden = !show; document.body.classList.toggle('has-active', show);
  clearInterval(barIv);
  if (show) {
    $('#activeBarName').textContent = a.name;
    const t = () => $('#activeBarTime').textContent = fmtClock(Date.now() - a.start);
    t(); barIv = setInterval(t, 1000);
  }
}

/* ======================================================
   EJERCICIOS
   ====================================================== */
const exFilter = { q: '', m: '', eq: '' };
function viewExercises() {
  header('Ejercicios');
  const used = new Set(Store.exercises().map(e => e.muscle));
  app.innerHTML = `
    <input class="input search" id="exQ" placeholder="Buscar ejercicio…" value="${esc(exFilter.q)}" autocomplete="off">
    <div class="chips scroll" id="exM">
      <button class="chip ${!exFilter.m ? 'on' : ''}" data-m="">Todos</button>
      ${Object.keys(MUSCLES).filter(m => used.has(m)).map(m => `<button class="chip ${exFilter.m === m ? 'on' : ''}" data-m="${m}">${MUSCLES[m]}</button>`).join('')}
    </div>
    <select class="input eq-filter" id="exEq" aria-label="Filtrar por material"><option value="">Todo el material</option>${EQUIPMENT.filter(q => Store.exercises().some(e => e.equipment === q)).map(q => `<option ${q === exFilter.eq ? 'selected' : ''}>${q}</option>`).join('')}</select>
    <div class="section-head"><h2 id="exCount"></h2><a class="btn sm" href="#/ejercicio/nuevo">+ Crear</a></div>
    <div class="list" id="exList"></div>`;
  const draw = () => {
    const q = norm(exFilter.q);
    const list = Store.exercises()
      .filter(e => (!exFilter.m || e.muscle === exFilter.m || (e.secondary || []).includes(exFilter.m)) && (!exFilter.eq || e.equipment === exFilter.eq) &&
        [e.name, MUSCLES[e.muscle] || '', e.equipment || ''].some(t => norm(t).includes(q)))
      .sort((a, b) => a.name.localeCompare(b.name, 'es'));
    $('#exCount').textContent = `${list.length} ejercicio${list.length === 1 ? '' : 's'}`;
    $('#exList').innerHTML = list.map(e => `<a class="row ex-row" href="#/ejercicio/${e.id}">${Illus.thumb(e.pattern)}
      <span class="grow"><strong>${esc(e.name)}</strong><small>${MUSCLES[e.muscle]}${e.equipment ? ' · ' + esc(e.equipment) : ''}${e.custom ? ' · Personalizado' : ''}</small></span><span class="chev">›</span></a>`).join('') || '<p class="muted">Sin resultados.</p>';
  };
  $('#exQ').addEventListener('input', e => { exFilter.q = e.target.value; draw(); });
  $('#exEq').addEventListener('change', e => { exFilter.eq = e.target.value; draw(); });
  $('#exM').addEventListener('click', e => {
    const b = e.target.closest('[data-m]'); if (!b) return;
    exFilter.m = b.dataset.m; $$('#exM .chip').forEach(c => c.classList.toggle('on', c === b)); draw();
  });
  draw();
}

function viewExercise(id) {
  const ex = Store.exercises().find(e => e.id === id);
  if (!ex) { header('Ejercicio', true); app.innerHTML = '<p class="muted pad">Ejercicio no encontrado.</p>'; return; }
  header('Ejercicio', true);
  const hist = Store.exerciseHistory(ex.id);
  const metric = {
    weight: { k: 'e1rm', label: '1RM estimado', unit: 'kg' },
    bodyweight: { k: 'maxReps', label: 'Máx. repeticiones', unit: 'reps' },
    reps: { k: 'maxReps', label: 'Máx. repeticiones', unit: 'reps' },
    time: { k: 'maxSeg', label: 'Máx. tiempo', unit: 's' },
    bike: { k: 'maxW', label: 'Máx. vatios', unit: 'W' },
    carry: { k: 'maxKg', label: 'Máx. peso', unit: 'kg' }
  }[ex.type];
  const best = hist.reduce((m, h) => Math.max(m, h[metric.k]), 0);
  const maxKg = hist.reduce((m, h) => Math.max(m, h.maxKg), 0);

  app.innerHTML = `
    <div class="ex-hero card">
      <div class="anim player" id="anim"></div>
      <h2>${esc(ex.name)}</h2>
      <div class="chips">
        <span class="chip static accent">${MUSCLES[ex.muscle]}</span>
        ${(ex.secondary || []).map(m => `<span class="chip static">${MUSCLES[m]}</span>`).join('')}
      </div>
      <p class="muted small">${esc(ex.equipment || '')} · Registro: ${TYPES[ex.type].label}</p>
    </div>
    <div class="card">
      <h3>Músculos implicados</h3>
      ${Illus.bodyMap(ex.muscle, ex.secondary || [])}
      <div class="legend"><span><i class="sw primary"></i>Principal</span><span><i class="sw secondary"></i>Secundario</span></div>
    </div>
    <div class="card">
      <h3>Cómo se hace</h3>
      ${ex.desc ? `<p>${esc(ex.desc)}</p>` : ''}
      ${ex.steps && ex.steps.length ? `<ol class="steps">${ex.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
      ${ex.tips ? `<p class="tip">💡 ${esc(ex.tips)}</p>` : ''}
    </div>
    ${ex.mistakes && ex.mistakes.length ? `<div class="card">
      <h3>Errores comunes</h3>
      <ul class="mistakes">${ex.mistakes.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
    </div>` : ''}
    <a class="card video-link" href="https://www.youtube.com/results?search_query=${encodeURIComponent(ex.name + ' técnica ejercicio')}" target="_blank" rel="noopener">
      <span class="yt" aria-hidden="true">▶</span>
      <span class="grow"><strong>Ver vídeos con personas reales</strong><small>Abre YouTube con la búsqueda de este ejercicio (necesita conexión)</small></span><span class="chev">›</span>
    </a>
    <div class="card">
      <h3>Tu progreso</h3>
      ${hist.length ? `
        <div class="stats3 compact">
          <div class="stat"><small>${metric.label}</small><strong>${fmtNum(Math.round(best * 10) / 10)}</strong><span>${metric.unit}</span></div>
          ${maxKg ? `<div class="stat"><small>Peso máximo</small><strong>${fmtNum(maxKg)}</strong><span>kg</span></div>` : ''}
          <div class="stat"><small>Sesiones</small><strong>${hist.length}</strong><span>registradas</span></div>
        </div>
        <div id="exChart"></div>
        <h4>Últimas sesiones</h4>
        <div class="list">${hist.slice(0, 6).map(h => `<a class="row" href="#/sesion/${h.sessionId}"><span class="grow"><strong>${fmtDate(h.date)}</strong><small>${h.sets.map(s => fmtSet(ex.type, s)).join(' · ')}</small></span><span class="chev">›</span></a>`).join('')}</div>
      ` : '<p class="muted">Todavía no has registrado este ejercicio. Cuando lo hagas verás aquí tu evolución.</p>'}
    </div>
    ${ex.custom ? `<div class="btn-row"><a class="btn ghost grow" href="#/ejercicio/${ex.id}/editar">Editar</a><button class="btn ghost danger-text" id="exDel">Eliminar</button></div>` : ''}`;

  cleanups.push(Illus.animate($('#anim'), ex.pattern, { controls: true, muscle: ex.muscle }));
  if (hist.length) {
    const pts = hist.slice().reverse().map(h => ({ x: h.date, y: h[metric.k] })).filter(p => p.y > 0);
    Charts.line($('#exChart'), pts, { unit: metric.unit, label: metric.label, decimals: ex.type === 'weight' ? 1 : 0, height: 170 });
  }
  if (ex.custom) $('#exDel').onclick = async () => {
    if (await confirmModal('Eliminar ejercicio', 'Se quitará de la biblioteca. El historial ya guardado se conserva.', 'Eliminar', true)) {
      Store.deleteExercise(ex.id); location.hash = '#/ejercicios';
    }
  };
}

function viewExerciseForm(id) {
  const ex = id ? Store.exercises().find(e => e.id === id && e.custom) : null;
  if (id && !ex) { location.hash = '#/ejercicios'; return; }
  const e = ex || { name: '', muscle: 'pecho', secondary: [], type: 'weight', equipment: 'Barra', pattern: 'bench', desc: '', steps: [], tips: '' };
  header(ex ? 'Editar ejercicio' : 'Nuevo ejercicio', true);
  const opts = (obj, sel) => Object.keys(obj).map(k => `<option value="${k}" ${k === sel ? 'selected' : ''}>${typeof obj[k] === 'string' ? obj[k] : obj[k].label}</option>`).join('');
  app.innerHTML = `<div class="form">
    <label>Nombre<input class="input" id="fName" value="${esc(e.name)}"></label>
    <label>Músculo principal<select class="input" id="fMuscle">${opts(MUSCLES, e.muscle)}</select></label>
    <fieldset><legend>Músculos secundarios</legend><div class="chips">${Object.keys(MUSCLES).map(m => `<label class="chip check-chip"><input type="checkbox" value="${m}" ${e.secondary.includes(m) ? 'checked' : ''}>${MUSCLES[m]}</label>`).join('')}</div></fieldset>
    <label>Qué apuntas en cada serie<select class="input" id="fType">${opts(TYPES, e.type)}</select></label>
    <label>Material<select class="input" id="fEq">${EQUIPMENT.map(q => `<option ${q === e.equipment ? 'selected' : ''}>${q}</option>`).join('')}</select></label>
    <label>Animación del movimiento<select class="input" id="fPat">${Object.keys(Illus.PATTERNS).map(k => `<option value="${k}" ${k === e.pattern ? 'selected' : ''}>${Illus.PATTERNS[k].label}</option>`).join('')}</select></label>
    <div class="anim small" id="anim"></div>
    <label>Descripción<textarea class="input" id="fDesc" rows="3">${esc(e.desc)}</textarea></label>
    <label>Pasos (uno por línea)<textarea class="input" id="fSteps" rows="4">${esc((e.steps || []).join('\n'))}</textarea></label>
    <label>Consejo<input class="input" id="fTips" value="${esc(e.tips || '')}"></label>
    <label>Errores comunes (uno por línea)<textarea class="input" id="fMist" rows="3">${esc((e.mistakes || []).join('\n'))}</textarea></label>
    <button class="btn primary block" id="fSave">Guardar ejercicio</button>
  </div>`;
  let stop = Illus.animate($('#anim'), e.pattern, { muscle: e.muscle });
  cleanups.push(() => stop());
  const reanim = () => { stop(); stop = Illus.animate($('#anim'), $('#fPat').value, { muscle: $('#fMuscle').value }); };
  $('#fPat').onchange = reanim; $('#fMuscle').addEventListener('change', reanim);
  $('#fSave').onclick = () => {
    const name = $('#fName').value.trim(); if (!name) { toast('Ponle un nombre'); return; }
    const out = Object.assign({}, ex || {}, {
      name, muscle: $('#fMuscle').value, type: $('#fType').value, equipment: $('#fEq').value, pattern: $('#fPat').value,
      secondary: $$('fieldset input:checked').map(i => i.value).filter(m => m !== $('#fMuscle').value),
      desc: $('#fDesc').value.trim(), steps: $('#fSteps').value.split('\n').map(s => s.trim()).filter(Boolean), tips: $('#fTips').value.trim(),
      mistakes: $('#fMist').value.split('\n').map(s => s.trim()).filter(Boolean)
    });
    const saved = Store.saveExercise(out); toast('Ejercicio guardado'); location.hash = `#/ejercicio/${saved.id}`;
  };
}

/* ======================================================
   HISTORIAL
   ====================================================== */
function viewHistory() {
  header('Historial');
  const list = Store.sessions();
  if (!list.length) { app.innerHTML = `<div class="empty"><p>Aún no hay entrenos guardados.</p><a class="btn primary" href="#/rutinas">Empezar uno</a></div>`; return; }

  // Mini calendario de las últimas 12 semanas
  const days = new Set(list.map(s => { const d = new Date(s.start); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; }));
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 7 * 11);
  let cal = '';
  for (let w = 0; w < 12; w++) {
    cal += '<div class="cal-col">';
    for (let d = 0; d < 7; d++) {
      const day = new Date(start); day.setDate(start.getDate() + w * 7 + d);
      const k = `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`;
      cal += `<i class="${days.has(k) ? 'on' : ''} ${day > new Date() ? 'future' : ''}" title="${fmtDate(day.getTime())}"></i>`;
    }
    cal += '</div>';
  }

  let html = `<div class="card"><h3>Constancia · últimas 12 semanas</h3><div class="cal">${cal}</div><p class="muted small">Cada cuadrado es un día; los marcados son días con entreno.</p></div>`;
  let month = '';
  for (const s of list) {
    const m = fmtDate(s.start, { month: 'long', year: 'numeric' });
    if (m !== month) { month = m; html += `<h3 class="sec-title cap">${m}</h3>`; }
    const sets = s.items.reduce((n, it) => n + it.sets.length, 0);
    html += `<a class="card row session-row" href="#/sesion/${s.id}">
      <span class="date-badge"><strong>${new Date(s.start).getDate()}</strong><small>${fmtDate(s.start, { weekday: 'short' })}</small></span>
      <span class="grow"><strong>${esc(s.name)}</strong><small>${fmtClock(s.end - s.start)} · ${sets} series${s.volume ? ` · ${fmtNum(Math.round(s.volume))} kg` : ''}${s.prs && s.prs.length ? ` · 🏆 ${s.prs.length}` : ''}</small></span>
      <span class="chev">›</span></a>`;
  }
  app.innerHTML = html;
}

function viewSession(id) {
  const s = Store.session(id);
  header('Entreno', true);
  if (!s) { app.innerHTML = '<p class="muted pad">Entreno no encontrado.</p>'; return; }
  const sets = s.items.reduce((n, it) => n + it.sets.length, 0);
  app.innerHTML = `
    <div class="card">
      <h2>${esc(s.name)}</h2>
      <p class="muted cap">${fmtDate(s.start, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · ${new Date(s.start).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</p>
      <div class="stats3 compact">
        <div class="stat"><small>Duración</small><strong>${fmtClock(s.end - s.start)}</strong></div>
        <div class="stat"><small>Series</small><strong>${sets}</strong></div>
        <div class="stat"><small>Volumen</small><strong>${fmtNum(Math.round(s.volume || 0))} kg</strong></div>
      </div>
      ${s.prs && s.prs.length ? `<div class="prs"><h4>🏆 Récords personales</h4>${s.prs.map(p => `<p><strong>${esc(Store.exercise(p.exerciseId).name)}</strong>: ${esc(p.text)}</p>`).join('')}</div>` : ''}
    </div>
    ${s.items.map(it => {
      const ex = Store.exercise(it.exerciseId);
      return `<div class="card">
        <a class="wk-ex-title" href="#/ejercicio/${ex.id}">${Illus.thumb(ex.pattern)}<span><strong>${esc(ex.name)}</strong><small>${esc(it.section || MUSCLES[ex.muscle])}</small></span></a>
        <table class="sets readonly"><tbody>${it.sets.map((st, j) => `<tr><td class="setn">${j + 1}</td><td>${fmtSet(ex.type, st)}</td><td class="muted">${ex.type === 'weight' && st.kg && st.reps ? '1RM ≈ ' + fmtNum(Math.round(Store.e1rm(st.kg, st.reps) * 10) / 10) : ''}</td></tr>`).join('')}</tbody></table>
      </div>`;
    }).join('')}
    <div class="btn-row">
      ${Store.routine(s.routineId) ? `<button class="btn primary grow" id="again">Repetir rutina</button>` : ''}
      <button class="btn ghost danger-text" id="sDel">Eliminar</button>
    </div>`;
  if ($('#again')) $('#again').onclick = () => startWorkout(s.routineId);
  $('#sDel').onclick = async () => {
    if (await confirmModal('Eliminar entreno', 'Se borrará este entreno del historial.', 'Eliminar', true)) { Store.deleteSession(s.id); toast('Entreno eliminado'); location.hash = '#/historial'; }
  };
}

/* ======================================================
   PESO CORPORAL
   ====================================================== */
let weightRange = 90;
function viewWeight() {
  header('Peso corporal');
  const all = Store.weights();
  const last = all[all.length - 1];
  const goal = Store.settings().goalWeight;
  const ago = (days) => { const t = Date.now() - days * 86400000; const prev = all.filter(w => isoToMs(w.date) <= t); return prev[prev.length - 1]; };
  const w30 = ago(30);
  const diff = (a, b) => a && b ? a.kg - b.kg : null;
  const sign = (n) => n == null ? '—' : (n > 0 ? '+' : '') + fmtNum(Math.round(n * 10) / 10);
  const d30 = diff(last, w30), dAll = diff(last, all[0]);

  app.innerHTML = `
    <form class="card weight-form" id="wForm">
      <h3>Registrar peso</h3>
      <div class="ed-grid two">
        <label>Fecha<input class="input" type="date" id="wDate" value="${todayISO()}" max="${todayISO()}"></label>
        <label>Peso (kg)<input class="input" id="wKg" inputmode="decimal" placeholder="${last ? fmtNum(last.kg) : '75,0'}" autocomplete="off"></label>
      </div>
      <button class="btn primary block" type="submit">Guardar</button>
    </form>
    <div class="stats3">
      <div class="stat"><small>Actual</small><strong>${last ? fmtNum(last.kg) : '—'}</strong><span>kg</span></div>
      <div class="stat"><small>Últimos 30 días</small><strong>${sign(d30)}</strong><span>kg</span></div>
      <div class="stat"><small>Desde el inicio</small><strong>${sign(dAll)}</strong><span>kg</span></div>
    </div>
    <div class="card">
      <div class="section-head"><h3>Evolución</h3>
        <button class="btn sm ghost" id="goalBtn">${goal ? `Objetivo: ${fmtNum(goal)} kg` : 'Fijar objetivo'}</button></div>
      <div class="chips" id="wRange">${[[30, '1 mes'], [90, '3 meses'], [180, '6 meses'], [365, '1 año'], [0, 'Todo']].map(([d, l]) => `<button class="chip ${weightRange === d ? 'on' : ''}" data-d="${d}">${l}</button>`).join('')}</div>
      <div id="wChart"></div>
    </div>
    <div class="card">
      <h3>Registros</h3>
      <div class="list">${all.slice().reverse().map((w, i, arr) => {
        const prev = arr[i + 1]; const d = prev ? w.kg - prev.kg : null;
        return `<div class="row"><span class="grow"><strong>${fmtNum(w.kg)} kg</strong><small class="cap">${fmtDate(isoToMs(w.date), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</small></span>
          ${d != null ? `<span class="delta">${sign(d)}</span>` : ''}<button class="icon-btn sm" data-del="${w.id}" aria-label="Borrar registro">✕</button></div>`;
      }).join('') || '<p class="muted">Sin registros todavía.</p>'}</div>
    </div>`;

  const drawChart = () => {
    const from = weightRange ? Date.now() - weightRange * 86400000 : 0;
    const pts = all.filter(w => isoToMs(w.date) >= from).map(w => ({ x: isoToMs(w.date), y: w.kg }));
    Charts.line($('#wChart'), pts, { unit: 'kg', goal, label: 'Peso corporal', empty: 'Registra tu peso para ver la gráfica.' });
  };
  drawChart();
  $('#wRange').onclick = (e) => { const b = e.target.closest('[data-d]'); if (!b) return; weightRange = +b.dataset.d; $$('#wRange .chip').forEach(c => c.classList.toggle('on', c === b)); drawChart(); };
  $('#wForm').onsubmit = (e) => {
    e.preventDefault();
    const kg = num($('#wKg').value), date = $('#wDate').value;
    if (!kg || kg < 20 || kg > 400) { toast('Introduce un peso válido'); return; }
    Store.addWeight(date, kg); toast('Peso guardado'); router();
  };
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    if (await confirmModal('Borrar registro', '¿Borrar este registro de peso?', 'Borrar', true)) { Store.deleteWeight(b.dataset.del); router(); }
  });
  $('#goalBtn').onclick = async () => {
    const v = await modal({
      title: 'Peso objetivo', body: `<label>Objetivo (kg)<input class="input" id="gKg" inputmode="decimal" value="${goal ? fmtNum(goal) : ''}" placeholder="Déjalo vacío para quitarlo"></label>`,
      actions: [{ label: 'Cancelar', value: null, cls: 'ghost' }, { label: 'Guardar', value: (r) => $('#gKg', r).value || 'none', cls: 'primary' }]
    });
    if (v == null) return;
    Store.setSetting('goalWeight', v === 'none' ? null : num(v)); router();
  };
}

/* ======================================================
   AJUSTES
   ====================================================== */
function viewSettings() {
  header('Ajustes', true);
  const st = Store.settings();
  app.innerHTML = `
    <div class="card form">
      <h3>Entreno</h3>
      <label>Descanso por defecto al añadir ejercicios (segundos)<input class="input" type="number" min="0" step="5" id="sRest" value="${st.defaultRest}"></label>
      <label class="check"><input type="checkbox" id="sSound" ${st.sound ? 'checked' : ''}> Aviso sonoro al terminar el descanso</label>
    </div>
    ${Nutri.settingsCardHTML()}
    <div class="card" id="installCard">
      <h3>Instalar en el móvil</h3>
      ${isStandalone() ? '<p class="muted small">✅ Ya estás usando MyFitString como app instalada.</p>' : `
        ${installPrompt ? '<button class="btn primary block" id="installBtn">Instalar MyFitString</button>' : ''}
        <p class="muted small"><strong>Android (Chrome):</strong> menú ⋮ → <em>Instalar aplicación</em> o <em>Añadir a pantalla de inicio</em>.</p>
        <p class="muted small"><strong>iPhone (Safari):</strong> botón Compartir ⬆ → <em>Añadir a pantalla de inicio</em>.</p>`}
      <p class="muted small">Una vez instalada funciona sin conexión en el gimnasio.</p>
    </div>
    <div class="card">
      <h3>Tus datos</h3>
      <p class="muted small">Todo se guarda en este navegador (localStorage). Si cambias de navegador o de dispositivo, o borras los datos del navegador, se pierde. Haz copias de seguridad de vez en cuando.</p>
      <div class="btn-col">
        <button class="btn ghost block" id="exp">⬇ Exportar copia de seguridad (.json)</button>
        <label class="btn ghost block file-btn">⬆ Importar copia de seguridad<input type="file" id="imp" accept="application/json,.json" hidden></label>
        <button class="btn ghost block" id="seed">Recuperar las rutinas iniciales</button>
        <button class="btn ghost block danger-text" id="reset">Borrar todos los datos</button>
      </div>
    </div>
    <p class="muted small center">MyFitString · versión 0.5.1</p>`;
  if ($('#installBtn')) $('#installBtn').onclick = async () => {
    installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; router();
  };
  Nutri.bindSettings();
  $('#sRest').onchange = (e) => Store.setSetting('defaultRest', Math.max(0, parseInt(e.target.value) || 0));
  $('#sSound').onchange = (e) => Store.setSetting('sound', e.target.checked);
  $('#exp').onclick = () => {
    const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `myfitstring-${todayISO()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#imp').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    if (!await confirmModal('Importar copia', 'Esto sustituirá todos tus datos actuales por los del archivo.', 'Importar', true)) return;
    try { Store.importJSON(await f.text()); toast('Datos importados'); location.hash = '#/rutinas'; }
    catch (err) { toast('No se pudo importar: archivo no válido'); }
  };
  $('#seed').onclick = () => { Store.restoreSeedRoutines(); toast('Rutinas iniciales recuperadas'); };
  $('#reset').onclick = async () => {
    if (await confirmModal('Borrar todo', 'Se borrarán rutinas, entrenos, registros de peso y comidas. No se puede deshacer.', 'Borrar todo', true)) {
      Store.reset(); Rest.stop(); toast('Datos borrados'); location.hash = '#/rutinas';
    }
  };
}

/* ---------------- App instalable (PWA) ---------------- */
let installPrompt = null;
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); installPrompt = e;
  if (location.hash === '#/ajustes') router();
});
window.addEventListener('appinstalled', () => { installPrompt = null; toast('¡App instalada!'); });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
}
/* Pide al navegador que no borre los datos guardados por falta de espacio */
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });

/* ---------------- Arranque ---------------- */
router();
