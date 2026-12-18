import { Link } from 'react-router';

// Pagina 404: la mostra la rotta "*" per gli indirizzi che non esistono
function NotFound() {
	return (
		<section className='page'>
			<h1 className='page-title'>Pagina non trovata</h1>
			<div className='empty-state'>
				<p>L'indirizzo che hai aperto non esiste.</p>
				<Link to='/' className='btn-epi'>
					<i className='fa-solid fa-house' aria-hidden='true'></i>
					<span className='btn-text'>Torna alla Home</span>
				</Link>
			</div>
		</section>
	);
}

export default NotFound;
