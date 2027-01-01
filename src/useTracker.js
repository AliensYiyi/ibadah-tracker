import { useEffect, useMemo, useState } from 'react';
import { localToday, prayerHistory, validDate } from './lib/prayers.js';
import { createDailyData, readRecords, recordPrefix, trackingKey } from './lib/records.js';
import { quranHistory } from './quran/progress.js';

function initialRecords(today) {
  try {
    return readRecords(localStorage, today);
  } catch {
    return { start: today, records: {}, unavailable: true };
  }
}

export default function useTracker() {
  const [today, setToday] = useState(localToday);
  // A null selection follows the phone's clock, even when the PWA resumes tomorrow.
  const [pastDate, setPastDate] = useState(null);
  const selectedDate = pastDate ?? today;
  const [{ records, start, unavailable }, setBook] = useState(() => initialRecords(today));
  const [saveError, setSaveError] = useState(Boolean(unavailable));
  const history = useMemo(() => prayerHistory(records, start, today), [records, start, today]);
  const quranBook = useMemo(() => quranHistory(records, today), [records, today]);
  const daily = records[selectedDate] ?? createDailyData();

  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      setToday(localToday());
      timer = setTimeout(refresh, midnight - now + 100);
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);

  useEffect(() => {
    if (unavailable) return;
    try {
      localStorage.setItem(trackingKey, start);
    } catch {
      setSaveError(true);
    }
  }, [start, unavailable]);

  useEffect(() => {
    function sync(event) {
      if (event.key === trackingKey || event.key?.startsWith(recordPrefix) || event.key === null) {
        setBook(initialRecords(today));
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [today]);

  function selectDate(date) {
    if (validDate(date) && date <= today) setPastDate(date === today ? null : date);
  }

  function changeStart(date) {
    if (!validDate(date) || date > today) return;
    setBook((book) => ({ ...book, start: date }));
    if (selectedDate < date) selectDate(date);
  }

  // Only an edit writes a date. Browsing the calendar never creates or overwrites a day.
  function setDaily(update) {
    const next = update(daily);
    setBook((book) => ({ ...book, records: { ...book.records, [selectedDate]: next } }));
    try {
      localStorage.setItem(recordPrefix + selectedDate, JSON.stringify(next));
    } catch {
      setSaveError(true);
    }
  }

  return { daily, setDaily, history, quranBook, records, selectedDate, selectDate, changeStart, saveError };
}
