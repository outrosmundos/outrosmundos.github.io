import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';
import { SectionShell } from '#/features/landing/section-shell';

export function TopicsSection() {
	const { locale } = useLocale();

	return (
		<SectionShell id="topics">
			<div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
				<div className="lg:col-span-5">
					<p className="section-eyebrow">{copy.topics.eyebrow[locale]}</p>
					<h2 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
						{copy.topics.title[locale]}
					</h2>
				</div>
				<p className="max-w-xl self-end text-lg leading-relaxed text-base-content/65 lg:col-span-7 lg:pb-2">
					{copy.topics.body[locale]}
				</p>
			</div>

			<div className="mt-16 grid gap-px border border-base-content/10 bg-base-content/10 sm:grid-cols-2">
				{copy.topics.items.map((item) => (
					<article
						key={item.number}
						className="topic-card bg-base-100 p-7 transition-colors duration-300 hover:bg-base-200 md:p-10"
					>
						<h3 className="font-serif text-3xl tracking-tight md:text-4xl">
							{item.title[locale]}
						</h3>
						<p className="mt-3 max-w-md text-sm leading-relaxed text-base-content/60 md:text-base">
							{item.detail[locale]}
						</p>
					</article>
				))}
			</div>
		</SectionShell>
	);
}
