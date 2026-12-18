import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import TrackCard from './TrackCard';
import StatusMessage from './StatusMessage';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { searchSongs } from '../store/songsSlice';

function SearchResults() {
	// q arriva dall'indirizzo: /search?q=pink%20floyd -> "pink floyd"
	const [searchParams] = useSearchParams();
	const query = searchParams.get('q')?.trim() ?? '';
	const dispatch = useAppDispatch();
	const search = useAppSelector((state) => state.songs.search);

	useEffect(() => {
		if (!query) return;
		const request = dispatch(searchSongs(query));
		// Cleanup: se q cambia (o si lascia la pagina) prima della risposta,
		// la ricerca vecchia si annulla e non sovrascrive quella nuova
		return () => request.abort();
	}, [dispatch, query]);

	if (!query) {
		return (
			<section className='search page'>
				<h1 className='page-title'>Cerca</h1>
				<p className='empty-state'>Scrivi un brano o un artista nella ricerca del menu e premi Invio.</p>
			</section>
		);
	}

	return (
		<section className='search page'>
			<h1 className='page-title'>Risultati per “{query}”</h1>
			<StatusMessage status={search.status} error={search.error} loadingText='Sto cercando...' />
			{search.status === 'succeeded' && (
				<div className='grid'>
					{search.songs.map((track) => (
						<TrackCard key={track.id} track={track} />
					))}
				</div>
			)}
		</section>
	);
}

export default SearchResults;
