import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Favourites from './Favourites';
import TrackCard from './TrackCard';
import { makeTrack, renderWithProviders } from '../test/utils';

describe('preferiti', () => {
	it('il cuore della card salva il brano e diventa pieno', async () => {
		const track = makeTrack(1, 'Time');
		const { store } = renderWithProviders(<TrackCard track={track} queue={[track]} />);

		await userEvent.click(screen.getByRole('button', { name: 'Aggiungi ai preferiti: Time' }));

		expect(store.getState().liked.items).toEqual([track]);
		expect(screen.getByRole('button', { name: 'Togli dai preferiti: Time' })).toHaveAttribute('aria-pressed', 'true');
	});

	it('la pagina mostra conteggio e durata, "Riproduci tutti" avvia il primo e "Svuota" toglie tutto', async () => {
		const liked = [makeTrack(1, 'Time', 60), makeTrack(2, 'Money', 65)];
		const { store } = renderWithProviders(<Favourites />, { preloadedState: { liked: { items: liked } } });

		expect(screen.getByText('2 brani · 2 min 5 s')).toBeInTheDocument();

		await userEvent.click(screen.getByRole('button', { name: 'Riproduci tutti' }));
		expect(store.getState().player.queue).toEqual(liked);
		expect(store.getState().player.index).toBe(0);

		await userEvent.click(screen.getByRole('button', { name: 'Svuota' }));
		expect(screen.getByText(/Nessun brano tra i preferiti/)).toBeInTheDocument();
	});
});
