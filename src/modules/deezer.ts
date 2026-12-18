import type { DeezerTrack, Track } from '../types';

// Proxy di Strive School verso l'API di Deezer: risponde senza chiave
export const API_BASE = 'https://striveschool-api.herokuapp.com/api/deezer';

// Dal brano di Deezer al nostro Track: l'unico punto che conosce i nomi dei campi dell'API
export const toTrack = (raw: DeezerTrack): Track => ({
	id: raw.id,
	title: raw.title,
	duration: raw.duration,
	preview: raw.preview,
	artist: {
		id: raw.artist.id,
		name: raw.artist.name,
		picture: raw.artist.picture_xl ?? raw.artist.picture_medium ?? '',
	},
	album: {
		id: raw.album.id,
		title: raw.album.title,
		cover: raw.album.cover_big ?? raw.album.cover_medium ?? '',
	},
});

// Ricerca dei brani: GET /search?q=...
// signal arriva da createAsyncThunk: con abort() la richiesta si interrompe
export const fetchSongs = async (query: string, signal?: AbortSignal): Promise<Track[]> => {
	const response = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`, { signal });
	if (!response.ok) throw new Error(`Risposta HTTP ${response.status}`);
	const json: { data?: DeezerTrack[]; error?: { message?: string } } = await response.json();
	// Deezer può rispondere 200 con un oggetto error al posto di data
	if (json.error) throw new Error(json.error.message ?? 'Errore dell’API');
	// Senza anteprima non c'è niente da ascoltare: quei brani non si mostrano
	return (json.data ?? []).filter((raw) => raw.preview).map(toTrack);
};
