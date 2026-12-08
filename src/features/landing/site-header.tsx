import { useState } from 'react';
import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';

const locales = ['pt', 'en'] as const;

export function SiteHeader() {
	const { locale } = useLocale();
	const [open, setOpen] = useState(false);

	const closeMenu = () => {
		setOpen(false);
	};

	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-base-content/10 bg-base-100/85 backdrop-blur-md">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
				<a href="#top" className="flex items-center gap-3">
					<span className="grid h-8 w-8 place-items-center border border-primary/50 font-serif text-lg text-primary">
						O
					</span>
					<span className="leading-none">
						<span className="block font-serif text-lg tracking-tight">
							Outros Mundos
						</span>
						<span className="mt-1 block text-[10px] tracking-[0.22em] text-base-content/55 uppercase">
							Podcast
						</span>
					</span>
				</a>

				<nav
					className="hidden items-center gap-7 lg:flex"
					aria-label={copy.footer.navLabel[locale]}
				>
					{copy.navigation.map((item) => (
						<a
							key={item.id}
							href={`#${item.id}`}
							className="text-sm tracking-wide text-base-content/75 transition-colors hover:text-primary"
						>
							{item.label[locale]}
						</a>
					))}
				</nav>

				<div className="flex items-center gap-2">
					<LocaleSwitch />
					<button
						type="button"
						className="btn btn-ghost btn-square btn-sm lg:hidden"
						aria-expanded={open}
						aria-controls="mobile-nav"
						onClick={() => setOpen((current) => !current)}
					>
						<span className="sr-only">
							{open ? copy.menuClose[locale] : copy.menuOpen[locale]}
						</span>
						<MenuIcon open={open} />
					</button>
				</div>
			</div>

			{open ? (
				<nav
					id="mobile-nav"
					className="border-t border-base-content/10 px-6 py-4 lg:hidden"
					aria-label={copy.footer.navLabel[locale]}
				>
					<ul className="flex flex-col">
						{copy.navigation.map((item) => (
							<li key={item.id}>
								<a
									href={`#${item.id}`}
									className="block py-3 text-base tracking-wide text-base-content/80"
									onClick={closeMenu}
								>
									{item.label[locale]}
								</a>
							</li>
						))}
					</ul>
				</nav>
			) : null}
		</header>
	);
}

function LocaleSwitch() {
	const { locale, setLocale } = useLocale();

	return (
		<fieldset className="join m-0 min-w-0 border border-base-content/15 p-0">
			<legend className="sr-only">{copy.localeLabel[locale]}</legend>
			{locales.map((code) => (
				<button
					key={code}
					type="button"
					className={`btn btn-xs join-item border-0 px-3 font-medium tracking-[0.16em] ${
						locale === code ? 'btn-primary' : 'btn-ghost'
					}`}
					aria-pressed={locale === code}
					onClick={() => setLocale(code)}
				>
					{code.toUpperCase()}
				</button>
			))}
		</fieldset>
	);
}

type MenuIconProps = {
	open: boolean;
};

function MenuIcon({ open }: MenuIconProps) {
	return (
		<svg
			viewBox="0 0 20 20"
			aria-hidden="true"
			className="h-5 w-5"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
		>
			{open ? (
				<path d="M5 5l10 10M15 5L5 15" />
			) : (
				<path d="M3.5 6h13M3.5 10h13M3.5 14h13" />
			)}
		</svg>
	);
}
