import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const seriesFile = path.join(process.cwd(), '.local-data', 'series.json');

export async function readSeries() {
  try {
    const contents = await readFile(seriesFile, 'utf8');
    const series = JSON.parse(contents);

    if (!Array.isArray(series)) {
      throw new Error('O arquivo local de séries não contém uma lista válida.');
    }

    return series;
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error;
    }

    return null;
  }
}

export async function loadSeries() {
  const savedSeries = await readSeries();

  if (savedSeries !== null) {
    return savedSeries;
  }

  const apiUrl = process.env.API_URL_HARRY;

  if (!apiUrl) {
    throw new Error('Configure API_URL_HARRY no arquivo .env para importar os bruxos.');
  }

  const sourceUrl = new URL(apiUrl);
  sourceUrl.searchParams.set('limit', '50');
  const response = await fetch(sourceUrl, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`A API de bruxos respondeu com status ${response.status}.`);
  }

  const payload = await response.json();
  const characters = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.data)
      ? payload.data
      : payload?.name && payload?.id
        ? [payload]
        : null;

  if (
    !Array.isArray(characters) ||
    !characters.every(
      (character) =>
        character &&
        typeof character.id === 'string' &&
        typeof character.name === 'string',
    )
  ) {
    throw new Error('A API de bruxos retornou dados em formato inválido.');
  }

  await writeSeries(characters);
  return characters;
}

export async function writeSeries(series) {
  await mkdir(path.dirname(seriesFile), { recursive: true });
  await writeFile(seriesFile, `${JSON.stringify(series, null, 2)}\n`, 'utf8');
}

export function createSeries(values) {
  return {
    alternate_names: [],
    species: '',
    gender: '',
    house: '',
    dateOfBirth: '',
    yearOfBirth: null,
    wizard: false,
    ancestry: '',
    eyeColour: '',
    hairColour: '',
    wand: {
      wood: '',
      core: '',
      length: null,
    },
    patronus: '',
    hogwartsStudent: false,
    hogwartsStaff: false,
    alternate_actors: [],
    alive: true,
    image: '',
    ...values,
    id: randomUUID(),
  };
}
