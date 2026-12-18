import { combineReducers, configureStore } from '@reduxjs/toolkit';
import songsReducer from './songsSlice';
import likedReducer from './likedSlice';

const rootReducer = combineReducers({
	songs: songsReducer,
	liked: likedReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

// Lo store nasce da una funzione: i test ne creano uno nuovo per ogni prova
export const makeStore = (preloadedState?: Partial<RootState>) =>
	configureStore({ reducer: rootReducer, preloadedState });

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
