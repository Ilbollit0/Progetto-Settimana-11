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
		</section>
	);
}

export default Home;
