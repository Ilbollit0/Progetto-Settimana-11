import { describe, expect, it } from 'vitest';
import { STORAGE_KEYS, loadState, saveState } from './storage';
import { makeTrack } from '../test/utils';

describe('persistenza nel localStorage', () => {
	it('saveState scrive le voci liked e recent, loadState le rilegge', () => {
		const liked = [makeTrack(1)];
		const recent = [makeTrack(2), makeTrack(3)];
		saveState({ liked: { items: liked }, recent: { items: recent } });

		expect(localStorage.getItem(STORAGE_KEYS.liked)).not.toBeNull();
		expect(loadState()).toEqual({ liked: { items: liked }, recent: { items: recent } });
	});

	it('un valore rovinato non blocca l’app: loadState riparte da liste vuote', () => {
		localStorage.setItem(STORAGE_KEYS.liked, '{non è JSON');
		localStorage.setItem(STORAGE_KEYS.recent, '"una stringa"');

		expect(loadState()).toEqual({ liked: { items: [] }, recent: { items: [] } });
	});
});
