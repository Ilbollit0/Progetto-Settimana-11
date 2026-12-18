import { createSlice } from '@reduxjs/toolkit';
import { playQueue } from './playerSlice';
import type { Track } from '../types';

// Quanti brani tiene "Ascoltati di recente"
export const MAX_RECENT = 12;

export type RecentState = {
	items: Track[];
};

const initialState: RecentState = { items: [] };

const recentSlice = createSlice({
	name: 'recent',
	initialState,
	reducers: {},
	// Nessuna action sua: ascolta playQueue del player.
	// Una sola action aggiorna due slice: player (cosa suona) e recent (cosa si è ascoltato)
	extraReducers: (builder) => {
		builder.addCase(playQueue, (state, action) => {
			const track = action.payload.queue[action.payload.index];
			if (!track) return;
			// l'ultimo ascoltato in testa, senza doppioni, al più MAX_RECENT
			const others = state.items.filter((item) => item.id !== track.id);
			state.items = [track, ...others].slice(0, MAX_RECENT);
		});
	},
});

export default recentSlice.reducer;

export const selectRecent = (state: { recent: RecentState }) => state.recent.items;
