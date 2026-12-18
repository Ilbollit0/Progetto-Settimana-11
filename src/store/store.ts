import { combineReducers, configureStore } from '@reduxjs/toolkit';
import songsReducer from './songsSlice';
import likedReducer from './likedSlice';
import { loadState, saveState } from '../modules/storage';

const rootReducer = combineReducers({
	songs: songsReducer,
	liked: likedReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

// Lo store nasce da una funzione: i test ne creano uno nuovo per ogni prova
export const makeStore = (preloadedState?: Partial<RootState>) =>
	configureStore({ reducer: rootReducer, preloadedState });

// All'apertura dell'app lo store parte dai dati salvati nel localStorage
export const store = makeStore(loadState());

// Dopo ogni action si salva, ma solo se le parti da conservare sono cambiate:
// con Redux ogni modifica crea un oggetto nuovo, quindi basta confrontare i riferimenti
let lastLiked = store.getState().liked;
store.subscribe(() => {
	const state = store.getState();
	if (state.liked === lastLiked) return;
	lastLiked = state.liked;
	saveState(state);
});

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
