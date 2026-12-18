// Indirizzi delle pagine di dettaglio, in un posto solo.
// encodeURIComponent: nomi come "AC/DC" o "Guns N' Roses" non rompono l'indirizzo
export const artistPath = (name: string) => `/artista/${encodeURIComponent(name)}`;
export const albumPath = (id: number) => `/album/${id}`;
