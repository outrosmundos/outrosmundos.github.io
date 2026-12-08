import { AboutSection } from '#/features/landing/about-section';
import { ClosingSection } from '#/features/landing/closing-section';
import { copy } from '#/features/landing/copy';
import { EpisodesSection } from '#/features/landing/episodes-section';
import { GuestsSection } from '#/features/landing/guests-section';
import { HeroSection } from '#/features/landing/hero-section';
import { HostsSection } from '#/features/landing/hosts-section';
import { TopicsSection } from '#/features/landing/topics-section';
import { LocaleProvider, useLocale } from '#/features/landing/locale';
import { SiteFooter } from '#/features/landing/site-footer';
import { SiteHeader } from '#/features/landing/site-header';

export function LandingPage() {
	return (
		<LocaleProvider>
			<LandingFrame />
		</LocaleProvider>
	);
}

function LandingFrame() {
	const { locale } = useLocale();

	return (
		<div
			id="top"
			className="min-h-screen bg-base-100 font-sans text-base-content"
		>
			<a
				href="#conteudo"
				className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-content"
			>
				{copy.skip[locale]}
			</a>

			<SiteHeader />

			<main id="conteudo">
				<HeroSection />
				<AboutSection />
				<TopicsSection />
				<HostsSection />
				<EpisodesSection />
				<GuestsSection />
				<ClosingSection />
			</main>

			<SiteFooter />
		</div>
	);
}
