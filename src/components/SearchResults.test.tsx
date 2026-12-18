import { describe, expect, it, vi } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchResults from './SearchResults';
import { jsonResponse, makeDeezerTrack, renderWithProviders } from '../test/utils';

describe('SearchResults', () => {
	it('legge q dall’indirizzo, chiama l’API e mostra i brani trovati', async () => {
		const fetchSpy = vi
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(jsonResponse({ data: [makeDeezerTrack(1, 'Time'), makeDeezerTrack(2, 'Money')] }));

		renderWithProviders(<SearchResults />, { route: '/search?q=pink%20floyd' });

		expect(screen.getByRole('heading', { name: 'Risultati per “pink floyd”' })).toBeInTheDocument();
		expect(await screen.findByText('Time')).toBeInTheDocument();
		expect(screen.getByText('Money')).toBeInTheDocument();
		expect(String(fetchSpy.mock.calls[0][0])).toContain('search?q=pink%20floyd');
	});

	it('se la ricerca non trova niente lo dice', async () => {
		vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse({ data: [] }));

		renderWithProviders(<SearchResults />, { route: '/search?q=xyzxyz' });

		expect(await screen.findByText(/Nessun brano trovato per “xyzxyz”/)).toBeInTheDocument();
	});

	it('ordina i risultati per titolo senza richiamare l’API', async () => {
		const fetchSpy = vi
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(jsonResponse({ data: [makeDeezerTrack(1, 'Time'), makeDeezerTrack(2, 'Money')] }));

		renderWithProviders(<SearchResults />, { route: '/search?q=pink%20floyd' });
		await screen.findByText('Time');
		await userEvent.click(screen.getByRole('button', { name: 'Titolo' }));

		const titles = screen.getAllByText(/^(Time|Money)$/).map((element) => element.textContent);
		expect(titles).toEqual(['Money', 'Time']);
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		expect(within(screen.getByRole('group')).getByRole('button', { name: 'Titolo' })).toHaveAttribute(
			'aria-pressed',
			'true',
		);
	});
});
