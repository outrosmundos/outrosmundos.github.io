import { copy } from '#/features/landing/copy';
import { HostPortrait } from '#/features/landing/host-portrait';
import { hosts } from '#/features/landing/hosts';
import { useLocale } from '#/features/landing/locale';
import { SectionShell } from '#/features/landing/section-shell';

export function HostsSection() {
	const { locale } = useLocale();

	return (
		<SectionShell id="hosts">
			<div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
				<div className="lg:col-span-5">
					<p className="section-eyebrow">{copy.hosts.eyebrow[locale]}</p>
					<h2 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
						{copy.hosts.title[locale]}
					</h2>
				</div>
				<p className="max-w-xl self-end text-lg leading-relaxed text-base-content/65 lg:col-span-7 lg:pb-2">
					{copy.hosts.body[locale]}
				</p>
			</div>

			<div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-10">
				{hosts.map((host) => (
					<HostPortrait key={host.id} host={host} locale={locale} />
				))}
			</div>
		</SectionShell>
	);
}
