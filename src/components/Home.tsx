import HomeRow from './HomeRow';
import { HOME_SECTIONS } from '../store/songsSlice';

// Saluto in base all'ora, come nella Build Week 2
const greeting = () => {
	const hour = new Date().getHours();
	if (hour < 13) return 'Buongiorno!';
	if (hour < 18) return 'Buon pomeriggio!';
	return 'Buonasera!';
};

function Home() {
	return (
		<section className='home page'>
			<h1 className='greeting'>{greeting()}</h1>
			<div className='home-rows'>
				{HOME_SECTIONS.map((section) => (
					<HomeRow key={section.id} section={section} />
				))}
			</div>
		</section>
	);
}

export default Home;
