import { useEffect } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import TrackCard from './TrackCard';
import StatusMessage from './StatusMessage';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchSection, type HomeSection } from '../store/songsSlice';

type HomeRowProps = {
	section: HomeSection;
};

// Una sezione della Home: carica i suoi brani con il thunk e li mostra
// nella griglia di Bootstrap della Build Week 2 (2, 3 o 4 card per riga)
function HomeRow({ section }: HomeRowProps) {
	const dispatch = useAppDispatch();
	const list = useAppSelector((state) => state.songs.sections[section.id]);

	useEffect(() => {
		// la condition del thunk evita la seconda chiamata se la sezione c'è già
		dispatch(fetchSection(section));
	}, [dispatch, section]);

	const songs = list?.songs.slice(0, 8) ?? [];

	return (
		<section className='home-row' aria-labelledby={`row-${section.id}`}>
			<h2 id={`row-${section.id}`}>{section.title}</h2>
			<StatusMessage status={list?.status ?? 'loading'} error={list?.error} />
			<Row className='g-3'>
				{songs.map((track) => (
					<Col key={track.id} xs={6} md={4} lg={3}>
						<TrackCard track={track} queue={songs} />
					</Col>
				))}
			</Row>
		</section>
	);
}

export default HomeRow;
