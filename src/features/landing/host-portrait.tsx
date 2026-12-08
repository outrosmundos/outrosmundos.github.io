import type { Host } from '#/features/landing/hosts';
import type { Locale } from '#/features/landing/locale';

type HostPortraitProps = {
	host: Host;
	locale: Locale;
};

export function HostPortrait({ host, locale }: HostPortraitProps) {
	return (
		<figure className="host-portrait group relative aspect-[4/5] overflow-hidden border border-primary/20 bg-neutral">
			<img
				src={host.image}
				alt={host.name}
				loading="lazy"
				decoding="async"
				className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
				style={{
					objectPosition: host.objectPosition,
					transform: `scale(${host.scale})`,
				}}
			/>

			<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/15 transition-opacity duration-500 group-hover:opacity-90" />

			<figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-8">
				<p className="text-[11px] tracking-[0.25em] text-primary uppercase">
					{host.index}
				</p>
				<p className="mt-3 font-serif text-4xl leading-none text-white md:text-5xl">
					{host.name}
				</p>
				<p className="mt-3 text-[10px] tracking-[0.25em] text-white/65 uppercase">
					{host.role[locale]}
				</p>
			</figcaption>
		</figure>
	);
}
