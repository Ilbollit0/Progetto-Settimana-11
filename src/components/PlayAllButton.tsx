import { useAppDispatch, useAppSelector } from '../store/hooks';
import { playQueue, selectCurrentTrack, togglePlay } from '../store/playerSlice';
import type { Track } from '../types';

type PlayAllButtonProps = {
	tracks: Track[];
	label?: string;
};

// Il "Riproduci" grande di Preferiti, Artista e Album (btn-play-big della Build Week 2):
// parte dal primo brano della lista, o fa pausa se sta suonando un brano di questa lista
function PlayAllButton({ tracks, label = 'Riproduci' }: PlayAllButtonProps) {
	const dispatch = useAppDispatch();
	const current = useAppSelector(selectCurrentTrack);
	const isPlayerOn = useAppSelector((state) => state.player.isPlaying);

	const isFromThisList = tracks.some((track) => track.id === current?.id);
	const isPlaying = isPlayerOn && isFromThisList;

	const handleClick = () => {
		if (isFromThisList) dispatch(togglePlay());
		else dispatch(playQueue({ queue: tracks, index: 0 }));
	};

	return (
		<button type='button' className='btn-play-big' onClick={handleClick} disabled={tracks.length === 0}>
			<i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`} aria-hidden='true'></i>
			<span className='btn-text'>{isPlaying ? 'Pausa' : label}</span>
		</button>
	);
}

export default PlayAllButton;
