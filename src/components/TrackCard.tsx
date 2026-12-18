import LikeButton from './LikeButton';
import type { Track } from '../types';

type TrackCardProps = {
	track: Track;
};

// Card del brano della Build Week 2: copertina, titolo, artista, album e cuore
function TrackCard({ track }: TrackCardProps) {
	return (
		<div className='card'>
			<div className='card-image-wrap'>
				<img src={track.album.cover} alt='' loading='lazy' />
			</div>
			<p className='card-title' title={track.title}>
				{track.title}
			</p>
			<p className='card-sub'>{track.artist.name}</p>
			<p className='card-sub'>{track.album.title}</p>
			<LikeButton track={track} className='card-fav' />
		</div>
	);
}

export default TrackCard;
