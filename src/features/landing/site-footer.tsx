import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';

export function SiteFooter() {
	const { locale } = useLocale();
	const year = new Date().getFullYear();

	return (
		<footer className="border-t border-base-content/10 px-6 py-12">
			<div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
				<div>
					<p className="font-serif text-2xl tracking-tight">
						{copy.footer.brand[locale]}
					</p>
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
			<p className="mx-auto mt-10 max-w-6xl text-xs tracking-[0.14em] text-base-content/45 uppercase">
				© {year} Outros Mundos
			</p>
		</footer>
	);
}
