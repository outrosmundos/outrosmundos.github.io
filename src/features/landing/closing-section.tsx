import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';

export function ClosingSection() {
	const { locale } = useLocale();

	return (
		<section id="follow" className="scroll-mt-24 px-6 py-20 md:py-28">
			<div className="mx-auto max-w-6xl border border-primary/35 bg-base-200 px-6 py-16 text-center md:px-16 md:py-24">
				<p className="text-[11px] font-medium tracking-[0.28em] text-primary uppercase">
					Outros Mundos
				</p>
				<h2 className="mt-4 font-serif text-5xl leading-tight tracking-tight md:text-6xl">
					{copy.closing.title[locale]}
				</h2>
				<p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-base-content/75">
					{copy.closing.body[locale]}
				</p>
				<div className="mt-10 flex flex-wrap justify-center gap-3">
					<a href="#episodes" className="btn btn-primary px-8">
						{copy.closing.primary[locale]}
					</a>
					<a href="https://www.youtube.com/@OutrosMundosOficial" target="_blank" rel="noreferrer" className="btn btn-outline border-base-content/25 px-8">
						{copy.guests.youtubeLabel[locale]}
					</a>
				</div>
				<p className="mt-8 text-sm tracking-wide text-base-content/55">
					{copy.closing.note[locale]}
				</p>
			</div>
		</section>
	);
}
