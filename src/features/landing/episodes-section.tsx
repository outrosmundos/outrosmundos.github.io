import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';
import { SectionShell } from '#/features/landing/section-shell';

export function EpisodesSection() {
	const { locale } = useLocale();

	return (
		<SectionShell id="episodes">
			<div className="episode-panel relative overflow-hidden border border-primary/20 bg-base-200 px-7 py-14 md:px-14 md:py-20">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute -right-8 -top-16 font-serif text-[18rem] leading-none text-primary/[0.045] md:text-[24rem]"
				>
					01
				</span>

				<div className="relative max-w-3xl">
					<div className="flex items-center gap-4">
						<p className="section-eyebrow">{copy.episodes.eyebrow[locale]}</p>
						<span className="badge badge-outline border-primary/40 text-primary">
							{copy.episodes.status[locale]}
						</span>
					</div>

					<h2 className="mt-7 font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
						{copy.episodes.title[locale]}
					</h2>

					<p className="mt-7 max-w-2xl text-lg leading-relaxed text-base-content/65 md:text-xl">
						{copy.episodes.body[locale]}
					</p>

					<div className="mt-12 flex items-center gap-4 text-[10px] tracking-[0.25em] text-primary uppercase">
						<span className="h-px w-12 bg-primary/60" />
						Outros Mundos | Podcast
					</div>
				</div>
			</div>
			<div className="mt-14">
				<h3 className="section-eyebrow">{copy.episodes.formatLabel[locale]}</h3>
				<p className="mt-4 max-w-4xl text-base leading-relaxed text-base-content/65">{copy.episodes.format[locale]}</p>
			</div>
			<div className="mt-10 grid gap-px border border-base-content/10 bg-base-content/10 md:grid-cols-2 xl:grid-cols-3">
				{copy.episodes.items.map((episode) => (
					<article key={episode.number} className="bg-base-100 p-7 md:p-8">
						<p className="text-xs tracking-[0.2em] text-primary">{episode.number} / {locale === 'pt' ? 'PAUTA' : 'PROPOSED TOPIC'}</p>
						<h3 className="mt-5 font-serif text-3xl leading-tight">{episode.title[locale]}</h3>
						<p className="mt-4 text-sm font-medium leading-relaxed text-base-content/85">{episode.question[locale]}</p>
						<p className="mt-3 text-sm leading-relaxed text-base-content/60">{episode.detail[locale]}</p>
					</article>
				))}
			</div>
		</SectionShell>
	);
}
