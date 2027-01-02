import { sequences } from './readings.js';
import { doa } from './doa.js';

function newProgress() {
  return { index: 0, part: 0, counts: {}, repetitions: 3 };
}

export function newSession() {
  return { mode: 'pendek', praying: false, pendek: newProgress(), panjang: newProgress() };
}

export function getReading(state) {
  const steps = sequences[state.mode];
  const progress = state[state.mode];
  const entry = state.praying ? doa : steps[progress.index];
  return { ...progress, entry, total: steps.length, last: progress.index === steps.length - 1 };
}

// Keep each guide’s position and repetition limit separate from the daily totals.
export function updateSession(state, action) {
  const { mode, praying } = state;
  const { index, entry, last, total, counts, repetitions, part } = getReading(state);
  const update = patch => ({ ...state, [mode]: { ...state[mode], ...patch } });
  const grouped = entry.id === 'zikir';

  switch (action.type) {
    case 'select':
      if (action.value === 'doa') return { ...state, praying: true };
      if (!Object.hasOwn(sequences, action.value)) return state;
      return { ...state, mode: action.value, praying: false };
    case 'jump':
      if (praying || !Number.isInteger(action.value) || action.value < 0 || action.value >= total) return state;
      return update({ index: action.value, part: 0 });
    case 'part':
      if (!grouped || !Number.isInteger(action.value) || !entry.lines[action.value]) return state;
      return update({ part: action.value });
    case 'next':
      if (praying) return state;
      if (action.byPart && grouped && part < entry.lines.length - 1) return update({ part: part + 1 });
      return last ? { ...state, praying: true } : update({ index: index + 1, part: 0 });
    case 'back': {
      if (praying) return { ...state, praying: false };
      if (action.byPart && grouped && part > 0) return update({ part: part - 1 });
      const prev = sequences[mode][index - 1];
      return update({ index: Math.max(0, index - 1), part: action.byPart && prev?.id === 'zikir' ? prev.lines.length - 1 : 0 });
    }
    case 'target': {
      if (!entry.targets?.includes(action.value)) return state;
      const key = entry.lines[0].label;
      return update({ repetitions: action.value, counts: {
        ...counts, [key]: Math.min(counts[key] ?? 0, action.value),
      } });
    }
    case 'count': {
      const line = entry.lines[action.line];
      if (!line?.count || ![1, -1].includes(action.by)) return state;
      const limit = entry.targets ? repetitions : line.count;
      const value = Math.min(limit, Math.max(0, (counts[line.label] ?? 0) + action.by));
      return update({ counts: { ...counts, [line.label]: value } });
    }
    case 'restart':
      return { ...state, praying: false, [mode]: newProgress() };
    default:
      return state;
  }
}

// Only a successful counter press contributes to the daily record. Resets,
// navigation and a change from 7 to 3 repetitions are not new readings.
export function wiridStep(state, action) {
  const next = updateSession(state, action);
  if (action.type !== 'count' || state === next) return { next };
  const { entry, counts } = getReading(state);
  const name = entry.lines[action.line].label;
  const by = getReading(next).counts[name] - (counts[name] ?? 0);
  return { next, change: by ? { type: 'wirid', name, by } : null };
}
