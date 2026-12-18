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

// Album come lo usa l'app (pagina Album)
export type Album = {
	id: number;
	title: string;
	cover: string;
	// "2011-09-26"
	releaseDate: string;
	artist: { id: number; name: string };
	tracks: Track[];
};

// Album nella risposta di Deezer (/album/:id): solo i campi che leggiamo
export type DeezerAlbum = {
	id: number;
	title: string;
	cover_medium?: string;
	cover_big?: string;
	release_date?: string;
	artist: { id: number; name: string; picture_xl?: string };
	tracks?: { data: DeezerTrack[] };
};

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
