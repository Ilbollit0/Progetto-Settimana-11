import { useRef, type KeyboardEvent, type PointerEvent } from 'react';

type ProgressBarProps = {
	// "seek" per l'avanzamento del brano, "volume" per il volume (classi della Build Week 2)
	variant: 'seek' | 'volume';
	// valore tra 0 e 1
	value: number;
	label: string;
	onChange: (value: number) => void;
};

// Barra cliccabile e trascinabile, come quelle del player della Build Week 2.
// Si usa anche da tastiera: frecce sinistra e destra
function ProgressBar({ variant, value, label, onChange }: ProgressBarProps) {
	const barRef = useRef<HTMLDivElement>(null);
	const dragging = useRef(false);

	// Punto del puntatore sulla barra: 0 all'inizio, 1 alla fine
	const ratioAt = (event: PointerEvent<HTMLDivElement>) => {
		const rect = barRef.current!.getBoundingClientRect();
		return Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
	};

	const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
		dragging.current = true;
		// il trascinamento continua anche se il puntatore esce un po' dalla barra
		event.currentTarget.setPointerCapture(event.pointerId);
		onChange(ratioAt(event));
	};

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
		if (dragging.current) onChange(ratioAt(event));
	};

	const stopDrag = () => {
		dragging.current = false;
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'ArrowRight') onChange(Math.min(value + 0.05, 1));
		if (event.key === 'ArrowLeft') onChange(Math.max(value - 0.05, 0));
	};

	return (
		<div
			ref={barRef}
			className={`${variant}-bar`}
			role='slider'
			tabIndex={0}
			aria-label={label}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={Math.round(value * 100)}
			onPointerDown={handlePointerDown}
			onPointerMove={handlePointerMove}
			onPointerUp={stopDrag}
			onPointerCancel={stopDrag}
			onKeyDown={handleKeyDown}
		>
			<div className={`${variant}-fill`} style={{ width: `${value * 100}%` }}></div>
		</div>
	);
}

export default ProgressBar;
