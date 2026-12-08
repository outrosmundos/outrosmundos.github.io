import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';
import { SectionShell } from '#/features/landing/section-shell';

export function GuestsSection() {
	const { locale } = useLocale();

	return (
		<SectionShell id="guests">
			<p className="text-[11px] font-medium tracking-[0.28em] text-primary uppercase">
				{copy.guests.eyebrow[locale]}
			</p>
			<h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-6xl">
				{copy.guests.title[locale]}
			</h2>
			<p className="mt-6 max-w-2xl text-lg leading-relaxed text-base-content/75">
				{copy.guests.body[locale]}
			</p>
			<ol className="mt-12 grid divide-y divide-base-content/10 border border-base-content/10 md:grid-cols-3 md:divide-x md:divide-y-0">
				{copy.guests.principles.map((principle, index) => (
					<li key={principle.pt} className="px-6 py-8">
						<span className="text-[11px] tracking-[0.22em] text-primary">
							{String(index + 1).padStart(2, '0')}
						</span>
						<p className="mt-4 font-serif text-3xl">{principle[locale]}</p>
					</li>
				))}
			</ol>
		</SectionShell>
	);
}
