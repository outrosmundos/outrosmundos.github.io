import { copy } from '#/features/landing/copy';
import logo from '#/assets/logo.svg';
import { useLocale } from '#/features/landing/locale';

export function SiteFooter() {
	const { locale } = useLocale();
	const year = new Date().getFullYear();

	return (
		<footer className="border-t border-base-content/10 px-6 py-12">
			<div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
				<div>
					<div className="flex items-center gap-3">
						<img src={logo} alt="" className="h-9 w-11 rounded-sm object-contain" />
						<p className="font-serif text-2xl tracking-tight">{copy.footer.brand[locale]}</p>
					</div>
					<p className="mt-2 text-sm text-base-content/70">
						{copy.footer.tagline[locale]}
					</p>
				</div>
				<nav aria-label={copy.footer.navLabel[locale]}>
					<ul className="flex flex-wrap gap-x-6 gap-y-2">
						{copy.navigation.map((item) => (
							<li key={item.id}>
								<a
									href={`#${item.id}`}
									className="text-sm tracking-wide text-base-content/70 transition-colors hover:text-primary"
								>
									{item.label[locale]}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</div>
			<div className="mx-auto mt-7 flex max-w-6xl flex-wrap gap-x-6 gap-y-2">
				<a href="https://www.youtube.com/@OutrosMundosOficial" target="_blank" rel="noreferrer" className="text-sm text-base-content/70 transition-colors hover:text-primary">
					{copy.guests.youtubeLabel[locale]} ↗
				</a>
				<a href="#contact" className="text-sm text-base-content/70 transition-colors hover:text-primary">
					{copy.navigation.find((item) => item.id === 'contact')?.label[locale]}
				</a>
			</div>
			<p className="mx-auto mt-10 max-w-6xl text-xs tracking-[0.14em] text-base-content/45 uppercase">
				© {year} Outros Mundos
			</p>
		</footer>
	);
}
