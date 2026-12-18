import type { Track } from '../types';

// Voci del localStorage: una per ogni parte dello stato da conservare
export const STORAGE_KEYS = {
	liked: 'epitunes-liked',
	recent: 'epitunes-recent',
} as const;

// Legge una lista salvata: [] se manca, se il valore è rovinato (modificato a mano)
// o se il localStorage non è disponibile (es. navigazione privata con blocco dei dati)
const readList = (key: string): Track[] => {
	try {
		const value = JSON.parse(localStorage.getItem(key) ?? '[]');
		return Array.isArray(value) ? value : [];
	} catch {
		return [];
	}
};

const writeList = (key: string, list: Track[]) => {
	try {
		localStorage.setItem(key, JSON.stringify(list));
	} catch {
		// localStorage pieno o bloccato: l'app continua a funzionare, solo senza salvare
	}
};

type SavedState = {
	liked: { items: Track[] };
	recent: { items: Track[] };
};

// Stato salvato, da passare allo store come preloadedState all'apertura dell'app
export const loadState = (): SavedState => ({
	liked: { items: readList(STORAGE_KEYS.liked) },
	recent: { items: readList(STORAGE_KEYS.recent) },
});

// Riscrive nel localStorage le parti da conservare; la chiama store.subscribe
export const saveState = (state: SavedState) => {
	writeList(STORAGE_KEYS.liked, state.liked.items);
	writeList(STORAGE_KEYS.recent, state.recent.items);
};
