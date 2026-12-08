import { copy } from '#/features/landing/copy';
import { ContactForm } from '#/features/landing/contact-form';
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
			<div id="contact" className="mt-20 scroll-mt-24 border-t border-base-content/10 pt-12">
				<p className="section-eyebrow">{copy.navigation.find((item) => item.id === 'contact')?.label[locale]}</p>
				<div className="mt-5 grid gap-6 md:grid-cols-12 md:items-end">
					<h3 className="font-serif text-4xl leading-tight md:col-span-7 md:text-5xl">{copy.guests.contactTitle[locale]}</h3>
					<div className="md:col-span-5">
						<p className="leading-relaxed text-base-content/65">{copy.guests.contactBody[locale]}</p>
						<a href="https://www.youtube.com/@OutrosMundosOficial" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/75">
							{copy.guests.youtubeLabel[locale]} <span aria-hidden="true">↗</span>
						</a>
					</div>
				</div>
				<div className="mt-8 max-w-3xl border border-base-content/10 bg-base-200 p-6 md:p-9">
					<ContactForm />
				</div>
			</div>
		</SectionShell>
	);
}
