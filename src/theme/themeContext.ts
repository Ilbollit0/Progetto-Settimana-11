import { createContext, useContext } from 'react';

export type Theme = 'dark' | 'light';

// La stessa voce che legge lo script in index.html, prima che React parta
export const THEME_KEY = 'epitunes-theme';

type ThemeContextValue = {
	theme: Theme;
	toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

// Tema e funzione per cambiarlo, per qualunque componente dentro ThemeProvider
export const useTheme = () => {
	const context = useContext(ThemeContext);
	if (!context) throw new Error('useTheme va usato dentro <ThemeProvider>');
	return context;
};

// Tema salvato; se manca o è rovinato, scuro come Spotify
export const readTheme = (): Theme => {
	try {
		return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
	} catch {
		return 'dark';
	}
};
