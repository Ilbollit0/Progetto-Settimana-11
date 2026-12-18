import { Link } from 'react-router';
import LikeButton from './LikeButton';
import { usePlayTrack } from '../hooks/usePlayTrack';
import { albumPath, artistPath } from '../modules/links';
import type { Track } from '../types';

type TrackCardProps = {
	track: Track;
	// la lista in cui si trova la card: diventa la coda del player
	queue: Track[];
};

// Card del brano della Build Week 2: copertina con ▶, titolo, artista e album (link), cuore.
// Il clic su tutta la card fa partire il brano (o lo mette in pausa)
function TrackCard({ track, queue }: TrackCardProps) {
	const { isCurrent, isPlaying, play } = usePlayTrack(track, queue);
	const playLabel = isPlaying ? 'Pausa' : 'Riproduci';

	return (
		<div className={`card ${isCurrent ? 'is-playing' : ''}`} onClick={play}>
			<div className='card-image-wrap'>
				<img src={track.album.cover} alt='' loading='lazy' />
				<button
					type='button'
					className='card-play'
					aria-label={`${playLabel} ${track.title}`}
					title={playLabel}
					onClick={(event) => {
						// senza, il clic arriverebbe anche alla card e il brano partirebbe due volte
						event.stopPropagation();
						play();
					}}
				>
					<i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`} aria-hidden='true'></i>
				</button>
			</div>
			<p className='card-title' title={track.title}>
				{track.title}
			</p>
			{/* stopPropagation: il clic sul link apre la pagina senza far partire il brano */}
			<p className='card-sub'>
				<Link to={artistPath(track.artist.name)} onClick={(event) => event.stopPropagation()}>
					{track.artist.name}
				</Link>
			</p>
			<p className='card-sub'>
				<Link to={albumPath(track.album.id)} title={track.album.title} onClick={(event) => event.stopPropagation()}>
					{track.album.title}
				</Link>
			</p>
			<LikeButton track={track} className='card-fav' />
		</div>
	);
}

export default TrackCard;
