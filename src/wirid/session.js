import { sequences } from './readings.js';
import { doa } from './doa.js';

function newProgress() {
  return { index: 0, counts: {}, repetitions: 3 };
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

// The two guides can be browsed independently. Neither one writes to the daily tracker.
export function updateSession(state, action) {
  const { mode, praying } = state;
  const { index, entry, last, total, counts, repetitions } = getReading(state);
  const update = patch => ({ ...state, [mode]: { ...state[mode], ...patch } });

  switch (action.type) {
    case 'select':
      if (action.value === 'doa') return { ...state, praying: true };
      if (!Object.hasOwn(sequences, action.value)) return state;
      return { ...state, mode: action.value, praying: false };
    case 'jump':
      if (praying || !Number.isInteger(action.value) || action.value < 0 || action.value >= total) return state;
      return update({ index: action.value });
    case 'next':
      if (praying) return state;
      return last ? { ...state, praying: true } : update({ index: index + 1 });
    case 'back':
      if (praying) return { ...state, praying: false };
      return update({ index: Math.max(0, index - 1) });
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
