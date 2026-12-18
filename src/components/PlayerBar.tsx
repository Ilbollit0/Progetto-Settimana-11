// Player fisso in basso, con il markup della Build Week 2.
// Per ora è solo la grafica: i comandi si collegano a Redux con il player (versione avanzata)
function PlayerBar() {
	return (
		<footer className='player' aria-label='Player musicale'>
			<div className='player-track'>
				<div className='player-cover'></div>
				<div className='player-meta'>
					<p className='player-title'>Scegli un brano da ascoltare</p>
					<span className='player-artist'>Premi ▶ su una copertina</span>
				</div>
			</div>

			<div className='player-center'>
				<div className='player-controls'>
					<button type='button' className='btn-ctrl' aria-label='Ordine casuale' title='Ordine casuale'>
						<i className='fa-solid fa-shuffle' aria-hidden='true'></i>
					</button>
					<button type='button' className='btn-ctrl' aria-label='Brano precedente' title='Brano precedente'>
						<i className='fa-solid fa-backward-step' aria-hidden='true'></i>
					</button>
					<button type='button' className='btn-play' aria-label='Riproduci' title='Riproduci'>
						<i className='fa-solid fa-play' aria-hidden='true'></i>
					</button>
					<button type='button' className='btn-ctrl' aria-label='Brano successivo' title='Brano successivo'>
						<i className='fa-solid fa-forward-step' aria-hidden='true'></i>
					</button>
					<button type='button' className='btn-ctrl' aria-label='Ripeti il brano' title='Ripeti il brano'>
						<i className='fa-solid fa-repeat' aria-hidden='true'></i>
					</button>
				</div>
				<div className='player-progress'>
					<span>0:00</span>
					<div className='seek-bar'>
						<div className='seek-fill'></div>
					</div>
					<span>0:00</span>
				</div>
			</div>

			<div className='player-right'>
				<i className='fa-solid fa-volume-high volume-icon' aria-hidden='true'></i>
				<div className='volume-bar'>
					<div className='volume-fill' style={{ width: '80%' }}></div>
				</div>
			</div>
		</footer>
	);
}

export default PlayerBar;
