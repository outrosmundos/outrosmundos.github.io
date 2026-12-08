import gabrielSantana from '#/assets/gabriel-santana.webp';
import joseSantana from '#/assets/jose-santana.webp';
import type { LocalizedText } from '#/features/landing/copy';

export type Host = {
	id: string;
	index: string;
	name: string;
	image: string;
	objectPosition: string;
	scale: number;
	role: LocalizedText;
};

export const hosts: Host[] = [
	{
		id: 'jose-santana',
		index: '01',
		name: 'José Santana',
		image: joseSantana,
		objectPosition: 'center 25%',
		scale: 1,
		role: { pt: 'Apresentador', en: 'Host' },
	},
	{
		id: 'gabriel-santana',
		index: '02',
		name: 'Gabriel Santana',
		image: gabrielSantana,
		objectPosition: 'center 25%',
		scale: 1,
		role: { pt: 'Apresentador', en: 'Host' },
	},
];
