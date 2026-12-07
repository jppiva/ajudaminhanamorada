import initialSeries from './series.json';

export const SERIES_CACHE_KEY = 'wizard-series';

export function readCachedSeries() {
  const stored = localStorage.getItem(SERIES_CACHE_KEY);

  if (stored === null) {
    localStorage.setItem(SERIES_CACHE_KEY, JSON.stringify(initialSeries));
    return initialSeries;
  }

  const series = JSON.parse(stored);

  if (!Array.isArray(series)) {
    throw new Error('Os dados locais das séries são inválidos.');
  }

  return series;
}

export function cacheSeries(series) {
  localStorage.setItem(SERIES_CACHE_KEY, JSON.stringify(series));
}

export async function refreshSeriesCache() {
  const response = await fetch('/api/series');

  if (!response.ok) {
    throw new Error(`Não foi possível carregar as séries (${response.status}).`);
  }

  const series = await response.json();

  if (!Array.isArray(series)) {
    throw new Error('A API local não retornou uma lista válida.');
  }

  cacheSeries(series);
  return series;
}
