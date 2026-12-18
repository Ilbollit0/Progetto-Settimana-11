import LikeButton from './LikeButton';
import { formatTime } from '../modules/format';
import type { Track } from '../types';

type TrackRowProps = {
	track: Track;
	// posizione nella lista, da 0: il numero mostrato è index + 1
	index: number;
};

// Riga del brano della Build Week 2 (tracklist): numero, titolo e artista, durata, cuore
function TrackRow({ track, index }: TrackRowProps) {
	return (
		<div className='track-row'>
			<span className='track-num'>{index + 1}</span>
			<span className='track-main'>
				<span className='track-title'>{track.title}</span>
				<span className='track-artist'>{track.artist.name}</span>
			</span>
			<span className='track-time'>{formatTime(track.duration)}</span>
			<LikeButton track={track} className='track-fav' />
		</div>
	);
}

export default TrackRow;
