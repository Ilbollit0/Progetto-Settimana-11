import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppThunk } from './store';
import type { Track } from '../types';

export type PlayerState = {
	// coda: la lista da cui è partito il brano (una sezione della Home, i risultati, i preferiti...)
	queue: Track[];
	// posizione del brano in ascolto nella coda; -1 = nessun brano
	index: number;
	isPlaying: boolean;
	repeat: boolean;
	shuffle: boolean;
	// volume tra 0 e 1, come la proprietà volume dell'<audio>
	volume: number;
};

const initialState: PlayerState = {
	queue: [],
	index: -1,
	isPlaying: false,
	repeat: false,
	shuffle: false,
	volume: 0.8,
};

const playerSlice = createSlice({
	name: 'player',
	initialState,
	reducers: {
		// Fa partire il brano numero index della coda. È l'unica action che avvia un brano:
		// la ascolta anche recentSlice (extraReducers), che lo aggiunge agli ascoltati di recente
		playQueue: (state, action: PayloadAction<{ queue: Track[]; index: number }>) => {
			state.queue = action.payload.queue;
			state.index = action.payload.index;
			state.isPlaying = true;
		},
		togglePlay: (state) => {
			if (state.index !== -1) state.isPlaying = !state.isPlaying;
		},
		setPlaying: (state, action: PayloadAction<boolean>) => {
			state.isPlaying = action.payload;
		},
		toggleRepeat: (state) => {
			state.repeat = !state.repeat;
		},
		toggleShuffle: (state) => {
			state.shuffle = !state.shuffle;
		},
		setVolume: (state, action: PayloadAction<number>) => {
			// il valore resta tra 0 e 1 anche se arriva fuori scala
			state.volume = Math.min(Math.max(action.payload, 0), 1);
		},
	},
});

export const { playQueue, togglePlay, setPlaying, toggleRepeat, toggleShuffle, setVolume } =
	playerSlice.actions;
export default playerSlice.reducer;

type StateWithPlayer = { player: PlayerState };

export const selectCurrentTrack = (state: StateWithPlayer): Track | null =>
	state.player.queue[state.player.index] ?? null;

// Indice casuale diverso da quello attuale (con un solo brano resta quello)
const randomIndex = (length: number, current: number) => {
	if (length <= 1) return current;
	let next = current;
	while (next === current) next = Math.floor(Math.random() * length);
	return next;
};

// Brano successivo. Thunk: legge la coda dallo stato e poi riusa playQueue,
// così anche i brani avviati da Successivo entrano negli ascoltati di recente.
// auto = true quando lo chiama la fine del brano: in fondo alla coda il player si ferma
export const playNext =
	(auto = false): AppThunk =>
	(dispatch, getState) => {
		const { queue, index, shuffle } = getState().player;
		if (index === -1) return;
		if (shuffle) {
			dispatch(playQueue({ queue, index: randomIndex(queue.length, index) }));
			return;
		}
		if (index < queue.length - 1) {
			dispatch(playQueue({ queue, index: index + 1 }));
		} else if (auto) {
			dispatch(setPlaying(false));
		}
	};

// Brano precedente nella coda; al primo brano non fa niente
export const playPrevious = (): AppThunk => (dispatch, getState) => {
	const { queue, index } = getState().player;
	if (index > 0) dispatch(playQueue({ queue, index: index - 1 }));
};
