import { useLocation, useNavigate } from 'react-router';

// Topbar della Build Week 2, ferma in cima mentre il main scorre.
// La freccia "Indietro" compare solo nelle pagine di dettaglio (artista e album)
function Topbar() {
	const navigate = useNavigate();
	const { pathname } = useLocation();
	const isDetailPage = pathname.startsWith('/artista/') || pathname.startsWith('/album/');

	return (
		<header className='topbar'>
			<div className='topbar-nav'>
				{isDetailPage && (
					// navigate(-1): come il tasto Indietro del browser
					<button type='button' className='nav-btn' onClick={() => navigate(-1)}>
						<i className='fa-solid fa-arrow-left' aria-hidden='true'></i>
						<span>Indietro</span>
					</button>
				)}
			</div>
		</header>
	);
}

export default Topbar;
