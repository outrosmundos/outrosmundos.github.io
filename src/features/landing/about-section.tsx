import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';
import { SectionShell } from '#/features/landing/section-shell';

export function AboutSection() {
	const { locale } = useLocale();

	return (
		<SectionShell id="about">
			<div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
				<div className="lg:col-span-5">
					<p className="section-eyebrow">{copy.about.eyebrow[locale]}</p>
					<h2 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
						{copy.about.title[locale]}
					</h2>
				</div>

				<div className="lg:col-span-7">
					<p className="font-serif text-3xl leading-snug text-primary md:text-4xl">
						{copy.about.lead[locale]}
					</p>

					<div className="mt-8 space-y-6 text-base leading-[1.9] text-base-content/70 md:text-lg">
						{copy.about.paragraphs.map((paragraph) => (
							<p key={paragraph.pt}>{paragraph[locale]}</p>
						))}
					</div>
				</div>
			</div>
			<ol className="mt-16 grid border border-base-content/10 md:grid-cols-3 md:divide-x md:divide-y-0 divide-y divide-base-content/10">
				{copy.about.pillars.map((pillar, index) => (
					<li key={pillar.pt} className="px-6 py-7 md:px-8">
						<span className="text-[11px] tracking-[0.22em] text-primary">0{index + 1}</span>
						<h3 className="mt-3 font-serif text-2xl">{pillar[locale]}</h3>
						<p className="mt-2 text-sm leading-relaxed text-base-content/60">{pillar.detail[locale]}</p>
					</li>
				))}
			</ol>
		</SectionShell>
	);
}
