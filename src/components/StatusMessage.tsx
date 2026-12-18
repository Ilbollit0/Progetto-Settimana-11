import type { Status } from '../types';

type StatusMessageProps = {
	status: Status;
	error?: string | null;
	loadingText?: string;
};

// Messaggio di caricamento o di errore al posto di una lista (classe .loader della Build Week 2).
// Quando i dati sono arrivati non mostra niente
function StatusMessage({ status, error, loadingText = 'Caricamento...' }: StatusMessageProps) {
	if (status === 'loading') {
		return (
			<p className='loader' role='status'>
				{loadingText}
			</p>
		);
	}
	if (status === 'failed') {
		return (
			<p className='loader' role='alert'>
				Qualcosa è andato storto{error ? `: ${error}` : ''}. Riprova tra poco.
			</p>
		);
	}
	return null;
}

export default StatusMessage;
