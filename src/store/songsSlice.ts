import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchSongs } from '../modules/deezer';
import type { Status, Track } from '../types';

// Le sezioni della Home: id (chiave nello store), titolo e testo da cercare
export const HOME_SECTIONS = [
	{ id: 'rock', title: 'Rock classico', query: 'queen' },
	{ id: 'pop', title: 'Pop', query: 'katy perry' },
	{ id: 'hiphop', title: 'Hip hop', query: 'eminem' },
] as const;

export type HomeSection = (typeof HOME_SECTIONS)[number];

type SongsList = {
	status: Status;
	songs: Track[];
	error: string | null;
};

export type SongsState = {
	sections: Record<string, SongsList>;
	search: SongsList & { query: string };
};

const emptyList: SongsList = { status: 'idle', songs: [], error: null };

const initialState: SongsState = {
	sections: {},
	search: { ...emptyList, query: '' },
};

// Brani di una sezione della Home.
// condition: se la sezione è già caricata o in caricamento non si richiama l'API
// (tornando sulla Home, o con il doppio useEffect di StrictMode)
export const fetchSection = createAsyncThunk(
	'songs/fetchSection',
	(section: HomeSection, { signal }) => fetchSongs(section.query, signal),
	{
		condition: (section, { getState }) => {
			const { songs } = getState() as { songs: SongsState };
			const status = songs.sections[section.id]?.status;
			return status !== 'loading' && status !== 'succeeded';
		},
	},
);

// Ricerca dalla pagina SearchResults: il signal permette di annullarla
export const searchSongs = createAsyncThunk('songs/search', (query: string, { signal }) =>
	fetchSongs(query, signal),
);

const songsSlice = createSlice({
	name: 'songs',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchSection.pending, (state, action) => {
				state.sections[action.meta.arg.id] = { ...emptyList, status: 'loading' };
			})
			.addCase(fetchSection.fulfilled, (state, action) => {
				state.sections[action.meta.arg.id] = { status: 'succeeded', songs: action.payload, error: null };
			})
			.addCase(fetchSection.rejected, (state, action) => {
				state.sections[action.meta.arg.id] = {
					status: 'failed',
					songs: [],
					error: action.error.message ?? 'Errore',
				};
			})
			.addCase(searchSongs.pending, (state, action) => {
				state.search = { query: action.meta.arg, status: 'loading', songs: [], error: null };
			})
			.addCase(searchSongs.fulfilled, (state, action) => {
				state.search.status = 'succeeded';
				state.search.songs = action.payload;
			})
			.addCase(searchSongs.rejected, (state, action) => {
				// Ricerca annullata perché ne è partita un'altra: non è un errore da mostrare
				if (action.meta.aborted) return;
				state.search.status = 'failed';
				state.search.error = action.error.message ?? 'Errore';
			});
	},
});

export default songsSlice.reducer;
