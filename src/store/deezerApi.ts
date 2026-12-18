import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE, toTrack } from '../modules/deezer';
import type { Album, DeezerAlbum, DeezerTrack, Track } from '../types';

// RTK Query: chiamata, caricamento, errore e cache li gestisce la libreria.
// Ogni endpoint genera un hook (useGetArtistSongsQuery, useGetAlbumQuery)
export const deezerApi = createApi({
	reducerPath: 'deezerApi',
	baseQuery: fetchBaseQuery({ baseUrl: `${API_BASE}/` }),
	endpoints: (build) => ({
		// Brani di un artista, dal nome (la rotta è /artista/:nome).
		// La ricerca per nome trova anche altri artisti: si tengono solo i suoi
		getArtistSongs: build.query<Track[], string>({
			query: (name) => `search?q=${encodeURIComponent(name)}`,
			transformResponse: (response: { data?: DeezerTrack[] }, _meta, name) =>
				(response.data ?? [])
					.filter((raw) => raw.preview && raw.artist.name.toLowerCase() === name.toLowerCase())
					.map(toTrack),
		}),
		// Album con i suoi brani: /album/:id
		getAlbum: build.query<Album, string>({
			query: (id) => `album/${encodeURIComponent(id)}`,
			transformResponse: (raw: DeezerAlbum | { error: unknown }): Album => {
				// Per un id che non esiste Deezer risponde 200 con { error }:
				// album vuoto, senza titolo, che la pagina mostra come "non trovato"
				if ('error' in raw) {
					return { id: 0, title: '', cover: '', releaseDate: '', artist: { id: 0, name: '' }, tracks: [] };
				}
				return {
					id: raw.id,
					title: raw.title,
					cover: raw.cover_big ?? raw.cover_medium ?? '',
					releaseDate: raw.release_date ?? '',
					artist: { id: raw.artist.id, name: raw.artist.name },
					// i brani dell'album non hanno la foto dell'artista: si prende quella dell'album
					tracks: (raw.tracks?.data ?? [])
						.filter((track) => track.preview)
						.map((track) => toTrack({ ...track, artist: { ...track.artist, picture_xl: raw.artist.picture_xl } })),
				};
			},
		}),
	}),
});

export const { useGetArtistSongsQuery, useGetAlbumQuery } = deezerApi;
