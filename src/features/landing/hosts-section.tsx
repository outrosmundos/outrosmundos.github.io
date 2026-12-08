import { copy } from '#/features/landing/copy';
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

			<div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8">
				{hosts.map((host, index) => {
					const profile = copy.hosts.profiles[index];
					return (
						<article
							key={host.id}
							className="overflow-hidden border border-base-content/10 bg-base-200"
						>
							<div className="relative aspect-[16/10] overflow-hidden bg-neutral">
								<img
									src={host.image}
									alt={host.name}
									loading="lazy"
									decoding="async"
									className="h-full w-full object-cover"
									style={{
										objectPosition: host.objectPosition,
										transform: `scale(${host.scale})`,
									}}
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
								<div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-7">
									<p className="font-serif text-3xl text-white md:text-4xl">
										{host.name}
									</p>
									<span className="text-[10px] tracking-[0.2em] text-white/75 uppercase">
										{host.role[locale]}
									</span>
								</div>
							</div>
							<div className="p-6 md:p-8">
								<p className="section-eyebrow">
									{profile.role[locale]}
								</p>
								<p className="mt-4 text-sm leading-relaxed text-base-content/65 md:text-base">
									{profile.bio[locale]}
								</p>
							</div>
						</article>
					);
				})}
			</div>
		</SectionShell>
	);
}
