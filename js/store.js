/* =========================================================
   Almacenamiento local (localStorage) y consultas sobre
   el historial. Todo se guarda en tu navegador.
   ========================================================= */

const Store = (() => {
  const KEY = 'mfs_v1';
  const empty = () => ({
    version: 1,
    customExercises: [],
    routines: JSON.parse(JSON.stringify(SEED_ROUTINES)),
    seeded: SEED_ROUTINES.map(r => r.id),
    migrations: ['pretemp-first'],
    sessions: [],
    weights: [],
    meals: [],
    active: null,
    settings: { defaultRest: 90, goalWeight: null, sound: true, kcalGoal: null, proteinGoal: null, carbsGoal: null, fatGoal: null }
  });

  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)) || empty(); }
  catch (e) { db = empty(); }
  db.settings = Object.assign(empty().settings, db.settings || {});
  if (!Array.isArray(db.meals)) db.meals = [];

  /* Rutinas iniciales nuevas: se añaden a los datos que ya tienes sin tocar
     tus rutinas. Cada rutina inicial se añade una sola vez, así que si la
     borras no vuelve a aparecer (salvo con "Recuperar rutinas iniciales"). */
  const FIRST_SEED_IDS = ['dia-a', 'dia-b', 'dia-c', 'resistencia-a', 'resistencia-b'];
  function addNewSeedRoutines() {
    if (!Array.isArray(db.seeded)) db.seeded = FIRST_SEED_IDS.slice();
    let added = false;
    for (const r of SEED_ROUTINES) {
      if (db.seeded.includes(r.id)) continue;
      if (!db.routines.some(x => x.id === r.id)) db.routines.push(JSON.parse(JSON.stringify(r)));
      db.seeded.push(r.id); added = true;
    }
    return added;
  }
  /* v0.5.1: los días de Pre-temporada 2027 pasan a ser los Días A y B
     principales (arriba del todo) y los de noviembre se renombran para no
     confundirlos. Solo se renombran las rutinas que conservan su nombre original. */
  function pretempFirst() {
    if (!Array.isArray(db.migrations)) db.migrations = [];
    if (db.migrations.includes('pretemp-first')) return false;
    const rename = {
      'dia-a': ['Día A · Fuerza por contrastes'], 'dia-b': ['Día B · Fuerza por contrastes'],
      'pretemp-a': ['Pre-temporada 2027 · Día A (tren inferior)'],
      'pretemp-b': ['Pre-temporada 2027 · Día B (tronco, empuje y tracción)']
    };
    for (const r of db.routines) {
      const seed = SEED_ROUTINES.find(x => x.id === r.id);
      if (seed && rename[r.id] && rename[r.id].includes(r.name)) r.name = seed.name;
    }
    const first = ['pretemp-a', 'pretemp-b'].map(id => db.routines.find(r => r.id === id)).filter(Boolean);
    db.routines = first.concat(db.routines.filter(r => !first.includes(r)));
    db.migrations.push('pretemp-first');
    return true;
  }
  const added = addNewSeedRoutines();
  if (pretempFirst() || added) localStorage.setItem(KEY, JSON.stringify(db));

  const save = () => localStorage.setItem(KEY, JSON.stringify(db));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ---- Ejercicios ---- */
  const exercises = () => BUILTIN_EXERCISES.concat(db.customExercises);
  const exercise = (id) => exercises().find(e => e.id === id) ||
    { id, name: 'Ejercicio eliminado', muscle: 'cardio', secondary: [], type: 'weight', pattern: 'squat', desc: '', steps: [] };
  function saveExercise(ex) {
    if (!ex.id) { ex.id = 'c-' + uid(); ex.custom = true; db.customExercises.push(ex); }
    else { const i = db.customExercises.findIndex(e => e.id === ex.id); if (i >= 0) db.customExercises[i] = ex; }
    save(); return ex;
  }
  function deleteExercise(id) { db.customExercises = db.customExercises.filter(e => e.id !== id); save(); }

  /* ---- Rutinas ---- */
  const routines = () => db.routines;
  const routine = (id) => db.routines.find(r => r.id === id);
  function saveRoutine(r) {
    if (!r.id) { r.id = 'r-' + uid(); db.routines.push(r); }
    else { const i = db.routines.findIndex(x => x.id === r.id); if (i >= 0) db.routines[i] = r; else db.routines.push(r); }
    save(); return r;
  }
  function deleteRoutine(id) { db.routines = db.routines.filter(r => r.id !== id); save(); }

  /* ---- Sesiones ---- */
  const sessions = () => db.sessions.slice().sort((a, b) => b.start - a.start);
  const session = (id) => db.sessions.find(s => s.id === id);
  function addSession(s) { db.sessions.push(s); save(); }
  function deleteSession(id) { db.sessions = db.sessions.filter(s => s.id !== id); save(); }
  const lastSessionOf = (routineId) => sessions().find(s => s.routineId === routineId);

  /* Series de la última vez que hiciste un ejercicio.
     occurrence permite distinguir el mismo ejercicio repetido en una rutina (bloque 1 y 2). */
  function previousSets(exerciseId, routineId, occurrence = 0) {
    const list = sessions();
    const pick = (s) => {
      const matches = s.items.filter(it => it.exerciseId === exerciseId);
      return matches[occurrence] || matches[0];
    };
    const same = list.find(s => s.routineId === routineId && pick(s));
    const any = same || list.find(s => pick(s));
    return any ? { date: any.start, sets: pick(any).sets } : null;
  }

  /* 1RM estimado (fórmula de Epley) */
  const e1rm = (kg, reps) => (!kg || !reps) ? 0 : reps === 1 ? kg : kg * (1 + reps / 30);

  /* Historial de un ejercicio: una entrada por sesión */
  function exerciseHistory(exerciseId) {
    const out = [];
    for (const s of sessions()) {
      const sets = s.items.filter(it => it.exerciseId === exerciseId).flatMap(it => it.sets);
      if (!sets.length) continue;
      let best = 0, bestSet = null, volume = 0, maxKg = 0, maxReps = 0, maxSeg = 0, maxW = 0;
      for (const st of sets) {
        const kg = +st.kg || 0, reps = +st.reps || 0;
        const v = e1rm(kg, reps);
        if (v > best) { best = v; bestSet = st; }
        volume += kg * reps; maxKg = Math.max(maxKg, kg); maxReps = Math.max(maxReps, reps);
        maxSeg = Math.max(maxSeg, +st.seg || 0); maxW = Math.max(maxW, +st.w || 0);
      }
      out.push({ date: s.start, sessionId: s.id, sets, e1rm: best, bestSet, volume, maxKg, maxReps, maxSeg, maxW });
    }
    return out; // más reciente primero
  }
  function bestE1rm(exerciseId) {
    return exerciseHistory(exerciseId).reduce((m, h) => Math.max(m, h.e1rm), 0);
  }

  /* ---- Peso corporal ---- */
  const weights = () => db.weights.slice().sort((a, b) => a.date.localeCompare(b.date));
  function addWeight(date, kg) {
    const i = db.weights.findIndex(w => w.date === date);
    if (i >= 0) db.weights[i].kg = kg; else db.weights.push({ id: uid(), date, kg });
    save();
  }
  function deleteWeight(id) { db.weights = db.weights.filter(w => w.id !== id); save(); }

  /* ---- Nutrición: comidas ----
     { id, date: 'AAAA-MM-DD', time: 'HH:MM', type, name, kcal, p, c, f, items: [...], source, thumb?, confidence?, note? } */
  const meals = (date) => db.meals.filter(m => !date || m.date === date)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const meal = (id) => db.meals.find(m => m.id === id);
  function saveMeal(m) {
    if (!m.id) { m.id = 'm-' + uid(); db.meals.push(m); }
    else { const i = db.meals.findIndex(x => x.id === m.id); if (i >= 0) db.meals[i] = m; else db.meals.push(m); }
    save(); return m;
  }
  function deleteMeal(id) { db.meals = db.meals.filter(m => m.id !== id); save(); }

  /* ---- Entreno activo ---- */
  const active = () => db.active;
  function setActive(a) { db.active = a; save(); }

  /* ---- Ajustes y copia de seguridad ---- */
  const settings = () => db.settings;
  function setSetting(k, v) { db.settings[k] = v; save(); }
  const exportJSON = () => JSON.stringify(db, null, 2);
  function importJSON(text) {
    const data = JSON.parse(text);
    if (!data || !Array.isArray(data.routines) || !Array.isArray(data.sessions)) throw new Error('Archivo no válido');
    db = Object.assign(empty(), data);
    if (!Array.isArray(db.meals)) db.meals = [];
    db.settings = Object.assign(empty().settings, data.settings || {});
    if (!Array.isArray(data.seeded)) db.seeded = null; // copia antigua
    if (!Array.isArray(data.migrations)) db.migrations = [];
    addNewSeedRoutines();
    pretempFirst();
    save();
  }
  function reset() { db = empty(); save(); }
  function restoreSeedRoutines() {
    for (const r of SEED_ROUTINES) if (!routine(r.id)) db.routines.push(JSON.parse(JSON.stringify(r)));
    save();
  }

  return {
    uid, save, exercises, exercise, saveExercise, deleteExercise,
    routines, routine, saveRoutine, deleteRoutine,
    sessions, session, addSession, deleteSession, lastSessionOf, previousSets,
    e1rm, exerciseHistory, bestE1rm,
    weights, addWeight, deleteWeight,
    meals, meal, saveMeal, deleteMeal,
    active, setActive, settings, setSetting, exportJSON, importJSON, reset, restoreSeedRoutines
  };
})();
