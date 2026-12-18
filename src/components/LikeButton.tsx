import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectIsLiked, toggleLiked } from '../store/likedSlice';
import type { Track } from '../types';

type LikeButtonProps = {
	track: Track;
	// "card-fav" sulla copertina della card, "track-fav" nella riga
	className: string;
};

// Cuore dei preferiti, lo stesso in card e righe: pieno e rosso se il brano è tra i preferiti
function LikeButton({ track, className }: LikeButtonProps) {
	const dispatch = useAppDispatch();
	const isLiked = useAppSelector((state) => selectIsLiked(state, track.id));
	const label = isLiked ? 'Togli dai preferiti' : 'Aggiungi ai preferiti';

	return (
		<button
			type='button'
			className={`${className} ${isLiked ? 'is-fav' : ''}`}
			aria-label={`${label}: ${track.title}`}
			aria-pressed={isLiked}
			title={label}
			onClick={(event) => {
				// il clic sul cuore non deve arrivare alla card (che fa partire il brano)
				event.stopPropagation();
				dispatch(toggleLiked(track));
			}}
		>
			<i className={`${isLiked ? 'fa-solid' : 'fa-regular'} fa-heart`} aria-hidden='true'></i>
		</button>
	);
}

export default LikeButton;
