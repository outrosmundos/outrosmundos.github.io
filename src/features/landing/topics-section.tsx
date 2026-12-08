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
				{copy.topics.items.map((item, index) => (
					<article
						key={item.number}
						className={`topic-card group relative min-h-64 overflow-hidden bg-base-100 p-7 transition-colors duration-500 hover:bg-base-200 md:min-h-72 md:p-10 ${
							index === 0 ? 'sm:col-span-2' : ''
						}`}
					>
						<span className="text-[11px] tracking-[0.25em] text-primary">
							{item.number}
						</span>
						<span
							aria-hidden="true"
							className="pointer-events-none absolute right-6 top-2 font-serif text-[8rem] leading-none text-primary/[0.045] transition-transform duration-700 group-hover:translate-x-[-0.5rem] group-hover:translate-y-2 md:text-[10rem]"
						>
							{item.number}
						</span>
						<div className="relative mt-12 max-w-md">
							<h3 className="font-serif text-4xl tracking-tight md:text-5xl">
								{item.title[locale]}
							</h3>
							<p className="mt-4 max-w-sm text-sm leading-relaxed text-base-content/60 md:text-base">
								{item.detail[locale]}
							</p>
						</div>
					</article>
				))}
			</div>
		</SectionShell>
	);
}
