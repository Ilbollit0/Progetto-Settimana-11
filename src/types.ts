// Brano come lo usa l'app: solo i campi che servono, presi dalla risposta di Deezer.
// Nello store (e nel localStorage) entra questo, non l'oggetto intero dell'API
export type Track = {
	id: number;
	title: string;
	// durata del brano intero, in secondi (l'anteprima ne dura 30)
	duration: number;
	// anteprima audio di 30 secondi, quella che suona il player
	preview: string;
	artist: {
		id: number;
		name: string;
		picture: string;
	};
	album: {
		id: number;
		title: string;
		cover: string;
	};
};

// Stato di una chiamata all'API, uguale per sezioni della Home e ricerca
export type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

// Brano nella risposta di Deezer (/search): solo i campi che leggiamo
export type DeezerTrack = {
	id: number;
	title: string;
	duration: number;
	preview: string;
	artist: {
		id: number;
		name: string;
		picture_medium?: string;
		picture_xl?: string;
	};
	album: {
		id: number;
		title: string;
		cover_medium?: string;
		cover_big?: string;
	};
};
