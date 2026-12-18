import { Link, useParams } from 'react-router';
import TrackRow from './TrackRow';
import PlayAllButton from './PlayAllButton';
import { useGetAlbumQuery } from '../store/deezerApi';
import { artistPath } from '../modules/links';
import { countTracks, formatTotal } from '../modules/format';

// Pagina Album (/album/:id), extra: dettagli e brani con RTK Query
function AlbumPage() {
	const { id = '' } = useParams();
	const { data: album, isLoading, isError } = useGetAlbumQuery(id);

	if (isLoading) {
		return (
			<section className='album-page page'>
				<p className='loader' role='status'>
					Caricamento album...
				</p>
			</section>
		);
	}

	// Deezer risponde anche per un id che non esiste, ma senza titolo
	if (isError || !album?.title) {
		return (
			<section className='album-page page'>
				<h1 className='page-title'>Album non trovato</h1>
				<div className='empty-state'>
					<p>Questo album non esiste o non si riesce a caricare.</p>
					<Link to='/' className='btn-epi'>
						<i className='fa-solid fa-house' aria-hidden='true'></i>
						<span className='btn-text'>Torna alla Home</span>
					</Link>
				</div>
			</section>
		);
	}

	const totalDuration = album.tracks.reduce((total, track) => total + track.duration, 0);
	// "2011-09-26" -> "2011"
	const year = album.releaseDate.slice(0, 4);

	return (
		<section className='album-page page'>
			<div className='album-hero'>
				<div className='album-cover'>
					<img src={album.cover} alt={`Copertina di ${album.title}`} />
				</div>
				<div className='hero-meta'>
					<span className='hero-kicker'>Album</span>
					<h1 className='hero-title'>{album.title}</h1>
					<p className='hero-sub'>
						<Link to={artistPath(album.artist.name)} className='hero-artist-link'>
							{album.artist.name}
						</Link>
						<span>
							{year && `· ${year} `}· {countTracks(album.tracks.length)} · {formatTotal(totalDuration)}
						</span>
					</p>
				</div>
			</div>
			<div className='hero-actions'>
				<PlayAllButton tracks={album.tracks} />
			</div>
			<div className='tracklist'>
				{album.tracks.length === 0 && <p className='empty-state'>Questo album non ha brani da ascoltare.</p>}
				{album.tracks.map((track, index) => (
					<TrackRow key={track.id} track={track} index={index} queue={album.tracks} />
				))}
			</div>
		</section>
	);
}

export default AlbumPage;
