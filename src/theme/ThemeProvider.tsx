import { useEffect, useState, type ReactNode } from 'react';
import { THEME_KEY, ThemeContext, readTheme, type Theme } from './themeContext';

// Tema chiaro/scuro con un Context: non serve a Redux, lo leggono solo pochi componenti.
// Il CSS della Build Week 2 cambia i colori con data-theme su <html>
function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setTheme] = useState<Theme>(readTheme);

	useEffect(() => {
		const root = document.documentElement;
		root.dataset.theme = theme;
		// anche Bootstrap ha il suo tema (data-bs-theme)
		root.dataset.bsTheme = theme;
		try {
			localStorage.setItem(THEME_KEY, theme);
		} catch {
			// localStorage bloccato: il tema vale finché la pagina resta aperta
		}
	}, [theme]);

	const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

	return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export default ThemeProvider;
