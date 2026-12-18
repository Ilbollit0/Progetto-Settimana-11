import { Link } from 'react-router';
import LikeButton from './LikeButton';
import { usePlayTrack } from '../hooks/usePlayTrack';
import { formatTime } from '../modules/format';
import { artistPath } from '../modules/links';
import type { Track } from '../types';

type TrackRowProps = {
	track: Track;
	// posizione nella lista, da 0: il numero mostrato è index + 1
	index: number;
	// la lista in cui si trova la riga: diventa la coda del player
	queue: Track[];
};

// Riga del brano della Build Week 2 (tracklist): numero, titolo e artista, durata, cuore.
// Il clic sulla riga fa partire il brano; quello in ascolto ha la riga evidenziata
function TrackRow({ track, index, queue }: TrackRowProps) {
	const { isCurrent, isPlaying, play } = usePlayTrack(track, queue);

	return (
		<div className={`track-row ${isCurrent ? 'is-playing' : ''}`} onClick={play}>
			{/* il numero è un bottone: così la riga si usa anche da tastiera */}
			<button
				type='button'
				className='track-num btn p-0 border-0'
				aria-label={`${isPlaying ? 'Pausa' : 'Riproduci'} ${track.title}`}
				onClick={(event) => {
					event.stopPropagation();
					play();
				}}
			>
				{isPlaying ? <i className='fa-solid fa-volume-high' aria-hidden='true'></i> : index + 1}
			</button>
			<span className='track-main'>
				<span className='track-title'>{track.title}</span>
				<span className='track-artist'>
					<Link to={artistPath(track.artist.name)} onClick={(event) => event.stopPropagation()}>
						{track.artist.name}
					</Link>
				</span>
			</span>
			<span className='track-time'>{formatTime(track.duration)}</span>
			<LikeButton track={track} className='track-fav' />
		</div>
	);
}

export default TrackRow;
