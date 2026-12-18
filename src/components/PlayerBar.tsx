import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import ProgressBar from './ProgressBar';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
	playNext,
	playPrevious,
	selectCurrentTrack,
	setPlaying,
	setVolume,
	togglePlay,
	toggleRepeat,
	toggleShuffle,
} from '../store/playerSlice';
import { formatTime } from '../modules/format';
import { artistPath } from '../modules/links';

// Player fisso in basso, con il markup della Build Week 2.
// Redux dice cosa deve succedere (brano, play/pausa, volume); l'elemento <audio>,
// preso con useRef, lo fa davvero e con i suoi eventi aggiorna tempo e durata
function PlayerBar() {
	const dispatch = useAppDispatch();
	const track = useAppSelector(selectCurrentTrack);
	const { isPlaying, repeat, shuffle, volume } = useAppSelector((state) => state.player);

	const audioRef = useRef<HTMLAudioElement>(null);
	// Tempo e durata cambiano molte volte al secondo: restano nello stato del componente, non in Redux
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);

	// Brano o play/pausa cambiati nello store: si allinea l'<audio>
	useEffect(() => {
		const audio = audioRef.current;
		if (!audio || !track) return;
		// src si cambia solo con un brano nuovo, altrimenti la pausa farebbe ripartire da zero
		if (audio.src !== track.preview) audio.src = track.preview;
		if (isPlaying) {
			audio.play().catch((error: DOMException) => {
				// AbortError: è partito un altro brano prima di questo, non è un errore.
				// Altri errori (es. il browser blocca l'audio): il player torna in pausa
				if (error.name !== 'AbortError') dispatch(setPlaying(false));
			});
		} else {
			audio.pause();
		}
	}, [track, isPlaying, dispatch]);

	useEffect(() => {
		if (audioRef.current) audioRef.current.volume = volume;
	}, [volume]);

	// Salto nel brano: ratio tra 0 (inizio) e 1 (fine)
	const seek = (ratio: number) => {
		const audio = audioRef.current;
		if (!audio || !audio.duration) return;
		audio.currentTime = audio.duration * ratio;
		setCurrentTime(audio.currentTime);
	};

	// Come Spotify: dopo i primi 3 secondi "Precedente" riavvolge il brano
	const handlePrevious = () => {
		const audio = audioRef.current;
		if (audio && audio.currentTime > 3) audio.currentTime = 0;
		else dispatch(playPrevious());
	};

	const playLabel = isPlaying ? 'Pausa' : 'Riproduci';

	return (
		<footer className='player' aria-label='Player musicale'>
			{/* loop: con "ripeti" il brano ricomincia da solo, e "ended" non arriva */}
			<audio
				ref={audioRef}
				loop={repeat}
				onLoadStart={() => {
					setCurrentTime(0);
					setDuration(0);
				}}
				onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
				onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
				onEnded={() => dispatch(playNext(true))}
			/>

			<div className='player-track'>
				<div className='player-cover'>
					{track && <img src={track.album.cover} alt={`Copertina di ${track.album.title}`} />}
				</div>
				<div className='player-meta'>
					<p className='player-title'>{track ? track.title : 'Scegli un brano da ascoltare'}</p>
					{track ? (
						<Link className='player-artist' to={artistPath(track.artist.name)}>
							{track.artist.name}
						</Link>
					) : (
						<span className='player-artist'>Premi ▶ su una copertina</span>
					)}
				</div>
			</div>

			<div className='player-center'>
				<div className='player-controls'>
					<button
						type='button'
						className={`btn-ctrl ${shuffle ? 'is-active' : ''}`}
						aria-label='Ordine casuale'
						aria-pressed={shuffle}
						title='Ordine casuale'
						onClick={() => dispatch(toggleShuffle())}
					>
						<i className='fa-solid fa-shuffle' aria-hidden='true'></i>
					</button>
					<button
						type='button'
						className='btn-ctrl'
						aria-label='Brano precedente'
						title='Brano precedente'
						disabled={!track}
						onClick={handlePrevious}
					>
						<i className='fa-solid fa-backward-step' aria-hidden='true'></i>
					</button>
					<button
						type='button'
						className='btn-play'
						aria-label={playLabel}
						title={playLabel}
						disabled={!track}
						onClick={() => dispatch(togglePlay())}
					>
						<i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`} aria-hidden='true'></i>
					</button>
					<button
						type='button'
						className='btn-ctrl'
						aria-label='Brano successivo'
						title='Brano successivo'
						disabled={!track}
						onClick={() => dispatch(playNext())}
					>
						<i className='fa-solid fa-forward-step' aria-hidden='true'></i>
					</button>
					<button
						type='button'
						className={`btn-ctrl ${repeat ? 'is-active' : ''}`}
						aria-label='Ripeti il brano'
						aria-pressed={repeat}
						title='Ripeti il brano'
						onClick={() => dispatch(toggleRepeat())}
					>
						<i className='fa-solid fa-repeat' aria-hidden='true'></i>
					</button>
				</div>
				<div className='player-progress'>
					<span>{formatTime(currentTime)}</span>
					<ProgressBar
						variant='seek'
						value={duration ? currentTime / duration : 0}
						label='Punto del brano'
						onChange={seek}
					/>
					<span>{formatTime(duration)}</span>
				</div>
			</div>

			<div className='player-right'>
				<i
					className={`fa-solid ${volume === 0 ? 'fa-volume-xmark' : 'fa-volume-high'} volume-icon`}
					aria-hidden='true'
				></i>
				<ProgressBar
					variant='volume'
					value={volume}
					label='Volume'
					onChange={(value) => dispatch(setVolume(value))}
				/>
			</div>
		</footer>
	);
}

export default PlayerBar;
