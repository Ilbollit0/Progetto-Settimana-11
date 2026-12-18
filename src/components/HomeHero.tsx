import { useState } from 'react';
import { Link } from 'react-router';
import PlayAllButton from './PlayAllButton';
import { useAppSelector } from '../store/hooks';
import { artistPath } from '../modules/links';
import type { Track } from '../types';

type HeroArtist = Track['artist'] & { songs: Track[] };

// Artisti diversi tra i brani caricati nelle sezioni della Home, ognuno con i suoi brani
const pickArtists = (songs: Track[]): HeroArtist[] => {
	const byId = new Map<number, HeroArtist>();
	songs.forEach((track) => {
		const artist = byId.get(track.artist.id) ?? { ...track.artist, songs: [] };
		artist.songs.push(track);
		byId.set(track.artist.id, artist);
	});
	return [...byId.values()].slice(0, 6);
};

// "Artista per te" della Build Week 2: foto grande, Ascolta e Vai all'artista,
// e sotto gli altri artisti, da scegliere con un clic
function HomeHero() {
	const sections = useAppSelector((state) => state.songs.sections);
	const artists = pickArtists(Object.values(sections).flatMap((section) => section.songs));
	const [selectedId, setSelectedId] = useState<number | null>(null);

	// Finché le sezioni non sono caricate l'hero non si mostra
	if (artists.length === 0) return null;
	const selected = artists.find((artist) => artist.id === selectedId) ?? artists[0];

	return (
		<section className='home-hero' aria-labelledby='hero-name'>
			<div className='home-hero-bg' style={{ backgroundImage: `url("${selected.picture}")` }}></div>
			<div className='home-hero-content'>
				<p className='hero-kicker'>Artista per te</p>
				<h2 className='home-hero-title' id='hero-name'>
					{selected.name}
				</h2>
				<div className='hero-buttons'>
					<PlayAllButton tracks={selected.songs} label='Ascolta' />
					<Link className='btn-epi btn-epi-ghost' to={artistPath(selected.name)}>
						<i className='fa-solid fa-user' aria-hidden='true'></i>
						<span className='btn-text'>Vai all'artista</span>
					</Link>
				</div>
			</div>
			<div className='hero-artists'>
				<p className='hero-artists-title'>Altri artisti per te</p>
				<div className='hero-artists-track'>
					{artists.map((artist) => (
						<button
							key={artist.id}
							type='button'
							className={`hero-artist ${artist.id === selected.id ? 'is-active' : ''}`}
							aria-pressed={artist.id === selected.id}
							onClick={() => setSelectedId(artist.id)}
						>
							<img src={artist.picture} alt='' />
							<span>{artist.name}</span>
						</button>
					))}
				</div>
			</div>
		</section>
	);
}

export default HomeHero;
