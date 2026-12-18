import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Track } from '../types';

export type LikedState = {
	// il brano intero, non solo l'id: la pagina Preferiti lo mostra senza richiamare l'API
	items: Track[];
};

const initialState: LikedState = { items: [] };

const likedSlice = createSlice({
	name: 'liked',
	initialState,
	reducers: {
		// Primo clic sul cuore: aggiunge (in testa); secondo clic: toglie
		toggleLiked: (state, action: PayloadAction<Track>) => {
			const index = state.items.findIndex((track) => track.id === action.payload.id);
			if (index === -1) state.items.unshift(action.payload);
			else state.items.splice(index, 1);
		},
		clearLiked: (state) => {
			state.items = [];
		},
	},
});

export const { toggleLiked, clearLiked } = likedSlice.actions;
export default likedSlice.reducer;

// Selettori: i componenti leggono lo stato da qui, non dalla forma dello store
type StateWithLiked = { liked: LikedState };

export const selectLiked = (state: StateWithLiked) => state.liked.items;
export const selectLikedCount = (state: StateWithLiked) => state.liked.items.length;
export const selectIsLiked = (state: StateWithLiked, id: number) =>
	state.liked.items.some((track) => track.id === id);

// Valore derivato: la somma si ricalcola solo quando cambia la lista
export const selectLikedDuration = createSelector([selectLiked], (items) =>
	items.reduce((total, track) => total + track.duration, 0),
);
