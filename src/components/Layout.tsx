import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import PlayerBar from './PlayerBar';

// Le tre zone della Build Week 2: sidebar, main (l'unico che scorre) e player in basso
function Layout() {
	return (
		<>
			{/* Per chi usa la tastiera: salta direttamente al contenuto */}
			<a className='skip-link' href='#contenuto'>
				Vai al contenuto
			</a>
			<div className='app'>
				<Sidebar />
				<main className='main' id='contenuto' tabIndex={-1}>
					<Topbar />
					<Outlet />
				</main>
				<PlayerBar />
			</div>
		</>
	);
}

export default Layout;
