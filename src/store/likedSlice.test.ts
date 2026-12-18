import { describe, expect, it } from 'vitest';
import likedReducer, {
	clearLiked,
	selectIsLiked,
	selectLikedCount,
	selectLikedDuration,
	toggleLiked,
} from './likedSlice';
import { makeTrack } from '../test/utils';

describe('likedSlice', () => {
	it('il primo toggle salva il brano intero, il secondo lo toglie', () => {
		const track = makeTrack(1);
		const added = likedReducer(undefined, toggleLiked(track));
		expect(added.items).toEqual([track]);

		const removed = likedReducer(added, toggleLiked(track));
		expect(removed.items).toEqual([]);
	});

	it('i selettori danno conteggio e durata totale, e clearLiked svuota', () => {
		let state = likedReducer(undefined, toggleLiked(makeTrack(1, 'A', 100)));
		state = likedReducer(state, toggleLiked(makeTrack(2, 'B', 50)));

		expect(selectLikedCount({ liked: state })).toBe(2);
		expect(selectLikedDuration({ liked: state })).toBe(150);
		expect(selectIsLiked({ liked: state }, 2)).toBe(true);

		state = likedReducer(state, clearLiked());
		expect(selectLikedCount({ liked: state })).toBe(0);
	});
});
