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
		</SectionShell>
	);
}
