// Secondi in "m:ss": 65 -> "1:05"
export const formatTime = (seconds: number) => {
	if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
	const total = Math.floor(seconds);
	const min = Math.floor(total / 60);
	const sec = total % 60;
	return `${min}:${String(sec).padStart(2, '0')}`;
};

// Durata lunga, per il totale dei preferiti: 3725 -> "1 h 2 min", 125 -> "2 min 5 s"
export const formatTotal = (seconds: number) => {
	const hours = Math.floor(seconds / 3600);
	const min = Math.floor((seconds % 3600) / 60);
	const sec = seconds % 60;
	if (hours > 0) return `${hours} h ${min} min`;
	if (min > 0) return `${min} min ${sec} s`;
	return `${sec} s`;
};

// "1 brano", "5 brani"
export const countTracks = (n: number) => (n === 1 ? '1 brano' : `${n} brani`);
