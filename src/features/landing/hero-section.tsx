import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';

const signalHeights = ['45%', '75%', '100%', '55%', '85%'];

export function HeroSection() {
	const { locale } = useLocale();

	return (
		<section className="hero-editorial relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden px-6 pb-24 pt-32 md:pb-32 md:pt-36">
			<div aria-hidden="true" className="pointer-events-none absolute inset-0">
				<div className="hero-glow absolute -top-40 left-1/4 h-[36rem] w-[36rem] rounded-full bg-primary/10 blur-[120px]" />
				<div className="absolute right-[-12rem] top-1/2 aspect-square w-[34rem] -translate-y-1/2 rounded-full border border-primary/10" />
				<div className="absolute right-[-7rem] top-1/2 aspect-square w-[24rem] -translate-y-1/2 rounded-full border border-primary/10" />
				<div className="absolute right-[-2rem] top-1/2 aspect-square w-[14rem] -translate-y-1/2 rounded-full border border-primary/10" />
			</div>

			<div className="relative mx-auto w-full max-w-6xl">
				<div className="max-w-5xl">
					<p className="rise flex items-center gap-3 text-[11px] font-medium tracking-[0.3em] text-primary uppercase">
						<Signal />
						{copy.hero.kicker[locale]}
					</p>

					<div className="draw-line mt-7 h-px w-20 bg-primary" />

					<h1 className="rise rise-1 mt-8 max-w-5xl font-serif text-6xl leading-[0.98] tracking-tight md:text-8xl lg:text-[7.5rem]">
						{copy.hero.title[locale]}
					</h1>

					<p className="rise rise-2 mt-8 max-w-2xl text-lg leading-relaxed text-base-content/70 md:text-xl">
						{copy.hero.lede[locale]}
					</p>

					<div className="rise rise-3 mt-10 flex flex-wrap gap-3">
						<a href="#about" className="btn btn-primary px-7">
							{copy.hero.primary[locale]}
						</a>
						<a
							href="#topics"
							className="btn btn-outline border-base-content/20 px-7"
						>
							{copy.hero.secondary[locale]}
						</a>
					</div>
				</div>

				<a
					href="#about"
					className="absolute -bottom-20 left-0 hidden items-center gap-4 text-[10px] tracking-[0.24em] text-base-content/45 uppercase transition-colors hover:text-primary md:flex"
				>
					<span className="scroll-line h-12 w-px bg-primary/60" />
					{copy.hero.scroll[locale]}
				</a>

				<span
					aria-hidden="true"
					className="pointer-events-none absolute bottom-[-5rem] right-0 hidden font-serif text-[10rem] leading-none text-primary/[0.04] lg:block"
				>
					OM
				</span>
			</div>
		</section>
	);
}

function Signal() {
	return (
		<span className="inline-flex h-4 items-end gap-[3px]" aria-hidden="true">
			{signalHeights.map((height, index) => (
				<span
					key={index}
					className="signal-bar w-px bg-primary"
					style={{ height, animationDelay: `${index * 0.12}s` }}
				/>
			))}
		</span>
	);
}
