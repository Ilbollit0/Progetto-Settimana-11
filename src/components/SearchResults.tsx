import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import TrackCard from './TrackCard';
import StatusMessage from './StatusMessage';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { searchSongs } from '../store/songsSlice';
import { SORT_OPTIONS, isSortKey, sortTracks } from '../modules/sortTracks';

function SearchResults() {
	// q arriva dall'indirizzo: /search?q=pink%20floyd -> "pink floyd"
	const [searchParams, setSearchParams] = useSearchParams();
	const query = searchParams.get('q')?.trim() ?? '';
	// Anche l'ordinamento sta nell'indirizzo: ricaricando la pagina resta quello scelto
	const sortParam = searchParams.get('ordine');
	const sortKey = isSortKey(sortParam) ? sortParam : 'relevance';

	const dispatch = useAppDispatch();
	const search = useAppSelector((state) => state.songs.search);

	useEffect(() => {
		if (!query) return;
		const request = dispatch(searchSongs(query));
		// Cleanup: se q cambia (o si lascia la pagina) prima della risposta,
		// la ricerca vecchia si annulla e non sovrascrive quella nuova
		return () => request.abort();
	}, [dispatch, query]);

	const changeSort = (key: string) => {
		// si tiene q e si cambia solo l'ordine; replace: non riempie la cronologia di Indietro
		const params = new URLSearchParams(searchParams);
		if (key === 'relevance') params.delete('ordine');
		else params.set('ordine', key);
		setSearchParams(params, { replace: true });
	};

	if (!query) {
		return (
			<section className='search page'>
				<h1 className='page-title'>Cerca</h1>
				<p className='empty-state'>Scrivi un brano o un artista nella ricerca del menu e premi Invio.</p>
			</section>
		);
	}

	// Valore derivato: la lista ordinata si calcola a ogni render, non si salva nello stato
	const songs = sortTracks(search.songs, sortKey);

	return (
		<section className='search page'>
			<h1 className='page-title'>Risultati per “{query}”</h1>
			<StatusMessage status={search.status} error={search.error} loadingText='Sto cercando...' />

			{search.status === 'succeeded' && songs.length === 0 && (
				<p className='empty-state'>Nessun brano trovato per “{query}”. Prova con un altro titolo o artista.</p>
			)}

			{search.status === 'succeeded' && songs.length > 0 && (
				<>
					<div className='sort-group' role='group' aria-label='Ordina i risultati'>
						<span className='sort-label'>Ordina per</span>
						{SORT_OPTIONS.map((option) => (
							<button
								key={option.key}
								type='button'
								className={`sort-btn ${sortKey === option.key ? 'active' : ''}`}
								aria-pressed={sortKey === option.key}
								onClick={() => changeSort(option.key)}
							>
								{option.label}
							</button>
						))}
					</div>
					<div className='grid'>
						{songs.map((track) => (
							<TrackCard key={track.id} track={track} queue={songs} />
						))}
					</div>
				</>
			)}
		</section>
	);
}

export default SearchResults;
