import { Link } from 'react-router';
import TrackRow from './TrackRow';
import PlayAllButton from './PlayAllButton';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { clearLiked, selectLiked, selectLikedDuration } from '../store/likedSlice';
import { countTracks, formatTotal } from '../modules/format';

// Pagina Preferiti: i brani salvati nello slice liked, con conteggio e durata totale
function Favourites() {
	const dispatch = useAppDispatch();
	const liked = useAppSelector(selectLiked);
	const totalDuration = useAppSelector(selectLikedDuration);

	if (liked.length === 0) {
		return (
			<section className='page'>
				<h1 className='page-title'>I tuoi preferiti</h1>
				<div className='empty-state'>
					<p>Nessun brano tra i preferiti: premi il cuore su un brano per salvarlo qui.</p>
					<Link to='/' className='btn-epi'>
						<i className='fa-solid fa-house' aria-hidden='true'></i>
						<span className='btn-text'>Torna alla Home</span>
					</Link>
				</div>
			</section>
		);
	}

	return (
		<section className='page'>
			<h1 className='page-title'>I tuoi preferiti</h1>
			<p className='page-lead'>
				{countTracks(liked.length)} · {formatTotal(totalDuration)}
			</p>
			<div className='hero-actions'>
				<PlayAllButton tracks={liked} label='Riproduci tutti' />
				<button type='button' className='btn-epi btn-epi-ghost' onClick={() => dispatch(clearLiked())}>
					<i className='fa-solid fa-trash-can' aria-hidden='true'></i>
					<span className='btn-text'>Svuota</span>
				</button>
			</div>
			<div className='tracklist'>
				{liked.map((track, index) => (
					<TrackRow key={track.id} track={track} index={index} queue={liked} />
				))}
			</div>
		</section>
	);
}

export default Favourites;
