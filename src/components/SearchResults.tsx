import { useSearchParams } from 'react-router';

function SearchResults() {
	// q arriva dall'indirizzo: /search?q=pink%20floyd -> "pink floyd"
	const [searchParams] = useSearchParams();
	const query = searchParams.get('q')?.trim() ?? '';

	return (
		<section className='search page'>
			<h1 className='page-title'>{query ? `Risultati per “${query}”` : 'Cerca'}</h1>
		</section>
	);
}

export default SearchResults;
