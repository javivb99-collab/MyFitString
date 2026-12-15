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
    sessions: [],
    weights: [],
    active: null,
    settings: { defaultRest: 90, goalWeight: null, sound: true }
  });

  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)) || empty(); }
  catch (e) { db = empty(); }
  db.settings = Object.assign(empty().settings, db.settings || {});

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
    db.settings = Object.assign(empty().settings, data.settings || {});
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
    active, setActive, settings, setSetting, exportJSON, importJSON, reset, restoreSeedRoutines
  };
})();
