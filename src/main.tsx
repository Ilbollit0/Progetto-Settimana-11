import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
// Bootstrap prima del nostro CSS: a parità di selettore vincono le nostre regole
import 'bootstrap/dist/css/bootstrap.min.css';
// Icone di Font Awesome, le stesse della Build Week 2 (classi fa-solid fa-...)
import '@fortawesome/fontawesome-free/css/all.min.css';
import './styles/app.css';
import { store } from './store/store';
import ThemeProvider from './theme/ThemeProvider';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		{/* Provider: tutti i componenti leggono lo store con useAppSelector */}
		<Provider store={store}>
			<ThemeProvider>
				<BrowserRouter>
					<App />
				</BrowserRouter>
			</ThemeProvider>
		</Provider>
	</StrictMode>,
);
