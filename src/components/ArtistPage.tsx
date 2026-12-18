import { Link, useParams } from 'react-router';
import TrackRow from './TrackRow';
import PlayAllButton from './PlayAllButton';
import { useGetArtistSongsQuery } from '../store/deezerApi';
import { albumPath } from '../modules/links';
import { countTracks } from '../modules/format';
import type { Track } from '../types';

// Album diversi tra i brani dell'artista, nell'ordine in cui compaiono
const albumsOf = (songs: Track[]) => [...new Map(songs.map((track) => [track.album.id, track.album])).values()];

// Pagina Artista (/artista/:nome): i suoi brani con RTK Query
function ArtistPage() {
	// useParams dà il nome già decodificato: "AC%2FDC" -> "AC/DC"
	const { nome = '' } = useParams();
	// isLoading, isError e data arrivano dall'hook generato da RTK Query
	const { data: songs = [], isLoading, isError } = useGetArtistSongsQuery(nome);

	if (isLoading) {
		return (
			<section className='artist-page page'>
				<p className='loader' role='status'>
					Caricamento artista...
				</p>
			</section>
		);
	}

	if (isError) {
		return (
			<section className='artist-page page'>
				<p className='loader' role='alert'>
					Qualcosa è andato storto nel caricare l'artista. Riprova tra poco.
				</p>
			</section>
		);
	}

	if (songs.length === 0) {
		return (
			<section className='artist-page page'>
				<h1 className='page-title'>{nome}</h1>
				<div className='empty-state'>
					<p>Nessun brano trovato per questo artista.</p>
					<Link to='/' className='btn-epi'>
						<i className='fa-solid fa-house' aria-hidden='true'></i>
						<span className='btn-text'>Torna alla Home</span>
					</Link>
				</div>
			</section>
		);
	}

	const artist = songs[0].artist;
	const albums = albumsOf(songs);

	return (
		<section className='artist-page page'>
			<div className='artist-hero'>
				<div className='album-cover round'>
					<img src={artist.picture} alt={artist.name} />
				</div>
				<div className='hero-meta'>
					<span className='hero-kicker'>Artista</span>
					<h1 className='hero-title'>{artist.name}</h1>
					<p className='hero-sub'>
						{countTracks(songs.length)} · {albums.length === 1 ? '1 album' : `${albums.length} album`}
					</p>
				</div>
			</div>
			<div className='hero-actions'>
				<PlayAllButton tracks={songs} />
			</div>

			<div className='top-tracks'>
				<h2>Popolari</h2>
				{songs.map((track, index) => (
					<TrackRow key={track.id} track={track} index={index} queue={songs} />
				))}
			</div>

			<section className='row' aria-labelledby='artist-albums'>
				<h2 id='artist-albums'>Album</h2>
				<div className='grid'>
					{albums.map((album) => (
						<Link key={album.id} to={albumPath(album.id)} className='card' aria-label={`Apri l'album ${album.title}`}>
							<div className='card-image-wrap'>
								<img src={album.cover} alt='' loading='lazy' />
							</div>
							<p className='card-title'>{album.title}</p>
							<p className='card-sub'>{artist.name}</p>
						</Link>
					))}
				</div>
			</section>
		</section>
	);
}

export default ArtistPage;
