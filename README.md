# EpiTunes in React – Progetto Settimana 11 (EPICODE)

Spotify in Redux: un'applicazione **React + TypeScript** con lo stato gestito da
**Redux Toolkit** e **RTK Query**. È il refactoring in React dello Spotify della
Build Week 2 ([Team-3-progetto-buildweek-2](https://github.com/Ilbollit0/Team-3-progetto-buildweek-2)),
di cui riprende la grafica. I dati arrivano dal proxy di Deezer di Strive School.

La consegna completa è in [docs/Istruzioni progetto.md](docs/Istruzioni%20progetto.md).

## Avvio

```bash
npm install
npm run dev     # sviluppo su http://localhost:5173
npm test        # test con Vitest
npm run build   # controllo dei tipi e build di produzione
npm run lint    # oxlint
```

> Su questo PC Smart App Control di Windows blocca i file nativi delle versioni
> più nuove di vite e oxlint: per questo in `package.json` sono fissate le stesse
> versioni della settimana 10 (`vite 8.4.2`, `oxlint 1.97.0`).

## Funzionalità

| Livello | Cosa c'è |
| --- | --- |
| Base | Rotte in un `Layout` con `<Outlet />`; Home con tre sezioni (`createAsyncThunk`); il form della sidebar porta su `/search?q=`; `SearchResults` legge `q` con `useSearchParams`, avvia `searchSongs` e annulla la ricerca precedente nel cleanup di `useEffect`; cuore su ogni brano e pagina Preferiti con il brano intero salvato in `likedSlice` |
| Intermedia | Persistenza: `loadState` in `preloadedState` e `saveState` in `store.subscribe` (voci `epitunes-liked` ed `epitunes-recent`); badge dei preferiti; ordinamento per rilevanza, titolo o durata con `toSorted`; messaggi «nessun brano trovato»; pagina 404; sotto i 936 px la sidebar diventa una barra con menu (Collapse di React Bootstrap) |
| Avanzata | Player con `<audio>` in `useRef`: coda, Precedente/Successivo, passaggio automatico al brano dopo, play/pausa, barra di avanzamento e volume trascinabili, ripeti; «Ascoltati di recente» con `extraReducers` (la stessa action `playQueue` aggiorna `player` e `recent`); pagina Artista `/artista/:nome` con RTK Query; 13 test |
| Extra | Shuffle; pagina Album `/album/:id` con RTK Query; tema chiaro/scuro con un Context, salvato e applicato già all'apertura; TypeScript dal primo file |

In più, dalla Build Week 2: l'hero «Artista per te» in Home e la freccia «Indietro»
nelle pagine di dettaglio.

## Struttura

```
src/
├── App.tsx                 rotte
├── main.tsx                Provider di Redux, tema e router
├── types.ts                Track, Album e i tipi delle risposte di Deezer
├── components/             pagine (Home, SearchResults, Favourites, ArtistPage, AlbumPage, NotFound)
│                           e pezzi comuni (Layout, Sidebar, Topbar, PlayerBar, TrackCard, TrackRow…)
├── hooks/usePlayTrack.ts   clic su card e righe → player
├── modules/                API di Deezer, formattazione, ordinamento, localStorage, link
├── store/                  store, slice (songs, liked, player, recent) e API di RTK Query
├── theme/                  Context del tema chiaro/scuro
├── styles/app.css          CSS della Build Week 2, con le sole parti usate
└── test/                   setup e helper dei test
```

## Test

13 test, in cinque file:

- `likedSlice.test.ts`: aggiunta e rimozione dei preferiti, selettori;
- `playerSlice.test.ts`: `playQueue` su due slice, ascoltati di recente, coda, shuffle;
- `storage.test.ts`: salvataggio e lettura dal `localStorage`, valori rovinati;
- `SearchResults.test.tsx`: ricerca con `vi.spyOn(fetch)`, nessun risultato, ordinamento;
- `Favourites.test.tsx`: il cuore della card, la pagina Preferiti.
