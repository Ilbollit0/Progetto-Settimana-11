import { useLocation, useNavigate } from 'react-router';
import { useTheme } from '../theme/themeContext';

// Topbar della Build Week 2, ferma in cima mentre il main scorre.
// La freccia "Indietro" compare solo nelle pagine di dettaglio (artista e album);
// a destra il bottone del tema chiaro/scuro
function Topbar() {
	const navigate = useNavigate();
	const { pathname } = useLocation();
	const { theme, toggleTheme } = useTheme();
	const isDetailPage = pathname.startsWith('/artista/') || pathname.startsWith('/album/');
	const themeLabel = theme === 'dark' ? 'Tema chiaro' : 'Tema scuro';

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
			<button type='button' className='nav-btn ms-auto' onClick={toggleTheme} title={themeLabel}>
				<i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden='true'></i>
				<span>{themeLabel}</span>
			</button>
		</header>
	);
}

export default Topbar;
