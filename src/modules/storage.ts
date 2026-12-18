import type { Track } from '../types';

// Voci del localStorage: una per ogni parte dello stato da conservare
export const STORAGE_KEYS = {
	liked: 'epitunes-liked',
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

// Stato salvato, da passare allo store come preloadedState all'apertura dell'app
export const loadState = () => ({
	liked: { items: readList(STORAGE_KEYS.liked) },
});

// Riscrive nel localStorage le parti da conservare; la chiama store.subscribe
export const saveState = (state: { liked: { items: Track[] } }) => {
	try {
		localStorage.setItem(STORAGE_KEYS.liked, JSON.stringify(state.liked.items));
	} catch {
		// localStorage pieno o bloccato: l'app continua a funzionare, solo senza salvare
	}
};
