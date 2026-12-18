import type { Track } from '../types';

export type SortKey = 'relevance' | 'title' | 'duration';

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
	{ key: 'relevance', label: 'Rilevanza' },
	{ key: 'title', label: 'Titolo' },
	{ key: 'duration', label: 'Durata' },
];

// Il valore che arriva dall'indirizzo (?ordine=...) può essere qualunque testo
export const isSortKey = (value: string | null): value is SortKey =>
	SORT_OPTIONS.some((option) => option.key === value);

// Ordina senza toccare l'array originale (che sta nello store): toSorted ne crea uno nuovo.
// Rilevanza = l'ordine in cui Deezer restituisce i risultati
export const sortTracks = (tracks: Track[], key: SortKey): Track[] => {
	if (key === 'title') return tracks.toSorted((a, b) => a.title.localeCompare(b.title, 'it'));
	if (key === 'duration') return tracks.toSorted((a, b) => a.duration - b.duration);
	return tracks;
};
