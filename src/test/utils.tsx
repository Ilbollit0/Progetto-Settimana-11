import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { makeStore, type RootState } from '../store/store';
import type { DeezerTrack, Track } from '../types';

// Brano finto per i test: solo id e titolo cambiano, il resto è uguale
export const makeTrack = (id: number, title = `Brano ${id}`, duration = 180): Track => ({
	id,
	title,
	duration,
	preview: `https://example.com/${id}.mp3`,
	artist: { id: 1, name: 'Pink Floyd', picture: '' },
	album: { id: 10, title: 'Wish You Were Here', cover: '' },
});

// Lo stesso brano come lo manda Deezer, per le risposte finte di fetch
export const makeDeezerTrack = (id: number, title: string): DeezerTrack => ({
	id,
	title,
	duration: 200,
	preview: `https://example.com/${id}.mp3`,
	artist: { id: 1, name: 'Pink Floyd' },
	album: { id: 10, title: 'Wish You Were Here' },
});

// Risposta finta di fetch, con il JSON dato
export const jsonResponse = (body: unknown) =>
	new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } });

// Monta un componente con uno store nuovo e un router in memoria sull'indirizzo dato
export const renderWithProviders = (
	ui: ReactElement,
	{ route = '/', preloadedState }: { route?: string; preloadedState?: Partial<RootState> } = {},
) => {
	const store = makeStore(preloadedState);
	const result = render(
		<Provider store={store}>
			<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
		</Provider>,
	);
	return { store, ...result };
};
