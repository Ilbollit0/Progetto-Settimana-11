import { describe, expect, it, vi } from 'vitest';
import { makeStore } from './store';
import { playNext, playPrevious, playQueue, selectCurrentTrack, toggleShuffle } from './playerSlice';
import { MAX_RECENT } from './recentSlice';
import { makeTrack } from '../test/utils';

const queue = [makeTrack(1), makeTrack(2), makeTrack(3)];

describe('player e ascoltati di recente', () => {
	it('playQueue aggiorna due slice: player e recent', () => {
		const store = makeStore();
		store.dispatch(playQueue({ queue, index: 1 }));

		const state = store.getState();
		expect(selectCurrentTrack(state)?.id).toBe(2);
		expect(state.player.isPlaying).toBe(true);
		expect(state.recent.items.map((track) => track.id)).toEqual([2]);
	});

	it('recent mette in testa l’ultimo brano, senza doppioni e al più MAX_RECENT', () => {
		const store = makeStore();
		const many = Array.from({ length: MAX_RECENT + 3 }, (_, i) => makeTrack(i + 1));
		many.forEach((_, index) => store.dispatch(playQueue({ queue: many, index })));
		store.dispatch(playQueue({ queue: many, index: 5 }));

		const ids = store.getState().recent.items.map((track) => track.id);
		expect(ids).toHaveLength(MAX_RECENT);
		expect(ids[0]).toBe(6);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('Successivo e Precedente si muovono nella coda; a fine coda il passaggio automatico si ferma', () => {
		const store = makeStore();
		store.dispatch(playQueue({ queue, index: 0 }));

		store.dispatch(playNext());
		expect(selectCurrentTrack(store.getState())?.id).toBe(2);
		store.dispatch(playPrevious());
		expect(selectCurrentTrack(store.getState())?.id).toBe(1);

		store.dispatch(playQueue({ queue, index: 2 }));
		store.dispatch(playNext(true));
		expect(selectCurrentTrack(store.getState())?.id).toBe(3);
		expect(store.getState().player.isPlaying).toBe(false);
	});

	it('con lo shuffle Successivo sceglie un brano a caso diverso da quello in ascolto', () => {
		const store = makeStore();
		store.dispatch(playQueue({ queue, index: 0 }));
		store.dispatch(toggleShuffle());
		// il primo numero casuale ridà l'indice 0 (lo stesso brano), il secondo l'indice 2
		vi.spyOn(Math, 'random').mockReturnValueOnce(0.1).mockReturnValueOnce(0.9);

		store.dispatch(playNext());
		expect(selectCurrentTrack(store.getState())?.id).toBe(3);
	});
});
