import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';

type SearchFormProps = {
	// Avvisa il menu su telefono, che si chiude dopo la ricerca
	onSearch?: () => void;
};

// Form di ricerca della sidebar: input controllato, all'invio porta su /search?q=...
function SearchForm({ onSearch }: SearchFormProps) {
	const [query, setQuery] = useState('');
	const navigate = useNavigate();

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const text = query.trim();
		if (!text) return;
		// encodeURIComponent: spazi e simboli (es. "AC/DC") non rompono l'indirizzo
		navigate(`/search?q=${encodeURIComponent(text)}`);
		onSearch?.();
	};

	return (
		<form className='sidebar-search' role='search' onSubmit={handleSubmit}>
			<i className='fa-solid fa-magnifying-glass search-icon' aria-hidden='true'></i>
			<label className='visually-hidden' htmlFor='search-input'>
				Cosa vuoi ascoltare?
			</label>
			<input
				type='search'
				id='search-input'
				placeholder='Cerca un brano o un artista'
				autoComplete='off'
				value={query}
				onChange={(event) => setQuery(event.target.value)}
			/>
			<button type='submit' aria-label='Cerca' title='Cerca'>
				<i className='fa-solid fa-arrow-right' aria-hidden='true'></i>
			</button>
		</form>
	);
}

export default SearchForm;
