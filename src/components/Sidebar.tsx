import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import Collapse from 'react-bootstrap/Collapse';
import SearchForm from './SearchForm';
import { useAppSelector } from '../store/hooks';
import { selectLikedCount } from '../store/likedSlice';

// Sidebar della Build Week 2: sotto i 936px è una barra con logo e hamburger,
// e il menu (pagine e ricerca) si apre con il Collapse di React Bootstrap
function Sidebar() {
	const [menuOpen, setMenuOpen] = useState(false);
	// Su telefono, scelta una pagina, il menu si chiude da solo
	const closeMenu = () => setMenuOpen(false);
	// "Risultati di ricerca" riapre l'ultima ricerca fatta
	const lastQuery = useAppSelector((state) => state.songs.search.query);
	const searchLink = lastQuery ? `/search?q=${encodeURIComponent(lastQuery)}` : '/search';
	// Badge accanto a "Preferiti": quanti brani ci sono
	const likedCount = useAppSelector(selectLikedCount);

	return (
		<aside className='sidebar' aria-label='Menu principale'>
			<Link to='/' className='brand' aria-label='EpiTunes, torna alla Home' onClick={closeMenu}>
				<span className='brand-mark' aria-hidden='true'>
					E
				</span>
				<span className='brand-text' aria-hidden='true'>
					<span className='brand-e'>E</span>pi<span className='brand-t'>T</span>unes
				</span>
			</Link>

			<button
				type='button'
				className='menu-btn'
				aria-controls='sidebar-menu'
				aria-expanded={menuOpen}
				onClick={() => setMenuOpen((open) => !open)}
			>
				<i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden='true'></i>
				<span>Menu</span>
			</button>

			<Collapse in={menuOpen}>
				<div className='sidebar-menu' id='sidebar-menu'>
					<nav className='sidebar-nav' aria-label='Pagine'>
						{/* NavLink aggiunge da solo la classe "active"; end: la Home solo su "/" */}
						<NavLink to='/' end onClick={closeMenu}>
							<span className='ico'>
								<i className='fa-solid fa-house' aria-hidden='true'></i>
							</span>
							<span>Home</span>
						</NavLink>
						<NavLink to={searchLink} onClick={closeMenu}>
							<span className='ico'>
								<i className='fa-solid fa-magnifying-glass' aria-hidden='true'></i>
							</span>
							<span>Risultati di ricerca</span>
						</NavLink>
						<NavLink to='/preferiti' onClick={closeMenu}>
							<span className='ico'>
								<i className='fa-solid fa-heart' aria-hidden='true'></i>
							</span>
							<span>Preferiti</span>
							{likedCount > 0 && (
								<span className='sidebar-count' aria-label={`${likedCount} preferiti`}>
									{likedCount}
								</span>
							)}
						</NavLink>
					</nav>

					<SearchForm onSearch={closeMenu} />
				</div>
			</Collapse>
		</aside>
	);
}

export default Sidebar;
