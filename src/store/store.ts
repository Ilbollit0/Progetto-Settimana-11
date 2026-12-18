import { combineReducers, configureStore, type ThunkAction, type UnknownAction } from '@reduxjs/toolkit';
import songsReducer from './songsSlice';
import likedReducer from './likedSlice';
import playerReducer from './playerSlice';
import recentReducer from './recentSlice';
import { deezerApi } from './deezerApi';
import { loadState, saveState } from '../modules/storage';

const rootReducer = combineReducers({
	songs: songsReducer,
	liked: likedReducer,
	player: playerReducer,
	recent: recentReducer,
	// cache di RTK Query (artisti e album)
	[deezerApi.reducerPath]: deezerApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

// Lo store nasce da una funzione: i test ne creano uno nuovo per ogni prova
export const makeStore = (preloadedState?: Partial<RootState>) =>
	configureStore({
		reducer: rootReducer,
		preloadedState,
		// il middleware di RTK Query fa le chiamate e gestisce la cache
		middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(deezerApi.middleware),
	});

// All'apertura dell'app lo store parte dai dati salvati nel localStorage
export const store = makeStore(loadState());

// Dopo ogni action si salva, ma solo se le parti da conservare sono cambiate:
// con Redux ogni modifica crea un oggetto nuovo, quindi basta confrontare i riferimenti
let saved = store.getState();
store.subscribe(() => {
	const state = store.getState();
	if (state.liked === saved.liked && state.recent === saved.recent) return;
	saved = state;
	saveState(state);
});

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
// Thunk scritti a mano (playNext, playPrevious): ricevono dispatch e getState
export type AppThunk = ThunkAction<void, RootState, unknown, UnknownAction>;
