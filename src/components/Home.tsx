import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import HomeRow from './HomeRow';
import HomeHero from './HomeHero';
import TrackCard from './TrackCard';
import { HOME_SECTIONS } from '../store/songsSlice';
import { useAppSelector } from '../store/hooks';
import { selectRecent } from '../store/recentSlice';

// Saluto in base all'ora, come nella Build Week 2
const greeting = () => {
	const hour = new Date().getHours();
	if (hour < 13) return 'Buongiorno!';
	if (hour < 18) return 'Buon pomeriggio!';
	return 'Buonasera!';
};

function Home() {
	const recent = useAppSelector(selectRecent);

	return (
		<section className='home page'>
			<h1 className='greeting'>{greeting()}</h1>
			<HomeHero />
			<div className='home-rows'>
				{/* "Ascoltati di recente": compare dopo il primo brano ascoltato */}
				{recent.length > 0 && (
					<section className='home-row' aria-labelledby='row-recent'>
						<h2 id='row-recent'>Ascoltati di recente</h2>
						<Row className='g-3'>
							{recent.slice(0, 8).map((track) => (
								<Col key={track.id} xs={6} md={4} lg={3}>
									<TrackCard track={track} queue={recent} />
								</Col>
							))}
						</Row>
					</section>
				)}
				{HOME_SECTIONS.map((section) => (
					<HomeRow key={section.id} section={section} />
				))}
			</div>
		</section>
	);
}

export default Home;
