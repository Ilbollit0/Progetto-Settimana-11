import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Home from './components/Home';
import SearchResults from './components/SearchResults';
import Favourites from './components/Favourites';
import ArtistPage from './components/ArtistPage';
import AlbumPage from './components/AlbumPage';
import NotFound from './components/NotFound';

function App() {
	return (
		<Routes>
			{/* Layout comune (sidebar, topbar, player): le pagine entrano nel suo <Outlet /> */}
			<Route path='/' element={<Layout />}>
				<Route index element={<Home />} />
				<Route path='search' element={<SearchResults />} />
				<Route path='preferiti' element={<Favourites />} />
				<Route path='artista/:nome' element={<ArtistPage />} />
				<Route path='album/:id' element={<AlbumPage />} />
				{/* Qualsiasi percorso non previsto mostra la pagina 404 */}
				<Route path='*' element={<NotFound />} />
			</Route>
		</Routes>
	);
}

export default App;
