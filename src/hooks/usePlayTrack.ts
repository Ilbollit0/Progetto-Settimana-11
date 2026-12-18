import { useAppDispatch, useAppSelector } from '../store/hooks';
import { playQueue, selectCurrentTrack, togglePlay } from '../store/playerSlice';
import type { Track } from '../types';

// Per card e righe: dice se il brano è quello in ascolto e dà la funzione per il clic.
// queue è la lista in cui si trova il brano: diventa la coda del player
export const usePlayTrack = (track: Track, queue: Track[]) => {
	const dispatch = useAppDispatch();
	const current = useAppSelector(selectCurrentTrack);
	const isPlayerOn = useAppSelector((state) => state.player.isPlaying);

	const isCurrent = current?.id === track.id;
	const isPlaying = isCurrent && isPlayerOn;

	const play = () => {
		// sul brano già in ascolto il clic fa play/pausa, su un altro lo fa partire
		if (isCurrent) dispatch(togglePlay());
		else dispatch(playQueue({ queue, index: queue.findIndex((item) => item.id === track.id) }));
	};

	return { isCurrent, isPlaying, play };
};
